import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readMail } from '../src/consumer/mail.ts';

test('email: the demo inbox reads 6 alerts, skips the statement notice, and pairs 3 reversals', () => {
  const r = readMail(readFileSync('data/demo/inbox.txt', 'utf8'));
  assert.equal(r.emails, 7);
  assert.equal(r.alerts, 6);
  assert.equal(r.bank, 'Axis Bank');
  assert.deepEqual(r.pairs.map(p => [p.ref, p.channel, p.debit.date, p.reversal.date]), [
    ['310611223344', 'ATM', '2026-11-06', '2026-11-15'],
    ['632011445566', 'UPI_MERCHANT', '2026-11-20', '2026-11-22'],
    ['990112345678', 'NACH', '2026-12-01', '2026-12-12'],
  ]);
});

test('email: a pasted alert with no amount or date is not read', () => {
  assert.equal(readMail('Your OTP is 123456. Do not share it.').alerts, 0);
  assert.equal(readMail('INR 500.00 debited from A/c XX1 on 01-12-2026 at ATM, ref 300100200300', 'ICICI Bank').alerts, 1);
});
