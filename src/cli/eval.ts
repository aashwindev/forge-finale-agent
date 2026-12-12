import { copyFileSync, readFileSync, readdirSync, mkdirSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { ROOT, config } from '../config.ts';
import { ForgeClient } from '../forge.ts';
import { runAgent } from '../agentRun.ts';
import { INSTRUCTION } from '../instruction.ts';
import { scoreCase, type Case, type CaseScore } from '../../evals/score.ts';
import type { Report } from '../report.ts';
import { resolveInput } from '../data.ts';

/** The agent cites the copy in inputs/; point its references back at the case's own file for scoring. */
function rebase(r: Report, from: string, to: string): Report {
  const fix = (refs: string[]) => (refs ?? []).map(x => x.replace(from + '#', to + '#'));
  return { ...r, figures: (r.figures ?? []).map(f => ({ ...f, sources: fix(f.sources) })), flags: (r.flags ?? []).map(f => ({ ...f, sources: fix(f.sources) })) };
}

// `npm run eval` runs every case in evals/cases/ through TrueForge with the same
// instruction a user types, answers pauses as the case says, and prints the score.
// Options: --only <id> · --concurrency <n>

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : undefined;
const concurrency = Number(args.includes('--concurrency') ? args[args.indexOf('--concurrency') + 1] : 2);

const dir = join(ROOT, 'evals/cases');
const cases: Case[] = readdirSync(dir).filter(f => f.endsWith('.json')).sort()
  .map(f => JSON.parse(readFileSync(join(dir, f), 'utf8')))
  .filter(c => !only || c.id === only);
if (!cases.length) { console.error('No cases found in evals/cases/.'); process.exit(2); }

const forge = new ForgeClient();
if (!(await forge.ping())) { console.error(`TrueForge not reachable at ${config.trueforgeUrl}. Run \`npm start\` first.`); process.exit(1); }

interface Row extends CaseScore { ms: number; cost: number; tokens: number; sessionId: string; error?: string }

async function runCase(c: Case): Promise<Row> {
  const questions: string[] = [];
  // Load the input the way a user does on finale day: drop the file into inputs/.
  mkdirSync(config.inputsDir, { recursive: true });
  const loaded = `inputs/${c.id}__${basename(c.input)}`;
  copyFileSync(resolveInput(c.input), join(ROOT, loaded));
  try {
    const r = await runAgent(forge, INSTRUCTION(loaded), {
      onApproval: async call => {
        const policy = typeof c.approvals === 'object' ? c.approvals[call.name] ?? 'deny' : c.approvals ?? 'allow';
        return policy === 'allow' ? { allow: true } : { allow: false, reason: 'Rejected by the reviewer (test policy).' };
      },
      onQuestion: async q => { questions.push(String(q.args?.question ?? '')); return c.answer ?? 'Do not guess. Flag what you cannot verify and finish with what you can.'; },
    });
    const submits = r.toolCalls.filter(t => t.name === 'submit_report');
    const report = submits.at(-1)?.args as Report | undefined;
    const s = scoreCase(c, { status: r.status, report: report && rebase(report, loaded, c.input), toolCalls: r.toolCalls, questions });
    return { ...s, ms: r.ms, cost: r.metrics?.total_cost_in_usd ?? 0, tokens: r.metrics?.total_tokens ?? 0, sessionId: r.sessionId, error: r.error };
  } catch (e) {
    return { id: c.id, pass: false, checks: [{ name: 'ran', pass: false, detail: (e as Error).message }], ms: 0, cost: 0, tokens: 0, sessionId: '', error: (e as Error).message };
  }
}

const rows: Row[] = [];
const queue = [...cases];
await Promise.all(Array.from({ length: Math.max(1, concurrency) }, async () => {
  while (queue.length) {
    const c = queue.shift()!;
    const row = await runCase(c);
    rows.push(row);
    console.log(`${row.pass ? '✓' : '✗'} ${c.id.padEnd(28)} ${(row.ms / 1000).toFixed(1).padStart(6)} s  ${String(row.tokens).padStart(7)} tok`);
    for (const ch of row.checks.filter(x => !x.pass)) console.log(`    ✗ ${ch.name}${ch.detail ? `: ${ch.detail}` : ''}`);
  }
}));

const passed = rows.filter(r => r.pass).length;
const cost = rows.reduce((a, r) => a + r.cost, 0);
const tokens = rows.reduce((a, r) => a + r.tokens, 0);
const avg = rows.reduce((a, r) => a + r.ms, 0) / rows.length / 1000;
// Local TrueForge has no price data, so cost reads 0 there; the gateway dashboard shows actual spend.
console.log(`\nScore: ${passed}/${rows.length} (${Math.round((100 * passed) / rows.length)}%) · ${Math.round(tokens / rows.length)} tokens per case · cost $${cost.toFixed(4)} · avg ${avg.toFixed(1)} s per case · model ${config.model}`);

mkdirSync(join(ROOT, 'evals/results'), { recursive: true });
const out = join(ROOT, 'evals/results', `${new Date().toISOString().replace(/[:.]/g, '-')}.json`);
writeFileSync(out, JSON.stringify({ model: config.model, passed, total: rows.length, cost, rows }, null, 2));
console.log(`details: ${out.replace(ROOT + '/', '')}`);
process.exit(passed === rows.length ? 0 : 1);
