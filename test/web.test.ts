import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { AddressInfo } from 'node:net';
import { ROOT, config } from '../src/config.ts';
import { readRegister } from '../src/harjana/register.ts';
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
  for (const [path, text] of [['/', 'Banks owe you Rs 100 a day'], ['/app', 'Run the audit'], ['/assets/app.js', 'EventSource'], ['/desk/', 'Claims desk']] as const) {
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
  const stream = await (await get(`/api/runs/${id}/events`)).body!.getReader().read();
  const events = new TextDecoder().decode(stream.value).split('\n\n').filter(Boolean).map(l => JSON.parse(l.replace(/^data: /, '')).type);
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
  assert.deepEqual([Object.keys(card.channels).length, card.per_day_inr, card.outside_card, card.channels.IMPS.owed_to], [14, 100, ['NEFT', 'RTGS', 'CHEQUE'], { OUT: 'PAYEE', IN: 'US' }]);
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
