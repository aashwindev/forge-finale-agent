import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tableFrom } from '../src/data.ts';
import { scan } from '../src/copeybara/engine.ts';
import { followUp } from '../src/copeybara/followup.ts';
import type { Filing } from '../src/copeybara/register.ts';

const FILE = 'data/samples/normal.csv';
const text = readFileSync(FILE, 'utf8');
const at = (asOf: string, edit: (csv: string) => string = s => s) => scan(tableFrom(FILE, edit(text)), asOf);

// The three filings an approved audit of the sample makes as of 30 Nov 2026, as the register records them.
const filed = (): Filing[] => {
  const s = at('2026-11-30');
  return s.by_bank.filter(b => b.due > 0).map((b, i) => ({
    id: `HRJ-F-000${i + 1}`, file: FILE, file_sha256: 'x', as_of: s.as_of, bank: b.bank, amount: b.due, recorded_at: '',
    claims: s.ours.filter(c => c.bank === b.bank && c.due > 0).map(c => ({ ref: c.ref, row: c.row, due: c.due, received: c.received })),
  }));
};

test('follow-up: nothing has moved, so every case waits until the Ombudsman route opens', () => {
  const f = followUp(filed(), at('2026-12-10'));
  assert.deepEqual(f.cases.map(c => [c.bank, c.stage, c.days_left, c.opens, c.last_day]), [
    ['SBI', 'WAITING', 20, '2026-12-30', '2027-03-30'], ['ICICI', 'WAITING', 20, '2026-12-30', '2027-03-30'], ['HDFC', 'WAITING', 20, '2026-12-30', '2027-03-30'],
  ]);
  // SBI's payment is still unsettled: Rs 1,700 was claimed and ten more days have accrued since.
  assert.deepEqual(f.cases[0].lines, [{ ref: 'N06', claimed: 170000, paid_since: 0, due_now: 270000, outcome: 'OUTSTANDING' }]);
  assert.deepEqual(f.totals, { claimed: 250000, paid_since: 0, due_now: 350000, closed: 0, to_escalate: 0 });
});

test('follow-up: a bank that pays in full closes its case; one that pays part does not', () => {
  // HDFC credits the missing Rs 300 on N02 (Rs 100 was there before); ICICI pays Rs 200 on N03 and nothing on N04.
  const later = at('2027-01-05', s => s.replace('N02,2026-11-04,HDFC,IN,IMPS,25000,FAILED,2026-11-09,100,', 'N02,2026-11-04,HDFC,IN,IMPS,25000,FAILED,2026-11-09,400,').replace('N03,2026-11-05,ICICI,IN,UPI_P2P,12000,FAILED,2026-11-08,,', 'N03,2026-11-05,ICICI,IN,UPI_P2P,12000,FAILED,2026-11-08,200,'));
  const f = followUp(filed(), later);
  const byBank = Object.fromEntries(f.cases.map(c => [c.bank, c]));
  assert.equal(byBank.HDFC.stage, 'CLOSED');
  assert.deepEqual(byBank.HDFC.lines, [{ ref: 'N02', claimed: 30000, paid_since: 30000, due_now: 0, outcome: 'RECOVERED' }]);
  assert.equal(byBank.ICICI.stage, 'ESCALATE');
  assert.deepEqual(byBank.ICICI.lines.map(l => [l.ref, l.paid_since, l.due_now, l.outcome]), [['N03', 20000, 0, 'RECOVERED'], ['N04', 0, 30000, 'OUTSTANDING']]);
  assert.equal(byBank.ICICI.days_left, 84, '30 Dec opens the route; 90 days after that is 30 Mar');
  assert.deepEqual(f.cases.map(c => c.bank), ['SBI', 'ICICI', 'HDFC'], 'what needs action first, most owed first; closed last');
  assert.equal(f.totals.paid_since, 50000);
  assert.equal(f.totals.closed, 1);
  assert.equal(f.totals.to_escalate, 2);
});

test('follow-up: a part payment, a lapsed window, and a filing that is about another register', () => {
  const part = followUp(filed(), at('2026-12-05', s => s.replace('N06,2026-11-12,SBI,OUT,NACH_DEBIT_REVOKED,50000,FAILED,,,', 'N06,2026-11-12,SBI,OUT,NACH_DEBIT_REVOKED,50000,FAILED,,500,')));
  assert.deepEqual(part.cases.find(c => c.bank === 'SBI')!.lines, [{ ref: 'N06', claimed: 170000, paid_since: 50000, due_now: 170000, outcome: 'PART_PAID' }]);
  assert.ok(followUp(filed(), at('2027-04-15')).cases.every(c => c.stage === 'LAPSED' && c.days_left === null));
  const other: Filing = { id: 'HRJ-F-0009', file: 'inputs/other.csv', file_sha256: 'y', as_of: '2026-11-30', bank: 'AXIS', amount: 100, recorded_at: '', claims: [{ ref: 'Z1', row: 1, due: 100, received: 0 }] };
  const f = followUp([...filed(), other], at('2026-12-10'));
  assert.deepEqual(f.unrelated, ['HRJ-F-0009']);
  assert.equal(f.cases.length, 3);
});

test('follow-up: a supplementary filing joins its case, and the clock runs from the first filing', () => {
  const [hdfc, icici, sbi] = filed();
  const more: Filing = { ...sbi, id: 'HRJ-F-0004', as_of: '2026-12-05', amount: 50000, supplements: [sbi.id], claims: [{ ref: 'N06', row: 6, due: 50000, received: 0 }] };
  const c = followUp([hdfc, icici, sbi, more], at('2026-12-10')).cases.find(x => x.bank === 'SBI')!;
  assert.deepEqual(c.filings, ['HRJ-F-0003', 'HRJ-F-0004']);
  assert.equal(c.claimed, 220000);
  assert.equal(c.filed_on, '2026-11-30');
  assert.equal(c.opens, '2026-12-30');
});

test('follow-up: a filing recorded before payments were tracked reports what is due now and no paid figure', () => {
  const old = filed().map(f => ({ ...f, claims: f.claims.map(({ received, ...c }) => c) }));
  const f = followUp(old, at('2026-12-10'));
  assert.ok(f.cases.every(c => c.lines.every(l => l.paid_since === null)));
  assert.equal(f.totals.paid_since, 0);
  assert.equal(f.totals.due_now, 350000);
});
