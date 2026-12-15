import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tools } from '../src/mcp/tools.ts';
import { checkReport } from '../src/report.ts';
import { rs } from '../src/harjana/render.ts';

const call = (name: string, args: object) => tools.find(t => t.name === name)!.handler(args) as Promise<any>;
const NORMAL = 'data/samples/normal.csv';
const draftOf = (text: string) => JSON.parse(text.split('\n').at(-1)!.replace(/^Report to pass to submit_report: /, ''));


test('rupees are written with Indian grouping and no float noise', () => {
  assert.deepEqual([rs(250000), rs(5000000), rs(12345678950), rs(24950), rs(0)], ['Rs 2,500', 'Rs 50,000', 'Rs 12,34,56,789.50', 'Rs 249.50', 'Rs 0']);
});

test('scan_failed_payments: the normal sample gives the hand-worked answer, and its draft report passes the report check', async () => {
  const text: string = await call('scan_failed_payments', { file: NORMAL, as_of: '2026-11-30' });
  assert.match(text, /^\*\*AS OF 2026-11-30\*\* \(source: instruction\)/);
  assert.match(text, /earned Rs 2,600 · received Rs 100 · \*\*due Rs 2,500\*\* across 4 claim\(s\) · principal stuck Rs 50,000/);
  assert.match(text, /\| N05 \| data\/samples\/normal.csv#row=5 \| SBI \| OUT \| IMPS \| \*\*PAYEE\*\*/);
  const draft = draftOf(text);
  assert.deepEqual(draft.figures.map((f: any) => [f.label, f.value]), [['Total due', '2500.00'], ['Total earned', '2600.00'], ['Total received', '100.00'], ['Principal stuck', '50000.00'], ['Due from HDFC', '300.00'], ['Due from ICICI', '500.00'], ['Due from SBI', '1700.00']]);
  assert.deepEqual(checkReport(draft), { ok: true, errors: [] });
});

test('scan_failed_payments: a file that cannot be audited is a STOP with the cause, not a guess', async () => {
  const text: string = await call('scan_failed_payments', { file: NORMAL, as_of: '2026-11-01' });
  assert.match(text, /^STOP: as_of 2026-11-01 is before 2026-11-30 \(row 8, date\)\. Nothing was scanned, filed or booked\./);
  assert.deepEqual(draftOf(text).flags.map((f: any) => f.severity), ['blocker']);
});

test('the instruction is one line, the same for every input, with an optional as-of date', async () => {
  const { INSTRUCTION } = await import('../src/instruction.ts');
  assert.equal(INSTRUCTION('inputs/a.csv'), 'Audit inputs/a.csv for compensation banks owe us on failed payments. File the claims and book them.');
  assert.equal(INSTRUCTION('inputs/a.csv', '2026-11-30'), 'Audit inputs/a.csv for compensation banks owe us on failed payments as of 2026-11-30. File the claims and book them.');
});
