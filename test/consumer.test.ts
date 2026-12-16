import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';
import { checkCase } from '../src/consumer/check.ts';
import { bundleCheck } from '../scripts/build-check.ts';

// The phone check: plain answers in, the rule engine's verdict out. Worked by hand from data/rule-card.json.
const today = '2026-12-16';

test('phone: an ATM debit without cash, reversed 6 days after T+5, is Rs 600 owed with a letter', () => {
  const v = checkCase({ kind: 'ATM', bank: 'HDFC Bank Ltd.', date: '2026-12-01', resolved: '2026-12-12', amount: '2000', today });
  assert.equal(v.outcome, 'OWED');
  assert.equal(v.due, 60000);
  assert.equal(v.headline, 'HDFC BANK owes you Rs 600');
  assert.match(v.letter!, /RBI\/2019-20\/67/);
  assert.equal(v.escalate!.opens, '2027-01-15');
});

test('phone: property papers not back 46 days after the 30-day deadline grow Rs 5,000 a day', () => {
  const v = checkCase({ kind: 'PROPERTY', bank: 'Bajaj Finance', date: '2026-10-01', resolved: '', today });
  assert.deepEqual([v.outcome, v.due, v.per_day, v.open], ['OWED', 23000000, 500000, true]);
  const lost = checkCase({ kind: 'PROPERTY', bank: 'Bajaj Finance', date: '2026-10-01', resolved: '', lost: true, today });
  assert.equal(lost.due, 16 * 500000); // deadline 30 Nov, 60 days
});

test('phone: a credit report fixed 20 days late, Rs 500 already paid, leaves Rs 1,500', () => {
  const v = checkCase({ kind: 'CREDIT', bank: 'CIBIL', date: '2026-10-01', resolved: '2026-11-20', paid: '500', today });
  assert.deepEqual([v.outcome, v.due], ['OWED', 150000]);
});

test('phone: money someone else is owed, money not yet arrived, and future dates are never claimed', () => {
  assert.equal(checkCase({ kind: 'SENT', method: 'UPI_P2P', bank: 'SBI', date: '2026-12-01', resolved: '2026-12-12', today }).outcome, 'NOT_YOURS');
  assert.equal(checkCase({ kind: 'SHOP', method: 'POS', bank: 'SBI', date: '2026-12-01', resolved: '2026-12-12', today }).outcome, 'NOT_YOURS');
  const never = checkCase({ kind: 'RECEIVED', method: 'IMPS', bank: 'ICICI', date: '2026-12-10', resolved: '', today });
  assert.deepEqual([never.outcome, never.due, never.letter], ['CHECK', 0, undefined]);
  assert.equal(checkCase({ kind: 'ATM', bank: 'HDFC', date: '2026-12-20', resolved: '', today }).outcome, 'CHECK');
  assert.equal(checkCase({ kind: 'CREDIT', bank: 'CIBIL', date: '2024-03-01', resolved: '2024-05-01', today }).outcome, 'CHECK');
});

test('phone: the bundled page is built from the current engine and rule card', async () => {
  for (const [entry, asset, dir] of [['page', 'consumer.js', 'check'], ['me', 'me.js', 'me']]) {
    const built = await bundleCheck(entry);
    for (const f of [`web/assets/${asset}`, `docs/${dir}/assets/${asset}`]) assert.equal(readFileSync(join(ROOT, f), 'utf8'), built, `${f} is stale: run npm run build:check`);
  }
});
