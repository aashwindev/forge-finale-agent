import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tableFrom } from '../src/data.ts';
import { scan } from '../src/copeybara/engine.ts';

// The five-minute case at the top of docs/RUBRIC.md, read from the document itself, must give the answer printed there.
test('rubric: the five-minute case in docs/RUBRIC.md gives the answer printed under it', () => {
  const doc = readFileSync('docs/RUBRIC.md', 'utf8');
  const csv = /```csv\n([\s\S]*?)```/.exec(doc)![1];
  const s = scan(tableFrom('judge.csv', csv), '2026-12-15');
  assert.deepEqual(s.ours.map(o => [o.ref, o.deadline, o.days_late, o.due / 100]), [
    ['J-1', '2026-11-07', 5, 500], ['J-2', '2026-11-04', 4, 200], ['J-4', '2026-10-10', 41, 205000],
    ['J-5', '2026-11-19', 26, 2600], ['J-6', '2026-12-10', 4, 2000],
  ]);
  assert.deepEqual(s.not_ours.map(n => [n.ref, n.owed_to]), [['J-3', 'PAYEE']]);
  assert.deepEqual(s.flags.filter(f => f.left_out).map(f => [f.ref, f.code]), [['J-7', 'UNKNOWN_CHANNEL']]);
  assert.equal(s.totals.due, 21030000);
  assert.match(doc, /Total due Rs 2,10,300/);
});
