import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';
import { tableFrom } from '../src/data.ts';
import { scan } from '../src/copeybara/engine.ts';
import { importAa, parseAa } from '../src/consumer/aa.ts';

// Account Aggregator FI data (ReBIT deposit schema) goes through the same statement reader and rule engine as a CSV.
// data/demo/aa-sbi.json is synthetic, shaped like an FIU's fetch response.

const SAMPLE = readFileSync(join(ROOT, 'data/demo/aa-sbi.json'), 'utf8');

test('AA fetch response: two late ATM reversals owed to us (Rs 1,300 after Rs 100 paid); the failed UPI transfer is the payee\'s', () => {
  const [r] = importAa(SAMPLE, 'SBI');
  assert.equal(r.account.masked, 'XXXXXXXX6620');
  assert.equal(r.account.fip, 'SBI-FIP-SANDBOX');
  assert.equal(r.lines, 10);
  const s = scan(tableFrom('aa.csv', r.csv), '2026-12-15');
  assert.deepEqual(s.ours.map(o => [o.ref, o.channel, o.days_late, o.due]), [['S000531442290', 'ATM', 8, 80000], ['S000621993310', 'ATM', 6, 50000]]);
  assert.deepEqual(s.not_ours.map(n => [n.ref, n.owed_to]), [['S631309221144', 'PAYEE']]);
  assert.equal(s.totals.due, 130000);
});

test('AA JSON with lower-case keys (as Setu sends it) and the XML form give the same transactions', () => {
  const setu = JSON.stringify([{ account: { maskedAccNumber: 'XX12', type: 'deposit', transactions: { startDate: '2026-11-01', endDate: '2026-11-30', transaction: [
    { type: 'DEBIT', mode: 'ATM', amount: '2000', transactionTimestamp: '2026-11-03T09:00:00+05:30', valueDate: '2026-11-03', txnId: 't1', narration: 'CASH WDL PUNE 000311', reference: '000311223344' },
    { type: 'CREDIT', mode: 'ATM', amount: '2000', transactionTimestamp: '2026-11-12T09:00:00+05:30', valueDate: '2026-11-12', txnId: 't2', narration: 'REV CASH WDL 000311223344', reference: '000311223344' },
  ] } } }]);
  const xml = `<Account xmlns="http://api.rebit.org.in/FISchema/deposit" maskedAccNumber="XX12" type="deposit"><Transactions startDate="2026-11-01" endDate="2026-11-30">
    <Transaction type="DEBIT" mode="ATM" amount="2000" currentBalance="1" transactionTimestamp="2026-11-03T09:00:00+05:30" valueDate="2026-11-03" txnId="t1" narration="CASH WDL PUNE 000311" reference="000311223344"/>
    <Transaction type="CREDIT" mode="ATM" amount="2000" currentBalance="1" transactionTimestamp="2026-11-12T09:00:00+05:30" valueDate="2026-11-12" txnId="t2" narration="REV CASH WDL 000311223344" reference="000311223344"/>
  </Transactions></Account>`;
  const a = importAa(setu, 'HDFC')[0], b = importAa(xml, 'HDFC')[0];
  assert.equal(a.csv, b.csv);
  const s = scan(tableFrom('aa.csv', a.csv), '2026-11-30');
  assert.deepEqual(s.ours.map(o => [o.channel, o.deadline, o.days_late, o.due]), [['ATM', '2026-11-08', 4, 40000]]);
});

test('AA data that is not a deposit account is refused, not guessed at', () => {
  assert.throws(() => parseAa('{"hello":"world"}'), /No Account with Transactions/);
  assert.throws(() => parseAa('<Foo/>'), /No Account with Transactions/);
});
