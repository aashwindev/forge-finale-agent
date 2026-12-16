import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';
import { tableFrom } from '../src/data.ts';
import { scan } from '../src/copeybara/engine.ts';
import { channelOf, importStatement, statementDate } from '../src/consumer/statement.ts';

// Statement import: a raw bank statement becomes a register of debits and the reversals that undid them.
// Who is owed and how much stays with the engine. data/samples/statement.csv is synthetic.

test('statement dates: day first, two- or four-digit years, month names', () => {
  assert.equal(statementDate('04/11/26'), '2026-11-04');
  assert.equal(statementDate('4-11-2026'), '2026-11-04');
  assert.equal(statementDate('04 Nov 2026'), '2026-11-04');
  assert.equal(statementDate('2026-11-04'), '2026-11-04');
  assert.equal(statementDate('31/02/26'), null);
});

test('narration to channel: only rule-card channels; NACH and the rest stay unknown', () => {
  assert.equal(channelOf('ATW-512345XXXXXX1234-S1AN0912-ANDHERI'), 'ATM');
  assert.equal(channelOf('NWD-512345XXXXXX1234-HDFC0044'), 'ATM');
  assert.equal(channelOf('IMPS/P2A/631107123456/SUNITA'), 'IMPS');
  assert.equal(channelOf('UPI/631204118812/RAVI KUMAR/ravi@okaxis'), 'UPI_P2P');
  assert.equal(channelOf('UPI/631006734512/BIGMART STORE/bigmart@ybl/MERCHANT'), 'UPI_MERCHANT');
  assert.equal(channelOf('ACH D- LIC OF INDIA'), 'NACH');
});

test('the sample statement: two late ATM reversals owed to us (Rs 1,000 after Rs 500 paid); transfers we sent are the payee\'s', () => {
  const r = importStatement(readFileSync(join(ROOT, 'data/samples/statement.csv'), 'utf8'), 'HDFC Bank');
  assert.equal(r.pairs.length, 7);
  assert.deepEqual(r.unmatched_reversals, []);
  const s = scan(tableFrom('statement.csv', r.csv), '2026-12-15');
  assert.deepEqual(s.ours.map(o => [o.ref, o.days_late, o.received, o.due]), [
    ['S000411552210', 3, 0, 30000], ['S001122665544', 12, 50000, 70000], ['S002811778899', 0, 0, 0],
  ]);
  assert.deepEqual(s.not_ours.map(n => n.owed_to).sort(), ['NOT_NAMED', 'PAYEE', 'PAYEE']);
  assert.deepEqual(s.flags.map(f => f.code), ['UNKNOWN_CHANNEL']);
  assert.equal(s.totals.due, 100000);
});

test('statement: a reversal pairs with the debit carrying its reference, not just any debit of the same amount', () => {
  const csv = 'Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.\n01/11/26,ATW-1 S1,111111,500.00,\n02/11/26,ATW-2 S2,222222,500.00,\n20/11/26,ATM WDL REV 111111,111111,,500.00\n';
  const r = importStatement(csv, 'SBI');
  assert.deepEqual(r.pairs.map(p => [p.debit.date, p.reversal.date]), [['2026-11-01', '2026-11-20']]);
});

test('statement: no table, or no debit and credit columns, is refused with the reason', () => {
  assert.throws(() => importStatement('a,b\n1,2\n', 'SBI'), /No transaction table/);
  assert.throws(() => importStatement('Date,Narration,Amount\n01/11/26,x,5\n', 'SBI'), /debit/);
});

test('statement: a failed payment never reversed is an open claim; double charges and bank fees are noted, not claimed', () => {
  const csv = 'Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.\n01/11/26,ATM WDL FAILED CASH NOT DISPENSED 333444555,333444555,2000.00,\n05/11/26,POS SWIGGY BLR,,649.00,\n05/11/26,POS SWIGGY BLR,,649.00,\n08/11/26,MIN BAL CHG OCT,,590.00,\n';
  const r = importStatement(csv, 'SBI');
  const s = scan(tableFrom('s.csv', r.csv), '2026-11-20');
  assert.deepEqual(s.ours.map(o => [o.ref, o.settled_date, o.due > 0]), [['S333444555', null, true]]);
  assert.deepEqual(r.notes.map(n => n.kind), ['DUPLICATE', 'CHARGE']);
});

test('the sample statement notes the double Swiggy charge and the minimum-balance charge', () => {
  const r = importStatement(readFileSync(join(ROOT, 'data/samples/statement.csv'), 'utf8'), 'HDFC Bank');
  assert.deepEqual(r.notes.map(n => [n.kind, n.amount]), [['DUPLICATE', 64900], ['CHARGE', 59000]]);
});

test('statements laid out like ICICI, SBI, Axis and Kotak downloads: each finds its late ATM reversal', () => {
  for (const [file, bank, ref, late] of [['icici', 'ICICI Bank', 'S300412345678', 4], ['sbi', 'SBI', 'S410455211234', 7], ['axis', 'Axis Bank', 'S531204998877', 2], ['kotak', 'Kotak Bank', 'S610477665544', 6]] as const) {
    const r = importStatement(readFileSync(join(ROOT, `data/samples/banks/${file}.csv`), 'utf8'), bank);
    const s = scan(tableFrom(`${file}.csv`, r.csv), '2026-12-15');
    assert.deepEqual(s.ours.map(o => [o.ref, o.days_late]), [[ref, late]], file);
  }
});
