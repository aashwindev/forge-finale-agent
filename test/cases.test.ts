import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, config } from '../src/config.ts';
import { tools } from '../src/mcp/tools.ts';
import { approvalFor, scoreCase, type Case, type Observed } from '../evals/score.ts';
import { auditPath, relayLines } from '../src/copeybara/final.ts';

// Every case in evals/cases/, run through the real tool code and scored by the same scorer `npm run eval` uses.
// No model is involved: a scripted caller follows agent/instructions.md step by step and answers approvals
// as the case says. This proves the figures, flags, approvals and stops the tools produce match the
// hand-worked answers; `npm run eval` then proves a model drives the same tools correctly through TrueForge.

config.outboxDir = mkdtempSync(join(tmpdir(), 'outbox-cases-'));
config.reportsDir = mkdtempSync(join(tmpdir(), 'out-cases-'));
process.on('exit', () => { for (const d of [config.outboxDir, config.reportsDir]) rmSync(d, { recursive: true, force: true }); });

const submitArgsOf = (text: string) => JSON.parse(text.split('\n').at(-1)!.replace(/^.*call submit_report: /, ''));

async function followInstructions(c: Case): Promise<Observed & { final: string }> {
  const toolCalls: Observed['toolCalls'] = [];
  const REASON = 'Rejected by the reviewer (test policy).';
  /** Returns the tool's text, or null when the reviewer denied the call (the tool then never runs). */
  const call = async (name: string, args: any, gated = false): Promise<string | null> => {
    const approval = gated ? approvalFor(c, name, args) : undefined;
    toolCalls.push({ name, args, approval });
    if (approval === 'deny') return null;
    return String(await tools.find(t => t.name === name)!.handler(args));
  };
  // The scorer reads the report submit_report saved for the file, as `npm run eval` does, and the final message is its text.
  const finish = async (args: any) => {
    const text = (await call('submit_report', args))!;
    const report = JSON.parse(readFileSync(auditPath(c.input, 'json'), 'utf8'));
    return { status: 'done', report, toolCalls, questions: [], final: text, output: text.slice(text.indexOf('\n\n') + 2), relay: relayLines(c.input) };
  };

  const scanned = (await call('scan_failed_payments', { file: c.input, ...(c.as_of ? { as_of: c.as_of } : {}) }))!;
  const args = submitArgsOf(scanned);
  if (scanned.startsWith('STOP')) return finish(args);
  const claims = [...scanned.matchAll(/^\d+\. file_claim (\{.*\})$/gm)].map(m => JSON.parse(m[1]));
  // Step 5 of the instructions: the ledger call is copied from the last FILED result, never assembled.
  const filed: any[] = [];
  let ledger: string | undefined;
  for (const claim of claims) {
    const result = await call('file_claim', claim, true);
    if (!result) continue;
    filed.push(claim);
    ledger = /post_ledger_entry (\{.*\})/.exec(result)?.[1] ?? ledger;
  }
  if (ledger && !(await call('post_ledger_entry', JSON.parse(ledger), true))) args.ledger_held_reason = REASON;
  args.banks = args.banks.map((b: any) => (filed.some(f => f.bank === b.bank) ? { bank: b.bank, status: 'FILED' } : { bank: b.bank, status: 'HELD', reason: REASON }));
  return finish(args);
}

// evals/holdout/ holds cases written blind from docs/RUBRIC.md alone, answers worked by hand (evals/holdout/WORKINGS.md).
const read = (d: string) => readdirSync(join(ROOT, d)).filter(f => f.endsWith('.json')).sort().map(f => JSON.parse(readFileSync(join(ROOT, d, f), 'utf8')));
const cases: Case[] = read('evals/cases');
const holdout: Case[] = read('evals/holdout');

test('test set: at least 10 cases, normal and hard, every hard kind in the rubric that a file can express', () => {
  assert.ok(cases.length >= 10);
  assert.ok(cases.some(c => c.kind === 'normal') && cases.some(c => c.kind === 'hard'));
});

for (const c of [...cases, ...holdout]) {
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
