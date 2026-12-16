import { copyFileSync, existsSync, readFileSync, readdirSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import { ROOT, config } from '../config.ts';
import { ForgeClient } from '../forge.ts';
import { runAgent } from '../agentRun.ts';
import { INSTRUCTION } from '../instruction.ts';
import { approvalFor, costUsd, scoreCase, summarize, type Case, type CaseScore, type Price } from '../../evals/score.ts';
import type { Report } from '../report.ts';
import { resolveInput } from '../data.ts';
import { auditPath, relayLines } from '../copeybara/final.ts';

/** The agent cites the copy in inputs/; point its references back at the case's own file for scoring. */
function rebase(r: Report, from: string, to: string): Report {
  const fix = (refs: string[]) => (refs ?? []).map(x => x.replace(from + '#', to + '#'));
  return { ...r, figures: (r.figures ?? []).map(f => ({ ...f, sources: fix(f.sources) })), flags: (r.flags ?? []).map(f => ({ ...f, sources: fix(f.sources) })) };
}

// `npm run eval` runs every case in evals/cases/ through TrueForge with the same
// instruction a user types, answers pauses as the case says, and prints the score.
// Options: --only <id> · --repeat <n> (run each case n times to measure flakes) · --concurrency <n>

const args = process.argv.slice(2);
const only = args.includes('--only') ? args[args.indexOf('--only') + 1] : undefined;
const concurrency = Number(args.includes('--concurrency') ? args[args.indexOf('--concurrency') + 1] : 2);
const repeat = Math.max(1, Number(args.includes('--repeat') ? args[args.indexOf('--repeat') + 1] : 1));
// Local TrueForge may report no cost; agent/prices.json holds the gateway's listed price per model for that case.
// Gateway models get a provider prefix in TrueForge (e.g. tfy-gateway/openai-gpt-5-4-nano), so match on the name's tail.
const PRICES: Record<string, Price> = JSON.parse(readFileSync(join(ROOT, 'agent/prices.json'), 'utf8'));
const flat = (m: string) => m.toLowerCase().replace(/[^a-z0-9]+/g, '');
const price: Price | undefined = PRICES[config.model] ?? Object.entries(PRICES).find(([k]) => !k.startsWith('_') && flat(config.model).endsWith(flat(k.split('/').pop()!)))?.[1];

// evals/cases/ is the test set; evals/holdout/ holds cases written blind from the rubric, answers worked by hand.
const cases: Case[] = ['evals/cases', 'evals/holdout'].flatMap(d => readdirSync(join(ROOT, d)).filter(f => f.endsWith('.json')).sort()
  .map(f => JSON.parse(readFileSync(join(ROOT, d, f), 'utf8'))))
  .filter(c => !only || c.id === only);
if (!cases.length) { console.error('No cases found in evals/cases/ or evals/holdout/.'); process.exit(2); }

const forge = new ForgeClient();
if (!(await forge.ping())) { console.error(`TrueForge not reachable at ${config.trueforgeUrl}. Run \`npm start\` first.`); process.exit(1); }
// Save finance-agent on the model under test (AGENT_MODEL, else the first of TFY_MODELS), so the score and cost are that model's.
await forge.upsertAgent(config.model);

interface Row extends CaseScore { kind: Case['kind']; ms: number; cost: number; priced: boolean; tokens: number; input_tokens: number; output_tokens: number; cache_read_tokens: number; model_calls: number; sessionId: string; error?: string; output?: string }

const RUN = Date.now().toString(36);
let runs = 0;

async function runCase(c: Case): Promise<Row> {
  const questions: string[] = [];
  // Load the input the way a user does on finale day: drop the file into inputs/.
  mkdirSync(config.inputsDir, { recursive: true });
  // Each run gets its own copy under its own name. The mock filing register is keyed by file, so a second
  // `npm run eval`, or `--repeat`, would otherwise find the claims already filed and have nothing to approve.
  const loaded = `inputs/${c.id}__${RUN}-${++runs}__${basename(c.input)}`;
  copyFileSync(resolveInput(c.input), join(ROOT, loaded));
  try {
    const r = await runAgent(forge, INSTRUCTION(loaded, c.as_of), {
      onApproval: async call => {
        return approvalFor(c, call.name, call.args) === 'allow' ? { allow: true } : { allow: false, reason: 'Rejected by the reviewer (test policy).' };
      },
      onQuestion: async q => { questions.push(String(q.args?.question ?? '')); return c.answer ?? 'Do not guess. Flag what you cannot verify and finish with what you can.'; },
    });
    // The report is the one submit_report checked and saved for this file; the final message must carry it.
    const saved = auditPath(loaded, 'json');
    const report: Report | undefined = existsSync(saved) ? JSON.parse(readFileSync(saved, 'utf8')) : undefined;
    const s = scoreCase(c, { status: r.status, report: report && rebase(report, loaded, c.input), toolCalls: r.toolCalls, questions, output: r.output, relay: report && relayLines(loaded) });
    const cost = costUsd(r.metrics, price);
    // Tool calls run one at a time, so a run makes one model call per tool call plus the final answer.
    return { ...s, kind: c.kind, ms: r.ms, cost: cost ?? 0, priced: cost !== null, tokens: r.metrics?.total_tokens ?? 0, input_tokens: r.metrics?.total_input_tokens ?? 0, output_tokens: r.metrics?.total_output_tokens ?? 0,
      cache_read_tokens: r.metrics?.cache_read_tokens ?? 0, model_calls: r.toolCalls.length + 1, sessionId: r.sessionId, error: r.error, output: r.output };
  } catch (e) {
    return { id: c.id, kind: c.kind, pass: false, checks: [{ name: 'ran', pass: false, detail: (e as Error).message }], ms: 0, cost: 0, priced: false, tokens: 0, input_tokens: 0, output_tokens: 0, cache_read_tokens: 0, model_calls: 0, sessionId: '', error: (e as Error).message };
  } finally {
    // The copy is the eval's own; the saved report and the mock outbox stay for inspection.
    rmSync(join(ROOT, loaded), { force: true });
  }
}

const rows: Row[] = [];
const queue = cases.flatMap(c => Array.from({ length: repeat }, () => c));
await Promise.all(Array.from({ length: Math.max(1, concurrency) }, async () => {
  while (queue.length) {
    const c = queue.shift()!;
    const row = await runCase(c);
    rows.push(row);
    console.log(`${row.pass ? '✓' : '✗'} ${c.id.padEnd(28)} ${(row.ms / 1000).toFixed(1).padStart(6)} s  ${String(row.tokens).padStart(7)} tok  ${String(row.cache_read_tokens).padStart(6)} cached  $${row.cost.toFixed(4)}`);
    for (const ch of row.checks.filter(x => !x.pass)) console.log(`    ✗ ${ch.name}${ch.detail ? `: ${ch.detail}` : ''}`);
  }
}));

const s = summarize(rows);
const frac = (a: { passed: number; total: number }) => `${a.passed}/${a.total}`;
const cost = rows.every(r => r.priced) ? `cost $${s.cost.toFixed(4)} ($${(s.cost / s.total).toFixed(4)} per run)` : `cost not reported by TrueForge; add ${config.model} to agent/prices.json`;
console.log(`\nScore: ${frac(s)} (${Math.round((100 * s.passed) / s.total)}%) · normal ${frac(s.normal)} · hard ${frac(s.hard)}${repeat > 1 ? ` · ${repeat} runs per case, ${s.flaky.length} flaky${s.flaky.length ? ` (${s.flaky.join(', ')})` : ''}` : ''}`);
console.log(`${s.tokensPerRun} tokens per run · ${cost} · avg ${s.avgSeconds.toFixed(1)} s per run · model ${config.model}`);

mkdirSync(join(ROOT, 'evals/results'), { recursive: true });
const out = join(ROOT, 'evals/results', `${new Date().toISOString().replace(/[:.]/g, '-')}__${config.model.replace(/[^A-Za-z0-9.-]+/g, '_')}.json`);
writeFileSync(out, JSON.stringify({ model: config.model, fallback: config.fallbackModel, at: new Date().toISOString(), repeat, ...s, rows }, null, 2));
console.log('docs/RESULTS.md: npm run results');
console.log(`details: ${out.replace(ROOT + '/', '')}`);
process.exit(s.passed === s.total ? 0 : 1);
