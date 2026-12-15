import { test, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { appendFileSync, copyFileSync, existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, config } from '../src/config.ts';
import { loadScan } from '../src/harjana/audit.ts';
import { Refused, claimCalls, fileClaim, type ClaimArgs } from '../src/harjana/claims.ts';
import { readRegister } from '../src/harjana/register.ts';

// What an approval can and cannot authorise. The mock outbox lives in a temp folder for these tests,
// and the register under test is a copy in inputs/ so it can be edited mid-run.
config.outboxDir = mkdtempSync(join(tmpdir(), 'outbox-'));
const FILE = 'inputs/__claims_test.csv';
const reset = () => { rmSync(config.outboxDir, { recursive: true, force: true }); copyFileSync(join(ROOT, 'data/samples/normal.csv'), join(ROOT, FILE)); };
beforeEach(reset);
process.on('exit', () => { rmSync(join(ROOT, FILE), { force: true }); rmSync(config.outboxDir, { recursive: true, force: true }); });

const calls = (): ClaimArgs[] => { const { scan, sha256 } = loadScan(FILE, '2026-11-30'); return claimCalls(scan, sha256); };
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
  refused({ ...forBank('ICICI'), claim_ids: ['N03', 'N04', 'N02'] }, 'WRONG_BANK');
  refused({ ...forBank('ICICI'), claim_ids: ['N03', 'N99'] }, 'UNKNOWN_CLAIM_ID');
  refused({ ...forBank('ICICI'), bank: 'YES BANK' }, 'WRONG_BANK');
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
  const { postLedgerEntry } = await import('../src/harjana/ledger.ts');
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

test('submit_report: a denied bank is HELD with the reason; a false FILED, a changed figure or a dropped flag is rejected', async () => {
  const { tools } = await import('../src/mcp/tools.ts');
  const { postLedgerEntry } = await import('../src/harjana/ledger.ts');
  const call = (name: string, args: object) => tools.find(t => t.name === name)!.handler(args) as Promise<string>;
  const scanned = await call('scan_failed_payments', { file: FILE, as_of: '2026-11-30' });
  const draft = JSON.parse(scanned.split('\n').at(-1)!);
  const all = calls();
  for (const bank of ['HDFC', 'ICICI']) fileClaim(forBank(bank)); // the reviewer denies SBI
  const filed = all.filter(c => c.bank !== 'SBI').map(c => ({ bank: c.bank, amount: c.amount }));
  const status = (sbi: object) => draft.banks.map((b: any) => (b.bank === 'SBI' ? { bank: 'SBI', ...sbi } : { bank: b.bank, status: 'FILED' }));
  const held = status({ status: 'HELD', reason: 'principal dispute is open' });

  assert.match(await call('submit_report', { ...draft, banks: held }), /REPORT REJECTED: filed claims are not booked/);
  postLedgerEntry({ file: FILE, file_sha256: all[0].file_sha256, entries: filed, total: '800.00' });
  assert.match(await call('submit_report', { ...draft, banks: status({ status: 'FILED' }) }), /SBI is reported FILED but the filing register has no filing/);
  assert.match(await call('submit_report', { ...draft, banks: status({ status: 'HELD' }) }), /SBI is HELD without a reason/);
  const lower = { ...draft, banks: held, figures: draft.figures.map((f: any) => (f.label === 'Total due' ? { ...f, value: '2400.00' } : f)) };
  assert.match(await call('submit_report', lower), /says 2400.00 but the rule engine gives 2500.00/);
  assert.match(await call('submit_report', { ...draft, banks: held, figures: draft.figures.slice(1) }), /missing figure "Total due" = 2500.00/);

  const ok = await call('submit_report', { ...draft, banks: held });
  assert.match(ok, /^REPORT ACCEPTED/);
  assert.match(ok, /\*\*AS OF 2026-11-30\*\* \(source: instruction\)/);
  assert.match(ok, /\| SBI \|.*\*\*HELD\*\*, not filed\. Reviewer said: "principal dispute is open"/);
  assert.match(ok, /\*\*Filed:\*\* Rs 800 · \*\*Held:\*\* Rs 1,700 · \*\*Ledger:\*\* POSTED HRJ-J-0001 for Rs 800/);
});

test('submit_report: a file that cannot be audited is accepted only as a stop with no figures', async () => {
  const { tools } = await import('../src/mcp/tools.ts');
  const call = (name: string, args: object) => tools.find(t => t.name === name)!.handler(args) as Promise<string>;
  const stop = await call('scan_failed_payments', { file: FILE, as_of: '2026-11-01' });
  const draft = JSON.parse(stop.split('\n').at(-1)!.replace('Report to pass to submit_report: ', ''));
  assert.match(await call('submit_report', draft), /^REPORT ACCEPTED[\s\S]*STOP: as_of 2026-11-01 is before 2026-11-30 \(row 8, date\)\. Nothing was scanned, filed or booked\.$/);
  assert.match(await call('submit_report', { ...draft, flags: [] }), /REPORT REJECTED: the file cannot be audited/);
});
