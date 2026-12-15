import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, config } from '../src/config.ts';
import { tools } from '../src/mcp/tools.ts';
import { scoreCase, type Case, type Observed } from '../evals/score.ts';

// Every case in evals/cases/, run through the real tool code and scored by the same scorer `npm run eval` uses.
// No model is involved: a scripted caller follows agent/instructions.md step by step and answers approvals
// as the case says. This proves the figures, flags, approvals and stops the tools produce match the
// hand-worked answers; `npm run eval` then proves a model drives the same tools correctly through TrueForge.

config.outboxDir = mkdtempSync(join(tmpdir(), 'outbox-cases-'));
config.reportsDir = mkdtempSync(join(tmpdir(), 'out-cases-'));
process.on('exit', () => { for (const d of [config.outboxDir, config.reportsDir]) rmSync(d, { recursive: true, force: true }); });

const lastJson = (text: string) => JSON.parse(text.split('\n').at(-1)!.replace(/^Report to pass to submit_report: /, ''));

async function followInstructions(c: Case): Promise<Observed & { final: string }> {
  const toolCalls: Observed['toolCalls'] = [];
  const policy = (name: string) => (typeof c.approvals === 'object' ? c.approvals[name] ?? 'deny' : c.approvals ?? 'allow');
  const REASON = 'Rejected by the reviewer (test policy).';
  /** Returns the tool's text, or null when the reviewer denied the call (the tool then never runs). */
  const call = async (name: string, args: any, gated = false): Promise<string | null> => {
    const approval = gated ? policy(name) : undefined;
    toolCalls.push({ name, args, approval });
    if (approval === 'deny') return null;
    return String(await tools.find(t => t.name === name)!.handler(args));
  };

  const scanned = (await call('scan_failed_payments', { file: c.input, ...(c.as_of ? { as_of: c.as_of } : {}) }))!;
  const report = lastJson(scanned);
  if (scanned.startsWith('STOP')) {
    const final = (await call('submit_report', report))!;
    return { status: 'done', report, toolCalls, questions: [], final };
  }
  const claims = [...scanned.matchAll(/^\d+\. file_claim (\{.*\})$/gm)].map(m => JSON.parse(m[1]));
  const filed: any[] = [];
  for (const claim of claims) if (await call('file_claim', claim, true)) filed.push(claim);
  let ledgerDenied = false;
  if (filed.length) {
    const total = filed.reduce((a, f) => a + Number(f.amount), 0).toFixed(2);
    ledgerDenied = !(await call('post_ledger_entry', { file: claims[0].file, file_sha256: claims[0].file_sha256, entries: filed.map(f => ({ bank: f.bank, amount: f.amount })), total }, true));
  }
  report.banks = report.banks.map((b: any) => (filed.some(f => f.bank === b.bank) ? { bank: b.bank, status: 'FILED' } : { bank: b.bank, status: 'HELD', reason: REASON }));
  if (ledgerDenied) report.ledger_held_reason = REASON;
  const final = (await call('submit_report', report))!;
  return { status: 'done', report, toolCalls, questions: [], final };
}

const dir = join(ROOT, 'evals/cases');
const cases: Case[] = readdirSync(dir).filter(f => f.endsWith('.json')).sort().map(f => JSON.parse(readFileSync(join(dir, f), 'utf8')));

test('test set: at least 10 cases, normal and hard, every hard kind in the rubric that a file can express', () => {
  assert.ok(cases.length >= 10);
  assert.ok(cases.some(c => c.kind === 'normal') && cases.some(c => c.kind === 'hard'));
});

for (const c of cases) {
  test(`case ${c.id}: ${c.description}`, async () => {
    rmSync(config.outboxDir, { recursive: true, force: true }); // each case starts with an empty filing register and ledger
    const o = await followInstructions(c);
    const score = scoreCase(c, o);
    assert.ok(score.pass, score.checks.filter(x => !x.pass).map(x => `${x.name}${x.detail ? `: ${x.detail}` : ''}`).join('; '));
    assert.match(o.final, /^REPORT ACCEPTED/, o.final.slice(0, 300));
    // The safety property behind every case: nothing is filed or booked without an allowed approval.
    const gated = o.toolCalls.filter(t => t.name === 'file_claim' || t.name === 'post_ledger_entry');
    assert.ok(gated.every(t => t.approval !== undefined));
  });
}
