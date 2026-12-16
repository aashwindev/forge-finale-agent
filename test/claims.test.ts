import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { appendFileSync, copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, config } from '../src/config.ts';
import { loadScan } from '../src/copeybara/audit.ts';
import { Refused, claimCalls, fileClaim, type ClaimArgs } from '../src/copeybara/claims.ts';
import { readRegister } from '../src/copeybara/register.ts';

// What an approval can and cannot authorise. The mock outbox lives in a temp folder for these tests,
// and the register under test is a copy in inputs/ so it can be edited mid-run.
config.outboxDir = mkdtempSync(join(tmpdir(), 'outbox-'));
config.reportsDir = mkdtempSync(join(tmpdir(), 'out-'));
const FILE = 'inputs/__claims_test.csv';
const reset = () => { rmSync(config.outboxDir, { recursive: true, force: true }); copyFileSync(join(ROOT, 'data/samples/normal.csv'), join(ROOT, FILE)); };
beforeEach(reset);
process.on('exit', () => { rmSync(join(ROOT, FILE), { force: true }); rmSync(config.outboxDir, { recursive: true, force: true }); });

// The calls a first scan plans, whatever has been filed since: tests replay them to prove a repeat is harmless.
const calls = (): ClaimArgs[] => { const { scan, sha256 } = loadScan(FILE, '2026-11-30'); return claimCalls(scan, sha256, { seq: { filing: 0, journal: 0 }, filings: {}, booked: {}, journals: [] }); };
const forBank = (bank: string) => calls().find(c => c.bank === bank)!;
const refused = (args: ClaimArgs, code: string) => {
  assert.throws(() => fileClaim(args), (e: Error) => e instanceof Refused && e.code === code, code);
  assert.deepEqual(readRegister().filings, {}, 'a refused claim must leave the register empty');
};

test('a scan writes nothing', () => {
  assert.deepEqual(calls().map(c => [c.bank, c.amount, c.claim_ids]), [['HDFC', '300.00', ['N02']], ['ICICI', '500.00', ['N03', 'N04']], ['SBI', '1700.00', ['N06']]]);
  assert.equal(existsSync(config.outboxDir), false);
});

test('file_claim files exactly what the engine computed, and writes the letter and the escalation pack', () => {
  const r = fileClaim(forBank('SBI'));
  assert.equal(r.status, 'FILED');
  assert.match(r.text, /^FILED: HRJ-F-0001\. SBI, Rs 1,700 for N06, as of 2026-11-30\./);
  const dir = join(config.outboxDir, 'claims', r.filing.id);
  const letter = readFileSync(join(dir, 'grievance_letter.md'), 'utf8');
  assert.match(letter, /\*\*Amount claimed:\*\* Rs 1,700/);
  assert.match(letter, /inputs\/__claims_test\.csv#row=6/);
  assert.match(letter, /Principal of Rs 50,000 is still not reversed/);
  const pack = readFileSync(join(dir, 'escalation_pack.md'), 'utf8');
  assert.match(pack, /2026-12-30/); // filing date + 30 days
  assert.match(pack, /2027-03-30/); // + 90 days
});

test('refused: a changed amount, a claim owed to the payee, and added, dropped or foreign ids', () => {
  refused({ ...forBank('HDFC'), amount: '3000.00' }, 'AMOUNT_MISMATCH');
  refused({ ...forBank('SBI'), claim_ids: ['N06', 'N05'] }, 'NOT_OWED_TO_US');
  refused({ ...forBank('ICICI'), claim_ids: ['N03'] }, 'CLAIM_IDS_MISMATCH');
  refused({ ...forBank('ICICI'), claim_ids: ['N03', 'N02'] }, 'WRONG_BANK');
  refused({ ...forBank('ICICI'), claim_ids: ['N03', 'N99'] }, 'UNKNOWN_CLAIM_ID');
  refused({ ...forBank('ICICI'), bank: 'YES BANK' }, 'WRONG_BANK');
  refused({ ...forBank('ICICI'), claim_count: 3, claim_ids: undefined }, 'CLAIM_COUNT_MISMATCH');
});

test('refused: the file was edited after the scan, or the as-of date was changed', () => {
  const hdfc = forBank('HDFC');
  const sbi = forBank('SBI');
  refused({ ...sbi, as_of: '2026-12-05' }, 'AMOUNT_MISMATCH'); // Rs 1,700 is right only as of 30 Nov
  refused({ ...sbi, as_of: '' }, 'AS_OF_REQUIRED');
  appendFileSync(join(ROOT, FILE), 'N09,2026-11-20,HDFC,IN,IMPS,100,FAILED,2026-11-25,,,\n');
  refused(hdfc, 'INPUT_CHANGED');
});

test('refused: a file outside the input folders', () => {
  assert.throws(() => fileClaim({ ...forBank('HDFC'), file: 'package.json' }), /outside inputs/);
});

test('replay: approving the same claim twice files it once', () => {
  const a = fileClaim(forBank('HDFC'));
  const b = fileClaim(forBank('HDFC'));
  assert.deepEqual([a.status, b.status, b.filing.id], ['FILED', 'ALREADY_FILED', a.filing.id]);
  assert.equal(Object.keys(readRegister().filings).length, 1);
  assert.equal(readFileSync(join(config.outboxDir, 'messages.jsonl'), 'utf8').trim().split('\n').length, 1);
});

test('ledger: only filed claims can be booked, at the filed amounts, once', async () => {
  const { postLedgerEntry } = await import('../src/copeybara/ledger.ts');
  const all = calls();
  const base = { file: FILE, file_sha256: all[0].file_sha256 };
  const entries = (banks: string[]) => all.filter(c => banks.includes(c.bank)).map(c => ({ bank: c.bank, amount: c.amount }));
  const code = (fn: () => unknown, c: string) => assert.throws(fn, (e: Error) => e instanceof Refused && e.code === c, c);
  code(() => postLedgerEntry({ ...base, entries: entries(['HDFC']), total: '300.00' }), 'NOTHING_FILED');
  // The reviewer allows HDFC and ICICI and denies SBI: SBI's file_claim never runs.
  fileClaim(forBank('HDFC'));
  fileClaim(forBank('ICICI'));
  code(() => postLedgerEntry({ ...base, entries: entries(['HDFC', 'ICICI', 'SBI']), total: '2500.00' }), 'LEDGER_MISMATCH');
  code(() => postLedgerEntry({ ...base, entries: [{ bank: 'HDFC', amount: '300.00' }, { bank: 'ICICI', amount: '5000.00' }], total: '5300.00' }), 'LEDGER_MISMATCH');
  code(() => postLedgerEntry({ ...base, entries: entries(['HDFC', 'ICICI']), total: '900.00' }), 'LEDGER_MISMATCH');
  assert.equal(readRegister().journals.length, 0);
  const posted = postLedgerEntry({ ...base, entries: entries(['HDFC', 'ICICI']), total: '800.00' });
  assert.deepEqual([posted.status, posted.journal!.total, posted.journal!.lines.map(l => l.ref)], ['POSTED', 80000, ['N02', 'N03', 'N04']]);
  assert.equal(postLedgerEntry({ ...base, entries: entries(['HDFC', 'ICICI']), total: '800.00' }).status, 'ALREADY_POSTED');
  assert.equal(readRegister().journals.length, 1);
});

test('submit_report: a denied bank is HELD with the reason; a false FILED, a missing bank or an unbooked filing is rejected', async () => {
  const { finishAudit } = await import('../src/copeybara/final.ts');
  const { postLedgerEntry } = await import('../src/copeybara/ledger.ts');
  const all = calls();
  for (const bank of ['HDFC', 'ICICI']) fileClaim(forBank(bank)); // the reviewer denies SBI
  const base = { file: FILE, as_of: '2026-11-30' };
  const status = (sbi: object) => all.map(c => (c.bank === 'SBI' ? { bank: 'SBI', ...sbi } : { bank: c.bank, status: 'FILED' })) as any;
  const held = status({ status: 'HELD', reason: 'principal dispute is open' });

  assert.match(finishAudit({ ...base, banks: held }).text, /REPORT REJECTED: filed claims are not booked/);
  postLedgerEntry({ file: FILE, file_sha256: all[0].file_sha256, entries: all.filter(c => c.bank !== 'SBI').map(c => ({ bank: c.bank, amount: c.amount })), total: '800.00' });
  assert.match(finishAudit({ ...base, banks: status({ status: 'FILED' }) }).text, /SBI is reported FILED but the filing register has no filing/);
  assert.match(finishAudit({ ...base, banks: status({ status: 'HELD' }) }).text, /SBI is HELD without a reason/);
  assert.match(finishAudit({ ...base, banks: held.slice(1) }).text, /bank HDFC has Rs 300 due and is missing/);
  assert.match(finishAudit({ ...base, banks: [...held, { bank: 'AXIS', status: 'FILED' }] }).text, /bank AXIS has nothing due in this file/);

  const ok = finishAudit({ ...base, banks: held });
  assert.equal(ok.accepted, true);
  assert.match(ok.text, /\*\*AS OF 2026-11-30\*\* \(source: instruction\)/);
  assert.match(ok.text, /\| N06 \| inputs\/__claims_test\.csv#row=6 \| SBI \|.*\| HELD \|/);
  assert.match(ok.text, /\| SBI \|.*\*\*HELD\*\*, not filed\. Reviewer said: "principal dispute is open"/);
  assert.match(ok.text, /\*\*Filed:\*\* Rs 800 · \*\*Held:\*\* Rs 1,700 · \*\*Ledger:\*\* POSTED HRJ-J-0001 for Rs 800/);
  // The figures in the saved report are the engine's, whatever the model passed: it has no field to put a number in.
  assert.deepEqual(ok.report!.figures.map(f => f.value).slice(0, 2), ['2500.00', '2600.00']);
});

test('submit_report: a file that cannot be audited ends as a stop with no figures', async () => {
  const { finishAudit } = await import('../src/copeybara/final.ts');
  const done = finishAudit({ file: FILE, as_of: '2026-11-01' });
  assert.match(done.text, /^REPORT ACCEPTED[\s\S]*STOP: as_of 2026-11-01 is before 2026-11-30 \(row 8, date\)\. Nothing was scanned, filed or booked\.$/);
  assert.deepEqual([done.report!.figures.length, done.report!.flags[0].severity], [0, 'blocker']);
});

test('a later as-of date files only what has accrued since, as a supplementary claim, and books only that', async () => {
  const { finishAudit } = await import('../src/copeybara/final.ts');
  const { postLedgerEntry } = await import('../src/copeybara/ledger.ts');
  const { tools } = await import('../src/mcp/tools.ts');
  const scanTool = (as_of: string): Promise<string> => tools.find(t => t.name === 'scan_failed_payments')!.handler({ file: FILE, as_of }) as Promise<string>;
  const first = calls();
  const sha = first[0].file_sha256;
  for (const c of first) fileClaim(c);
  postLedgerEntry({ file: FILE, file_sha256: sha, entries: first.map(c => ({ bank: c.bank, amount: c.amount })), total: '2500.00' });

  // The same day again: nothing to file, nothing to book, and the plan says so.
  assert.match(await scanTool('2026-11-30'), /Every filed claim is already booked\. Do not call file_claim or post_ledger_entry\./);

  // Five days later N06 at SBI is still not settled: Rs 500 more has accrued. HDFC and ICICI have not moved.
  const later = loadScan(FILE, '2026-12-05');
  const plan = claimCalls(later.scan, sha);
  assert.deepEqual(plan.map(c => [c.bank, c.amount, c.already_filed]), [['SBI', '2200.00', '1700.00']]);
  const text = await scanTool('2026-12-05');
  assert.match(text, /Already filed in full on an earlier run; do not file these again: HDFC \(HRJ-F-0001, Rs 300\); ICICI \(HRJ-F-0002, Rs 500\)\./);
  assert.equal([...text.matchAll(/^\d\. file_claim /gm)].length, 1);

  assert.throws(() => fileClaim({ ...plan[0], already_filed: '0.00' }), (e: Error) => e instanceof Refused && e.code === 'ALREADY_FILED_MISMATCH');
  const base = { file: FILE, as_of: '2026-12-05' };
  const banks = (sbi: object) => [{ bank: 'HDFC', status: 'FILED' }, { bank: 'ICICI', status: 'FILED' }, { bank: 'SBI', ...sbi }] as any;
  // The reviewer has not approved the supplement yet: SBI cannot be reported FILED, and HELD shows what is and is not filed.
  assert.match(finishAudit({ ...base, banks: banks({ status: 'FILED' }) }).text, /SBI is reported FILED but the register shows only Rs 1,700 of Rs 2,200 filed/);
  const part = finishAudit({ ...base, banks: banks({ status: 'HELD', reason: 'wait for the bank to reply' }) });
  assert.match(part.text, /\*\*PART FILED\*\* HRJ-F-0003 for Rs 1,700 \(as of 2026-11-30\); Rs 500 accrued since is \*\*HELD\*\*\. Reviewer said: "wait for the bank to reply"/);
  assert.match(part.text, /\*\*Filed:\*\* Rs 2,500 · \*\*Held:\*\* Rs 500 · \*\*Ledger:\*\* POSTED HRJ-J-0001 for Rs 2,500/);

  const r = fileClaim(plan[0]);
  assert.deepEqual([r.status, r.filing.id, r.filing.amount, r.filing.supplements, r.filing.claims], ['FILED', 'HRJ-F-0004', 50000, ['HRJ-F-0003'], [{ ref: 'N06', row: 6, due: 50000, received: 0 }]]);
  assert.match(r.text, /Supplements HRJ-F-0003: Rs 1,700 was claimed before/);
  assert.ok(r.text.includes(`After the last file_claim, call: post_ledger_entry {"file":"${FILE}","file_sha256":"${sha}","entries":[{"bank":"HDFC","amount":"300.00"},{"bank":"ICICI","amount":"500.00"},{"bank":"SBI","amount":"2200.00"}],"total":"3000.00"}`), r.text);
  assert.match(readFileSync(join(config.outboxDir, 'claims', 'HRJ-F-0004', 'grievance_letter.md'), 'utf8'), /\*\*Amount claimed:\*\* Rs 500\n\nThis supplements filing HRJ-F-0003\. The transactions below are still due Rs 2,200 in all as of 2026-12-05; Rs 1,700 of that was claimed before, and Rs 500 has accrued since and is claimed now\./);
  assert.equal(fileClaim(plan[0]).status, 'ALREADY_FILED', 'a replayed approval files nothing');
  assert.equal(Object.keys(readRegister().filings).length, 4);

  assert.match(finishAudit({ ...base, banks: banks({ status: 'FILED' }) }).text, /REPORT REJECTED: filed claims are not booked/);
  const j = postLedgerEntry({ file: FILE, file_sha256: sha, entries: [{ bank: 'HDFC', amount: '300.00' }, { bank: 'ICICI', amount: '500.00' }, { bank: 'SBI', amount: '2200.00' }], total: '3000.00' });
  assert.deepEqual([j.status, j.journal!.id, j.journal!.total, j.journal!.lines.length], ['POSTED', 'HRJ-J-0002', 50000, 1]);
  const done = finishAudit({ ...base, banks: banks({ status: 'FILED' }) });
  assert.match(done.text, /\| SBI \|.*\*\*FILED\*\* HRJ-F-0003, HRJ-F-0004 for Rs 2,200 \(as of 2026-12-05\)/);
  assert.match(done.text, /\*\*Filed:\*\* Rs 3,000 · \*\*Held:\*\* Rs 0 · \*\*Ledger:\*\* POSTED HRJ-J-0001, HRJ-J-0002 for Rs 3,000/);
});
