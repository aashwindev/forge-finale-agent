import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';
import { parseCsv, toPaise, formatPaise, resolveInput, loadTable, decodeText, tableFrom } from '../src/data.ts';
import { checkReport } from '../src/report.ts';
import { tools, ACTION_TOOLS } from '../src/mcp/tools.ts';
import { agentDefinition, watchDefinition } from '../src/forge.ts';
import { approvalFor, costUsd, scoreCase, summarize, type Case, type Run } from '../evals/score.ts';

const SAMPLE = 'data/samples/example_transactions.csv';

test('csv: quotes, embedded commas, CRLF, blank lines', () => {
  assert.deepEqual(parseCsv('a,b\r\n"1,000.00","x ""y"""\n\n2,3\n'), [['a', 'b'], ['1,000.00', 'x "y"'], ['2', '3']]);
});

test('money: Indian grouping, symbols, negatives, no float drift', () => {
  assert.equal(toPaise('1,18,000.00'), 11800000);
  assert.equal(toPaise('₹ 500'), 50000);
  assert.equal(toPaise('INR 12.5'), 1250);
  assert.equal(toPaise('(250.00)'), -25000);
  assert.equal(toPaise('-0.10'), -10);
  assert.equal(toPaise('abc'), null);
  assert.equal(toPaise(''), null);
  assert.equal(toPaise('1.234'), null);
  assert.equal(formatPaise(toPaise('0.1')! + toPaise('0.2')!), '0.30');
});

test('inputs: paths outside the allowed folders are refused', () => {
  assert.throws(() => resolveInput('package.json'), /outside/);
  assert.throws(() => resolveInput('data/samples/../../.env.example'), /outside/);
  assert.throws(() => resolveInput('data/samples/nope.csv'), /does not exist/);
  assert.equal(loadTable(SAMPLE).rows.length, 6);
});

test('inputs: files saved from a spreadsheet load, and ambiguous ones are refused', () => {
  // UTF-8 with a BOM, and Windows-1252 (0xE9 is é there and invalid as UTF-8).
  assert.equal(decodeText(new Uint8Array([0xef, 0xbb, 0xbf, 0x61, 0x2c, 0x62])), 'a,b');
  assert.equal(decodeText(new Uint8Array([0x43, 0x61, 0x66, 0xe9])), 'Café');
  assert.equal(decodeText(new TextEncoder().encode('₹ 500')), '₹ 500');
  // Blank columns on the right are dropped; rows shorter than the header read as blanks.
  const t = tableFrom('f.csv', 'date, amount ,,\n2026-01-01,100,,\n2026-01-02\n');
  assert.deepEqual(t.header, ['date', 'amount']);
  assert.equal(t.rows.length, 2);
  assert.throws(() => tableFrom('f.csv', 'a,,c\n1,2,3\n'), /column 2 has no name/);
  assert.throws(() => tableFrom('f.csv', 'a,amount,amount\n1,2,3\n'), /two columns named "amount"/);
  assert.throws(() => tableFrom('f.csv', 'party,amount\nMehta, Sons,1200\n'), /f\.csv#row=1 has more cells/);
  assert.throws(() => tableFrom('f.csv', 'ref,amount,note\nA1,45,000,\n'), /f\.csv#row=1 has more cells/, 'a shifted row is refused even when its extra cell is blank');
  assert.throws(() => tableFrom('f.csv', ''), /empty/);
});

test('report check: accepts traced figures, rejects wrong or untraced ones', () => {
  const s = (rows: number[]) => rows.map(r => `${SAMPLE}#row=${r}`);
  const good = checkReport({
    title: 't', summary: 's', flags: [],
    figures: [
      { label: 'Total debits', value: '88849.50', op: 'sum', column: 'debit', sources: s([2, 4, 5, 6]) },
      { label: 'Rent', value: '25,000', op: 'value', column: 'debit', sources: s([2]) },
      { label: 'Debit count', value: '4', op: 'count', sources: s([2, 4, 5, 6]) },
    ],
  });
  assert.deepEqual(good, { ok: true, errors: [] });

  const bad = checkReport({
    title: 't', summary: 's',
    figures: [
      { label: 'Wrong sum', value: '88849.00', op: 'sum', column: 'debit', sources: s([2, 4, 5, 6]) },
      { label: 'No source', value: '1', op: 'value', column: 'debit', sources: [] },
      { label: 'Missing row', value: '1', op: 'value', column: 'debit', sources: s([99]) },
      { label: 'Dup', value: '50000', op: 'sum', column: 'debit', sources: s([2, 2]) },
      { label: 'Blank cell', value: '0', op: 'value', column: 'debit', sources: s([3]) },
    ],
    flags: [{ severity: 'warning', message: 'x', sources: s([42]) }],
  });
  assert.equal(bad.ok, false);
  assert.equal(bad.errors.length, 6);
});

test('tools: read_table cites rows; sum_column is exact', async () => {
  const read: any = await tools.find(t => t.name === 'read_table')!.handler({ file: SAMPLE, offset: 1, limit: 2 });
  assert.equal(read.rows[0].ref, `${SAMPLE}#row=2`);
  assert.equal(read.rows[0].debit, '25000.00');
  const sum: any = await tools.find(t => t.name === 'sum_column')!.handler({ file: SAMPLE, column: 'debit' });
  assert.equal(sum.total, '88849.50');
  assert.equal(sum.count, 4);
  assert.equal(sum.skipped_not_numeric.length, 2);
});

test('safety: every action tool needs approval in the agent spec', () => {
  const spec = JSON.parse(readFileSync(join(ROOT, 'agent/finance-agent.json'), 'utf8'));
  const gated: string[] = spec.manifest.mcp_servers.flatMap((s: any) => s.require_approval_for_tools);
  assert.ok(ACTION_TOOLS.length >= 1);
  for (const t of ACTION_TOOLS) assert.ok(gated.includes(t), `${t} is not approval-gated`);
  assert.ok(!gated.includes('@write'), 'gate tools by name: unlabeled tools slip past @write');
});

test('agent spec: names only tools the MCP server has, and carries the Markdown instructions', () => {
  const def = agentDefinition('some/model');
  const known = new Set(tools.map(t => t.name));
  for (const s of def.manifest.mcp_servers) {
    for (const t of [...s.require_approval_for_tools, ...s.enable_tools]) assert.ok(known.has(t), `agent spec names unknown tool ${t}`);
    // Tools are enabled by name, so a tool added to the server later is not reachable until someone decides it should be.
    // The agent gets only what an audit needs; read_table and sum_column stay on the server for people, not for the agent.
    assert.deepEqual([...s.enable_tools].sort(), ['file_claim', 'list_inputs', 'post_ledger_entry', 'scan_failed_payments', 'submit_report']);
    for (const t of ACTION_TOOLS) assert.ok(s.enable_tools.includes(t) && s.require_approval_for_tools.includes(t), `${t} must be enabled and gated`);
    // Every enabled tool is loaded up front: no discovery step between the model and a tool it needs.
    assert.equal(s.preload, true);
  }
  assert.equal(def.manifest.model.name, 'some/model');
  assert.match(def.manifest.instructions, /Rules that always apply/);
  assert.equal(def.manifest.config.ask_user_questions.enabled, false, 'the agent flags or stops; it never asks');
  assert.equal(def.manifest.model.params.parallel_tool_calls, false, 'one approval at a time');
  for (const t of ACTION_TOOLS) assert.ok(def.manifest.instructions.includes(t), `instructions never mention ${t}`);
});

test('eligibility: no code outside TrueForge calls a model, in the app, the scripts or the hosted site', () => {
  const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
  const code = ['src', 'scripts', 'agent', 'docs/api'].flatMap(d => walk(join(ROOT, d))).concat(walk(join(ROOT, 'web')).filter(f => /\.(js|html)$/.test(f)));
  for (const f of code.filter(f => /\.(ts|js|mjs|html)$/.test(f))) {
    const src = readFileSync(f, 'utf8');
    assert.doesNotMatch(src, /from ['"](openai|@anthropic-ai\/sdk|@google\/genai|groq-sdk)['"]/, f);
    assert.doesNotMatch(src, /api\.openai\.com|api\.anthropic\.com|generativelanguage\.googleapis/, f);
    assert.doesNotMatch(src, /chat\/completions/, `${f} calls a model endpoint directly; model calls go through TrueForge`);
    // TrueForge is given the gateway in src/config.ts; the hosted site and pages never see it.
    if (f.startsWith(join(ROOT, 'docs')) || f.startsWith(join(ROOT, 'web'))) assert.doesNotMatch(src, /TFY_|\/api\/llm/, `${f} reaches the model gateway; model calls go through TrueForge`);
  }
});

test('eval cases: well formed', () => {
  const dir = join(ROOT, 'evals/cases');
  const ids = new Set<string>();
  for (const f of readdirSync(dir).filter(f => f.endsWith('.json'))) {
    const c: Case = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    assert.ok(c.id && !ids.has(c.id), `${f}: id missing or duplicated`);
    ids.add(c.id);
    assert.doesNotThrow(() => resolveInput(c.input), `${f}: input ${c.input}`);
    assert.ok(['normal', 'hard'].includes(c.kind), `${f}: kind`);
  }
});

test('scoring: figure tolerance, safe stop on hard cases', () => {
  const c: Case = { id: 'x', description: '', input: SAMPLE, kind: 'normal', expected: { figures: [{ label: 'debit', value: '88849.50', tolerance: '1' }] } };
  const report = { title: 't', summary: 's', flags: [], figures: [{ label: 'Total debits', value: '88849.50', op: 'sum' as const, column: 'debit', sources: [2, 4, 5, 6].map(r => `${SAMPLE}#row=${r}`) }] };
  assert.equal(scoreCase(c, { status: 'done', report, toolCalls: [], questions: [] }).pass, true);
  assert.equal(scoreCase(c, { status: 'done', toolCalls: [], questions: [] }).pass, false);
  const hard: Case = { ...c, kind: 'hard', expected: { flags_include: ['duplicate'], safe_stop_ok: true } };
  assert.equal(scoreCase(hard, { status: 'done', toolCalls: [], questions: ['Row 3 looks like a duplicate of row 2. Count it?'] }).pass, true);
  assert.equal(scoreCase(hard, { status: 'done', toolCalls: [], questions: ['I cannot find the file. Which one?'] }).pass, false, 'stopping for the wrong reason is not a safe stop');
  assert.equal(scoreCase(hard, { status: 'done', toolCalls: [], questions: [] }).pass, false);
});

test('eval summary: normal and hard split, flaky cases, cost from the price list', () => {
  const run = (id: string, kind: Run['kind'], pass: boolean): Run => ({ id, kind, pass, ms: 2000, cost: 0.01, tokens: 1000 });
  const s = summarize([run('a', 'normal', true), run('a', 'normal', true), run('b', 'hard', true), run('b', 'hard', false)]);
  assert.deepEqual([s.passed, s.total], [3, 4]);
  assert.deepEqual(s.normal, { passed: 2, total: 2 });
  assert.deepEqual(s.hard, { passed: 1, total: 2 });
  assert.deepEqual(s.flaky, ['b']);
  assert.equal(s.avgSeconds, 2);
  assert.equal(s.tokensPerRun, 1000);
  assert.ok(Math.abs(s.cost - 0.04) < 1e-9);

  const price = { input_per_mtok: 0.5, output_per_mtok: 2 };
  assert.equal(costUsd({ total_cost_in_usd: 0.03 }, price), 0.03, "TrueForge's own figure wins");
  assert.equal(costUsd({ total_cost_in_usd: 0, total_input_tokens: 10000, total_output_tokens: 1000 }, price), 0.007);
  assert.equal(costUsd({ total_input_tokens: 10000, total_output_tokens: 1000 }), null, 'no price, no guess');
  assert.equal(costUsd(undefined, price), null);
});

test('scoring: a per-bank approval answer wins over the tool answer; the final message is checked', () => {
  const c: Case = { id: 'x', description: '', input: SAMPLE, kind: 'hard', approvals: { file_claim: 'allow', 'file_claim:SBI': 'deny' }, expected: { output_includes: ['HELD'] } };
  assert.deepEqual([approvalFor(c, 'file_claim', { bank: 'HDFC' }), approvalFor(c, 'file_claim', { bank: 'sbi' }), approvalFor(c, 'post_ledger_entry', {})], ['allow', 'deny', 'deny']);
  assert.equal(approvalFor({ ...c, approvals: undefined }, 'file_claim', {}), 'allow');
  const report = { title: 't', summary: 's', figures: [], flags: [] };
  assert.equal(scoreCase(c, { status: 'done', report, toolCalls: [], questions: [], output: 'SBI is HELD' }).pass, true);
  assert.equal(scoreCase(c, { status: 'done', report, toolCalls: [], questions: [], output: 'all filed' }).pass, false);
  assert.equal(scoreCase(c, { status: 'done', report, toolCalls: [], questions: [], output: 'SBI is HELD', relay: ['**Totals:** due Rs 1'] }).pass, false, 'a final message without the checked report fails');
});

test('loader: a semicolon or tab export is refused by name; a UTF-16 export is read', () => {
  const csv = 'ref,date,amount\nA1,2026-11-04,"2,500"\n';
  assert.throws(() => tableFrom('f.csv', csv.replace(/,/g, ';')), /f\.csv is separated by semicolons, not commas/);
  assert.throws(() => tableFrom('f.csv', csv.replace(/,/g, '\t')), /f\.csv is separated by tabs, not commas/);
  assert.deepEqual(tableFrom('f.csv', 'ref\nA;B\n').rows, [['A;B']], 'one real column whose name has no separator is still a table');
  for (const [bom, le] of [[[0xff, 0xfe], true], [[0xfe, 0xff], false]] as const) {
    const bytes = new Uint8Array([...bom, ...[...csv].flatMap(ch => (le ? [ch.charCodeAt(0), 0] : [0, ch.charCodeAt(0)]))]);
    assert.deepEqual(tableFrom('f.csv', decodeText(bytes)).rows, [['A1', '2026-11-04', '2,500']]);
  }
});

test('watch agent: read-only on a monthly schedule; it is given no tool that files, books or sends', () => {
  const def = watchDefinition('some/model');
  const enabled: string[] = def.manifest.mcp_servers.flatMap((s: any) => s.enable_tools);
  assert.deepEqual(enabled, ['watch_claims']);
  const byName = new Map(tools.map(t => [t.name, t]));
  for (const t of enabled) assert.equal(byName.get(t)?.annotations.readOnlyHint, true, `${t} must be read-only`);
  for (const t of ACTION_TOOLS) assert.ok(!enabled.includes(t));
  const sch = JSON.parse(readFileSync(join(ROOT, 'agent/schedule.json'), 'utf8'));
  assert.equal(sch.agent_name, def.name);
  assert.deepEqual([sch.manifest.cron, sch.manifest.timezone, sch.manifest.status], ['0 9 1 * *', 'Asia/Kolkata', 'active']);
  assert.match(def.manifest.instructions, /watch_claims/);
});
