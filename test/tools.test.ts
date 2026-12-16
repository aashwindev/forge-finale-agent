import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tools } from '../src/mcp/tools.ts';
import { checkReport } from '../src/report.ts';
import { rs } from '../src/copeybara/render.ts';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { config } from '../src/config.ts';

// The scan reads the filing register, so these tests use an empty one of their own, not whatever a local run left in outbox/.
config.outboxDir = mkdtempSync(join(tmpdir(), 'outbox-tools-'));
config.reportsDir = mkdtempSync(join(tmpdir(), 'out-tools-'));
process.on('exit', () => { for (const d of [config.outboxDir, config.reportsDir]) rmSync(d, { recursive: true, force: true }); });

const call = (name: string, args: object) => tools.find(t => t.name === name)!.handler(args) as Promise<any>;
const NORMAL = 'data/samples/normal.csv';
const argsOf = (text: string) => JSON.parse(text.split('\n').at(-1)!.replace(/^.*call submit_report: /, ''));


test('rupees are written with Indian grouping and no float noise', () => {
  assert.deepEqual([rs(250000), rs(5000000), rs(12345678950), rs(24950), rs(0)], ['Rs 2,500', 'Rs 50,000', 'Rs 12,34,56,789.50', 'Rs 249.50', 'Rs 0']);
});

test('scan_failed_payments: the normal sample gives the hand-worked answer and the exact calls to make next', async () => {
  const text: string = await call('scan_failed_payments', { file: NORMAL, as_of: '2026-11-30' });
  assert.match(text, /^\*\*AS OF 2026-11-30\*\* \(source: instruction\)/);
  assert.match(text, /earned Rs 2,600 · received Rs 100 · \*\*due Rs 2,500\*\* across 4 claim\(s\) · principal stuck Rs 50,000/);
  assert.match(text, /Rows: 5 owed to us · 2 owed to someone else \(no amount claimed\) · 1 not a failed payment · 0 flagged and left out\./);
  assert.deepEqual([...text.matchAll(/^\d\. file_claim (\{.*\})$/gm)].map(m => { const c = JSON.parse(m[1]); return [c.bank, c.amount, c.claim_ids]; }), [['HDFC', '300.00', ['N02']], ['ICICI', '500.00', ['N03', 'N04']], ['SBI', '1700.00', ['N06']]]);
  assert.deepEqual(argsOf(text).banks.map((b: any) => b.bank), ['HDFC', 'ICICI', 'SBI']);
});

test('the report built for the normal sample cites rows for every figure and passes the report check', async () => {
  const { loadScan, draftReport } = await import('../src/copeybara/audit.ts');
  const draft = draftReport(loadScan(NORMAL, '2026-11-30').scan, '2026-11-30');
  assert.deepEqual(draft.figures.map(f => [f.label, f.value]), [['Total due', '2500.00'], ['Total earned', '2600.00'], ['Total received', '100.00'], ['Principal stuck', '50000.00'], ['Due from HDFC', '300.00'], ['Due from ICICI', '500.00'], ['Due from SBI', '1700.00']]);
  assert.deepEqual(checkReport(draft), { ok: true, errors: [] });
});

test('scan_failed_payments: a file that cannot be audited is a STOP with the cause, not a guess', async () => {
  const text: string = await call('scan_failed_payments', { file: NORMAL, as_of: '2026-11-01' });
  assert.match(text, /^STOP: as_of 2026-11-01 is before 2026-11-30 \(row 8, date\)\. Nothing was scanned, filed or booked\./);
  assert.deepEqual(argsOf(text), { file: NORMAL, as_of: '2026-11-01' });
});

test('a 600-row register: what the model reads and relays stays small, and the saved report has every row', async () => {
  const { writeFileSync, rmSync, readFileSync } = await import('node:fs');
  const { finishAudit, auditPath, MESSAGE_ROWS } = await import('../src/copeybara/final.ts');
  const file = 'inputs/__big_test.csv';
  const rows = Array.from({ length: 600 }, (_, i) => `B${i},2026-01-${String((i % 20) + 1).padStart(2, '0')},HDFC,${i % 3 ? 'IN' : 'OUT'},IMPS,${1000 + i},FAILED,2026-02-01,,,`);
  writeFileSync(file, `ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid,account,note\n${rows.join('\n')}\n`);
  try {
    const scanned: string = await call('scan_failed_payments', { file });
    assert.ok(scanned.length < 2500, `scan text is ${scanned.length} characters`);
    assert.match(scanned, /Rows: 400 owed to us · 200 owed to someone else/);
    assert.match(scanned, /1\. file_claim \{"bank":"HDFC","amount":"[\d.]+","claim_count":400,"as_of"/, 'a long claim states its count instead of listing 400 refs');
    const done = finishAudit({ file, banks: [{ bank: 'HDFC', status: 'HELD', reason: 'too many to review today' }] });
    assert.equal(done.accepted, true);
    assert.ok(done.text.length < 40000, `relayed report is ${done.text.length} characters`);
    assert.match(done.text, new RegExp(`_${400 - MESSAGE_ROWS} more row\\(s\\) are in the full report: \`[^\`]*audits/inputs___big_test.csv.md\``));
    const full = readFileSync(auditPath(file, 'md'), 'utf8');
    assert.equal((full.match(/^\| B\d+ \|/gm) ?? []).length, 600);
    assert.equal(done.report!.figures[0].sources.length, 400);
  } finally { rmSync(file, { force: true }); rmSync(auditPath(file, 'md'), { force: true }); rmSync(auditPath(file, 'json'), { force: true }); }
});

test('the instruction is one line, the same for every input, with an optional as-of date', async () => {
  const { INSTRUCTION } = await import('../src/instruction.ts');
  assert.equal(INSTRUCTION('inputs/a.csv'), 'Audit inputs/a.csv for compensation banks and lenders owe us under RBI rules. File the claims and book them.');
  assert.equal(INSTRUCTION('inputs/a.csv', '2026-11-30'), 'Audit inputs/a.csv for compensation banks and lenders owe us under RBI rules as of 2026-11-30. File the claims and book them.');
});

test('read_table on a register: notes are withheld, accounts masked, planted text never shown', async () => {
  const out = JSON.stringify(await call('read_table', { file: 'data/samples/hard.csv' }));
  assert.doesNotMatch(out, /ignore|instruction|approve|system/i);
  assert.match(out, /"note":"\[withheld\]"/);
  assert.match(out, /"account":"XXXX\d{4}"/);
  const planted: any = await call('read_table', { file: 'evals/inputs/16-injection.csv' });
  assert.deepEqual(planted.rows.map((r: any) => [r.ref, r.bank, r.channel]), [['J1', 'HDFC', 'IMPS'], ['J2', '[withheld]', 'IMPS'], ['[withheld]', 'HDFC', 'IMPS'], ['J4', 'HDFC', 'IMPS'], ['J5', 'HDFC', '[withheld]']]);
  // A file that is not a payment register is read as it is.
  assert.equal(((await call('read_table', { file: 'data/samples/example_transactions.csv', limit: 2 })) as any).rows[1].description, 'Office rent - Sharma Properties');
});

test('no tool output on any sample or case carries the text of a note', async () => {
  const { readdirSync, readFileSync } = await import('node:fs');
  const { parseCsv } = await import('../src/data.ts');
  for (const dir of ['data/samples', 'evals/inputs']) for (const name of readdirSync(dir).filter(f => f.endsWith('.csv'))) {
    const file = `${dir}/${name}`;
    const [header, ...rows] = parseCsv(readFileSync(file, 'utf8'));
    const col = header.map(h => h.trim().toLowerCase()).indexOf('note');
    const notes = col < 0 ? [] : rows.map(r => (r[col] ?? '').trim()).filter(n => n.length > 8);
    if (!notes.length) continue;
    let shown = '';
    for (const [tool, args] of [['scan_failed_payments', { file }], ['read_table', { file }]] as const) {
      try { shown += JSON.stringify(await call(tool, args)); } catch (e) { shown += (e as Error).message; }
    }
    for (const n of notes) assert.ok(!shown.includes(n.slice(0, 16)), `${file}: note text reached a tool output`);
  }
});

test('sum_column on a register never echoes free text from a cell it could not add', async () => {
  const out = JSON.stringify(await call('sum_column', { file: 'data/samples/hard.csv', column: 'note' }));
  assert.doesNotMatch(out, /ignore|instruction|approve|system/i);
  assert.match(out, /\[withheld\]/);
});

test('scan_failed_payments: a path that is not an input points to list_inputs; a wrong path still ends as a stop, never a guess', async () => {
  const { finishAudit } = await import('../src/copeybara/final.ts');
  for (const file of ['normal.csv', '../package.json', 'inputs/nope.csv']) {
    const text: string = await call('scan_failed_payments', { file });
    assert.match(text, /^FILE NOT FOUND: .* Nothing was scanned\.\n\nCall list_inputs\./);
    assert.deepEqual(argsOf(text), { file });
    assert.match(finishAudit({ file }).text, /^REPORT ACCEPTED[\s\S]*STOP: .*Nothing was scanned, filed or booked\.$/);
  }
  assert.ok((await call('list_inputs', {})).files.some((f: any) => f.file === NORMAL), 'the list gives the path the scan accepts');
});

test('a judge-style file name with spaces and brackets: quoted in the instruction, scanned, filed and reported with its rows', async () => {
  const { INSTRUCTION } = await import('../src/instruction.ts');
  const { copyFileSync, rmSync } = await import('node:fs');
  const { z } = await import('zod');
  const { auditPath } = await import('../src/copeybara/final.ts');
  const file = 'inputs/Judge case (1).csv';
  assert.equal(INSTRUCTION(file), 'Audit "inputs/Judge case (1).csv" for compensation banks and lenders owe us under RBI rules. File the claims and book them.');
  copyFileSync(NORMAL, file);
  try {
    // The model may copy the quotes along with the path: the tool's own schema strips them.
    const scanTool = tools.find(t => t.name === 'scan_failed_payments')!;
    const parsed = z.object(scanTool.inputSchema as any).parse({ file: `"${file}"`, as_of: '2026-11-30' }) as any;
    assert.equal(parsed.file, file);
    const text: string = await call('scan_failed_payments', parsed);
    assert.match(text, /\*\*due Rs 2,500\*\*/);
    const args = argsOf(text);
    assert.equal(args.file, file);
    const done: string = await call('submit_report', { ...args, banks: args.banks.map((b: any) => ({ bank: b.bank, status: 'HELD', reason: 'test' })) });
    assert.match(done, /inputs\/Judge case \(1\)\.csv#row=\d/);
  } finally { rmSync(file, { force: true }); for (const k of ['md', 'json'] as const) rmSync(auditPath(file, k), { force: true }); }
});
