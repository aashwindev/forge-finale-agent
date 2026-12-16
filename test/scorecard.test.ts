import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadScan } from '../src/copeybara/audit.ts';
import { average, percent, scorecard } from '../src/copeybara/scorecard.ts';

const normal = () => loadScan('data/samples/normal.csv', '2026-11-30').scan;

test('scorecard: one register, worked by hand from the sample', () => {
  const s = scorecard([normal()]);
  // N01 on time, N02 4 days (Rs 100 of Rs 400 paid), N03 2 days, N04 3 days, N06 17 days and still open.
  assert.deepEqual(s.totals, { payments: 5, late: 4, open: 1, days_late: 26, earned: 260000, received: 10000, due: 250000, paid: 10000, paid_in_full: 0 });
  assert.deepEqual(s.banks.map(b => [b.bank, b.payments, b.late, b.days_late, b.due]), [['SBI', 1, 1, 17, 170000], ['ICICI', 2, 2, 5, 50000], ['HDFC', 2, 1, 4, 30000]]);
  assert.deepEqual(s.banks[0].worst, { ref: 'N06', file: 'data/samples/normal.csv', days_late: 17 });
  assert.deepEqual(s.channels.map(c => [c.bank, c.channel, c.late, c.days_late]), [['HDFC', 'IMPS', 1, 4], ['ICICI', 'ATM', 1, 3], ['ICICI', 'UPI_P2P', 1, 2], ['SBI', 'NACH_DEBIT_REVOKED', 1, 17]]);
});

test('scorecard: totals are the sum of the scans, and of the banks', () => {
  const scans = ['data/samples/normal.csv', 'data/samples/mixed.csv', 'data/samples/hard.csv'].map(f => loadScan(f).scan);
  const s = scorecard(scans);
  for (const k of ['earned', 'received', 'due'] as const) {
    assert.equal(s.totals[k], scans.reduce((a, x) => a + x.totals[k], 0), k);
    assert.equal(s.totals[k], s.banks.reduce((a, b) => a + b[k], 0), k);
    assert.equal(s.totals[k], s.registers.reduce((a, r) => a + r[k], 0), k);
  }
  // What a bank paid towards a payment never counts above what it owed on it, so paid and due make up earned.
  assert.equal(s.totals.paid + s.totals.due, s.totals.earned);
  assert.ok(s.totals.received >= s.totals.paid);
  assert.equal(s.totals.payments, scans.reduce((a, x) => a + x.ours.length, 0));
  assert.equal(s.totals.days_late, s.channels.reduce((a, c) => a + c.days_late, 0));
  // Compensation is a flat rate per late day, so what was earned is the late days at that rate.
  assert.equal(s.totals.earned, s.totals.days_late * s.rate);
  assert.ok(s.banks.every((b, i) => i === 0 || s.banks[i - 1].due >= b.due), 'most owed first');
});

test('scorecard: a bank that paid in full without a claim is counted as such', () => {
  const s = normal();
  const paid = { ...s, ours: s.ours.map(c => (c.ref === 'N03' ? { ...c, received: c.earned, due: 0 } : c)) };
  assert.equal(scorecard([paid]).banks.find(b => b.bank === 'ICICI')!.paid_in_full, 1);
});

test('scorecard: shares round down and averages round half up, in integers', () => {
  assert.equal(percent(1, 3), 33);
  assert.equal(percent(2, 3), 66);
  assert.equal(percent(0, 0), null);
  assert.equal(average(17, 4), '4.3');
  assert.equal(average(1, 4), '0.3');
  assert.equal(average(26, 4), '6.5');
  assert.equal(average(5, 0), null);
});
