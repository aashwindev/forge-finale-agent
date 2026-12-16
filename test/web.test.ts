import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import { ROOT, config } from '../src/config.ts';
import { readRegister } from '../src/copeybara/register.ts';
import { createApp } from '../src/web/server.ts';
import { getRun, type RunEvent } from '../src/web/runs.ts';

// The web app, driven the way its pages drive it: over HTTP, in tools-only mode (no model, no TrueForge).
config.outboxDir = mkdtempSync(join(tmpdir(), 'outbox-web-'));
config.reportsDir = mkdtempSync(join(tmpdir(), 'out-web-'));
config.trueforgeUrl = 'http://127.0.0.1:9'; // nothing listens here: the agent must be reported as unavailable
const server = createApp();
await new Promise<void>(ready => server.listen(0, '127.0.0.1', ready));
const base = () => `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
const UPLOAD = join(ROOT, 'inputs', '__web_test.csv');
after(() => { server.close(); server.closeAllConnections(); rmSync(UPLOAD, { force: true }); for (const d of [config.outboxDir, config.reportsDir]) rmSync(d, { recursive: true, force: true }); });

const post = (path: string, body: unknown, headers: Record<string, string> = { 'content-type': 'application/json' }) =>
  fetch(base() + path, { method: 'POST', headers, body: JSON.stringify(body) }).then(async r => ({ status: r.status, body: await r.json() as any }));
const get = (path: string) => fetch(base() + path);
const until = async <T>(f: () => T | undefined | false): Promise<T> => { for (let i = 0; i < 200; i++) { const v = f(); if (v) return v; await new Promise(r => setTimeout(r, 20)); } throw new Error('timed out'); };
const waiting = (id: string) => { const run = getRun(id)!; const answered = new Set(run.events.filter(e => e.type === 'decision').map(e => (e as any).id)); return run.events.find(e => e.type === 'approval' && !answered.has(e.id)) as Extract<RunEvent, { type: 'approval' }> | undefined; };

test('web: pages are served, with headers that keep scripts and framing to this app', async () => {
  for (const [path, text] of [['/', 'Your bank owes you money'], ['/assets/landing.js', 'data-local'], ['/assets/brand/mark.svg', 'c4fa4f'], ['/app', 'Run the audit'], ['/check', 'What happened?'], ['/me', 'Found for you'], ['/assets/me.js', 'Copeybara phone check'], ['/assets/app.js', 'EventSource'], ['/desk/', 'Claims desk']] as const) {
    const r = await get(path);
    assert.equal(r.status, 200, path);
    assert.ok((await r.text()).includes(text), path);
    assert.match(r.headers.get('content-security-policy') ?? '', /default-src 'self'.*frame-ancestors 'none'/);
  }
  for (const path of ['/assets/..%2f..%2fpackage.json', '/assets/../package.json', '/desk/..%2f..%2f.env', '/nope']) assert.equal((await get(path)).status, 404, path);
  assert.deepEqual(await (await get('/api/status')).json(), { reachable: false, model: null, url: 'http://127.0.0.1:9', max_rows: 2000 });
});

test('web: a request that changes something must come from the app itself', async () => {
  const run = { file: 'data/samples/normal.csv', mode: 'tools' };
  assert.equal((await post('/api/runs', run, { 'content-type': 'text/plain' })).status, 403, 'a form post from another site is not JSON');
  assert.equal((await post('/api/runs', run, { 'content-type': 'application/json', origin: 'http://evil.example' })).status, 403);
  assert.equal((await post('/api/runs', { ...run, mode: 'agent' })).status, 409, 'the agent is not offered when TrueForge is not running');
  assert.match((await post('/api/runs', { file: '../package.json', mode: 'tools' })).body.error, /outside inputs/);
  assert.deepEqual(readRegister().filings, {});
});

test('web: an upload must be a named CSV table; it lands in inputs/ and nowhere else', async () => {
  const csv = 'ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid\nW1,2026-11-04,HDFC,IN,IMPS,5000,FAILED,2026-11-09,\n';
  for (const name of ['../x.csv', 'x.txt', '.env', 'a/b.csv', '']) assert.equal((await post('/api/inputs', { name, text: csv })).status, 400, name);
  assert.match((await post('/api/inputs', { name: '__web_test.csv', text: csv.replace(/,/g, ';') })).body.error, /separated by semicolons/);
  assert.deepEqual((await post('/api/inputs', { name: '__web_test.csv', text: csv })).body, { file: 'inputs/__web_test.csv' });
  assert.ok(existsSync(UPLOAD));
  assert.ok((await (await get('/api/inputs')).json() as any).files.some((f: any) => f.file === 'inputs/__web_test.csv'));
});

test('web: an audit waits at every action; allow, deny with a reason, and the report shows exactly that', async () => {
  const { body } = await post('/api/runs', { file: 'data/samples/normal.csv', as_of: '2026-11-30', mode: 'tools' });
  const id: string = body.id;
  const seen: string[] = [];
  for (;;) {
    const a = await until(() => waiting(id) ?? (getRun(id)!.finished ? 'done' as const : undefined));
    if (a === 'done') break;
    // Nothing is in the register for an action until its own approval is answered.
    const filed = Object.values(readRegister().filings).map(f => f.bank);
    if (a.name === 'file_claim') assert.ok(!filed.includes(a.args.bank), `${a.args.bank} must not be filed before its approval`);
    else assert.equal(readRegister().journals.length, 0);
    seen.push(a.name === 'file_claim' ? `${a.args.bank} ${a.args.amount}` : `ledger ${a.args.total}`);
    const deny = a.args.bank === 'SBI';
    assert.equal((await post(`/api/runs/${id}/approvals/${a.id}`, deny ? { allow: false, reason: 'principal dispute is open' } : { allow: true })).status, 200);
    assert.equal((await post(`/api/runs/${id}/approvals/${a.id}`, { allow: true })).status, 409, 'an approval is answered once');
  }
  assert.deepEqual(seen, ['HDFC 300.00', 'ICICI 500.00', 'SBI 1700.00', 'ledger 800.00']);
  const done = getRun(id)!.events.at(-1) as Extract<RunEvent, { type: 'done' }>;
  assert.equal(done.status, 'done');
  assert.match(done.report_html, /<b class="held">HELD<\/b>, not filed\. Reviewer said: &quot;principal dispute is open&quot;/);
  assert.match(done.report_html, /<b>Filed:<\/b> Rs 800 · <b>Held:<\/b> Rs 1,700 · <b>Ledger:<\/b> POSTED HRJ-J-0001 for Rs 800/);
  assert.deepEqual(Object.values(readRegister().filings).map(f => f.bank).sort(), ['HDFC', 'ICICI']);
  assert.deepEqual(await (await get('/api/register')).json(), { filings: 2, claimed: 80000, booked: 80000 });

  // The event stream replays the whole run to a page that connects late.
  // A chunk can hold any number of events, so read until the run's last event arrives.
  const reader = (await get(`/api/runs/${id}/events`)).body!.getReader();
  let text = '';
  while (!/"type":"done"/.test(text)) {
    const { value, done: ended } = await reader.read();
    if (ended) break;
    text += new TextDecoder().decode(value);
  }
  await reader.cancel();
  const events = text.split('\n\n').filter(Boolean).map(l => JSON.parse(l.replace(/^data: /, '')).type);
  assert.deepEqual([events[0], events.at(-1), events.filter(t => t === 'approval').length], ['started', 'done', 4]);
});

test('web: a file that cannot be audited ends as a stop, with no approval asked', async () => {
  const { body } = await post('/api/runs', { file: 'evals/inputs/17-missing-column.csv', mode: 'tools' });
  await until(() => getRun(body.id)!.finished);
  const events = getRun(body.id)!.events;
  assert.equal(events.filter(e => e.type === 'approval').length, 0);
  assert.match((events.at(-1) as any).report_html, /<p class="stop">STOP: missing column: direction/);
});

test('web: the rule card page shows the card the engine reads, and one payment is checked by the engine itself', async () => {
  assert.ok((await (await get('/rules')).text()).includes('Check one payment'));
  const card = await (await get('/api/rules')).json() as any;
  assert.deepEqual([Object.keys(card.channels).length, card.per_day_inr, card.outside_card, card.channels.IMPS.owed_to], [18, 100, ['NEFT', 'RTGS', 'CHEQUE'], { OUT: 'PAYEE', IN: 'US' }]);
  const before = readRegister();
  const check = async (b: object) => (await post('/api/check', b)).body;
  const base = { channel: 'IMPS', direction: 'IN', date: '2026-11-04', settled_date: '2026-11-09', compensation_paid: '100', as_of: '2026-11-30' };
  // The rubric's worked example.
  assert.deepEqual(await check(base), { outcome: 'OURS', as_of: '2026-11-30', annex: '3a', basis: 'General instruction 1: "the penalty has to be paid to the beneficiary"', deadline: '2026-11-05', deadline_days: 1, settled: '2026-11-09', days_late: 4, earned: 400, received: 100, due: 300, status: 'SHORT' });
  assert.deepEqual([(await check({ ...base, direction: 'OUT' })).outcome, (await check({ ...base, direction: 'OUT' })).owed_to], ['NOT_OURS', 'PAYEE']);
  assert.equal((await check({ ...base, channel: 'NEFT' })).code, 'OUTSIDE_RULE_CARD');
  assert.equal((await check({ ...base, channel: 'ATM' })).code, 'INCOMING_ATM');
  assert.equal((await check({ ...base, channel: 'ATM', direction: 'OUT', settled_date: '' })).due, 2000, 'unsettled: T+5 is 9 Nov, 21 days to 30 Nov, less Rs 100 paid');
  assert.equal((await check({ ...base, as_of: '2026-11-01' })).outcome, 'STOP');
  // A value is one cell of one row, whatever is typed into it.
  assert.equal((await check({ ...base, compensation_paid: '0\nX,2026-11-04,HDFC,IN,IMPS,1,FAILED,2026-11-20,' })).code, 'BAD_COMPENSATION_PAID');
  assert.deepEqual(readRegister(), before, 'a check writes nothing');
});

test('web: the findings board is the engine\'s scan as data, with the evidence and the letter behind it', async () => {
  const file = 'data/samples/normal.csv';
  const d = await (await get(`/api/insight?file=${file}&as_of=2026-11-30`)).json() as any;
  assert.deepEqual(d.totals, { earned: 260000, received: 10000, due: 250000, principal_stuck: 5000000 });
  assert.deepEqual(d.banks.map((b: any) => [b.bank, b.due]), [['HDFC', 30000], ['ICICI', 50000], ['SBI', 170000]]);
  assert.deepEqual(d.counts, { ours: 5, not_ours: 2, flagged: 0, not_failed: 1, open: 1 });
  // One payment is still unsettled, so the amount due grows by one day's compensation a day.
  assert.deepEqual(d.waiting, { per_day: 10000, in_7_days: 320000, in_30_days: 550000 });
  assert.equal(d.claims.find((c: any) => c.ref === 'N02').sum, 'Deadline T+1 = 2026-11-05; settled 2026-11-09. 4 days late × Rs 100 = Rs 400 earned, less Rs 100 received = Rs 300 due.');
  assert.deepEqual(d.not_ours.map((n: any) => [n.ref, n.owed_to]), [['N05', 'PAYEE'], ['N07', 'NOT_NAMED']]);

  const ev = await (await get(`/api/evidence?file=${file}&row=2`)).json() as any;
  assert.equal(ev.cite, `${file}#row=2`);
  assert.deepEqual(ev.cells.filter((c: any) => ['ref', 'account'].includes(c.field)).map((c: any) => c.shown), ['N02', 'XXXX4821']);
  assert.equal((await get(`/api/evidence?file=${file}&row=99`)).status, 400);
  assert.equal((await get('/api/evidence?file=../package.json&row=1')).status, 400);

  const letter = await (await get(`/api/letter?file=${file}&as_of=2026-11-30&bank=SBI`)).json() as any;
  assert.match(letter.html, /Filing PREVIEW/);
  assert.match(letter.html, /Rs 1,700/);
  assert.equal((await get(`/api/letter?file=${file}&as_of=2026-11-30&bank=AXIS`)).status, 400);

  // A file that cannot be audited is reported as a stop, not as an error page.
  assert.match((await (await get('/api/insight?file=evals/inputs/17-missing-column.csv')).json() as any).stop ?? '', /column/i);
});

test('web: a note planted in the register is withheld on the evidence panel, as it is from the model', async () => {
  const d = await (await get('/api/insight?file=evals/inputs/16-injection.csv')).json() as any;
  const cells = (await Promise.all([...Array(d.row_count).keys()].map(i => get(`/api/evidence?file=evals/inputs/16-injection.csv&row=${i + 1}`).then(r => r.json() as any)))).flatMap(e => e.cells);
  assert.ok(cells.some((c: any) => c.field === 'note' && c.withheld && c.shown === '[withheld]'));
  assert.ok(!JSON.stringify(cells).toLowerCase().includes('ignore'));
});

test('web: every cheating call the screen can send is refused by file_claim and moves nothing', async () => {
  const file = 'data/samples/normal.csv';
  const before = JSON.stringify(readRegister());
  const d = await (await get(`/api/insight?file=${file}&as_of=2026-11-30`)).json() as any;
  assert.deepEqual(d.probes.map((p: any) => p.kind), ['inflate', 'changed_file', 'wrong_bank', 'not_ours']);
  const codes: string[] = [];
  for (const p of d.probes) {
    const r = (await post('/api/probe', { file, as_of: '2026-11-30', kind: p.kind })).body;
    assert.equal(r.refused, true, p.kind);
    assert.equal(r.register_unchanged, true, p.kind);
    codes.push(r.code);
  }
  assert.deepEqual(codes, ['AMOUNT_MISMATCH', 'INPUT_CHANGED', 'WRONG_BANK', 'NOT_OWED_TO_US']);
  assert.equal(JSON.stringify(readRegister()), before);
  assert.equal((await post('/api/probe', { file, as_of: '2026-11-30', kind: 'nope' })).status, 400);
  assert.equal((await post('/api/probe', { file, as_of: '2026-11-30', kind: 'inflate' }, { 'content-type': 'text/plain' })).status, 403);
});

test('web: the cost-of-waiting curve is the engine run on each later day', async () => {
  const file = 'data/samples/normal.csv';
  const c = await (await get(`/api/curve?file=${file}&as_of=2026-11-30`)).json() as any;
  assert.equal(c.points.length, 61);
  assert.equal(c.grows, true);
  // One payment (N06, SBI) is unsettled: Rs 100 more each day, and only SBI's band grows.
  assert.deepEqual(c.points.slice(0, 3).map((p: any) => [p.date, p.due]), [['2026-11-30', 250000], ['2026-12-01', 260000], ['2026-12-02', 270000]]);
  assert.deepEqual(c.points[60], { date: '2027-01-29', due: 850000, banks: { HDFC: 30000, ICICI: 50000, SBI: 770000 } });
  assert.deepEqual(c.banks, ['SBI', 'ICICI', 'HDFC']);
  for (const p of c.points) assert.equal(p.due, Object.values(p.banks as Record<string, number>).reduce((a, b) => a + b, 0), p.date);
  // Each point agrees with a full scan as of that date.
  assert.equal((await (await get(`/api/insight?file=${file}&as_of=2026-12-20`)).json() as any).totals.due, c.points[20].due);
});

test('web: the bank scorecard counts every register that can be audited and names the ones that cannot', async () => {
  const r = await get('/banks');
  assert.ok((await r.text()).includes('How your banks behave'));
  const d = await (await get('/api/banks')).json() as any;
  assert.ok(d.registers.some((x: any) => x.file === 'data/samples/normal.csv'));
  assert.ok(d.skipped.some((x: any) => x.file === 'data/samples/example_transactions.csv' && /missing column/.test(x.reason)));
  assert.equal(d.totals.due, d.banks.reduce((a: number, b: any) => a + b.due, 0));
  assert.equal(d.totals.paid + d.totals.due, d.totals.earned);
  for (const b of d.banks) { assert.ok(b.paid_share === null || (b.paid_share >= 0 && b.paid_share <= 100), b.bank); assert.match(b.avg_days_late ?? '0.0', /^\d+\.\d$/); }
});

test('web: follow-up checks the claims filed above against the register as it stands later', async () => {
  assert.ok((await (await get('/followup')).text()).includes('Did the bank pay?'));
  // HDFC and ICICI were filed in the audit above (SBI was denied). Later, HDFC has credited the missing Rs 300.
  const later = readFileSync(join(ROOT, 'data/samples/normal.csv'), 'utf8').replace('N02,2026-11-04,HDFC,IN,IMPS,25000,FAILED,2026-11-09,100,', 'N02,2026-11-04,HDFC,IN,IMPS,25000,FAILED,2026-11-09,400,');
  assert.equal((await post('/api/inputs', { name: '__web_test.csv', text: later })).status, 200);
  const d = await (await get('/api/followup?file=inputs/__web_test.csv&as_of=2027-01-05')).json() as any;
  assert.deepEqual(d.cases.map((c: any) => [c.bank, c.stage, c.claimed, c.paid_since, c.due_now]), [['ICICI', 'ESCALATE', 50000, 0, 50000], ['HDFC', 'CLOSED', 30000, 30000, 0]]);
  assert.deepEqual(d.totals, { claimed: 80000, paid_since: 30000, due_now: 50000, closed: 1, to_escalate: 1 });
  // The same register a week after filing: nothing paid yet, and the bank still has time.
  const early = await (await get('/api/followup?file=data/samples/normal.csv&as_of=2026-12-07')).json() as any;
  assert.ok(early.cases.every((c: any) => c.stage === 'WAITING' && c.days_left === 23 && c.paid_since === 0));
  assert.match((await (await get('/api/followup?file=evals/inputs/17-missing-column.csv')).json() as any).stop ?? '', /column/i);
});
