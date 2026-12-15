import { createInterface } from 'node:readline/promises';
import { relative } from 'node:path';
import { ROOT, config } from '../config.ts';
import { ForgeClient } from '../forge.ts';
import { runAgent } from '../agentRun.ts';
import { INSTRUCTION } from '../instruction.ts';
import { resolveInput } from '../data.ts';

// Terminal front end: `npm run agent -- inputs/case.csv [YYYY-MM-DD]`. Streams the TrueForge
// session, asks you to approve each gated action, and prints cost and time.
// The same session is visible in the TrueForge UI.

const file = process.argv[2];
const asOf = process.argv[3];
if (!file || (asOf && !/^\d{4}-\d{2}-\d{2}$/.test(asOf))) { console.error('Usage: npm run agent -- <input file under inputs/ or data/samples/> [as-of date YYYY-MM-DD]'); process.exit(2); }
const rel = relative(ROOT, resolveInput(file));

const forge = new ForgeClient();
if (!(await forge.ping())) { console.error(`TrueForge not reachable at ${config.trueforgeUrl}. Run \`npm start\` first.`); process.exit(1); }

const rl = createInterface({ input: process.stdin });
// Answers are read line by line, so they can be typed or piped in (`printf 'y\nn\nreason\n' | npm run agent -- ...`).
// If the input ends while an approval is waiting, the action is denied: no answer is never a yes.
const typed: string[] = [];
const waiting: ((line: string | null) => void)[] = [];
let inputEnded = false;
rl.on('line', line => { const w = waiting.shift(); if (w) w(line); else typed.push(line); });
rl.on('close', () => { inputEnded = true; for (const w of waiting.splice(0)) w(null); });
const ask = (prompt: string): Promise<string | null> => {
  process.stdout.write(prompt);
  if (typed.length) return Promise.resolve(typed.shift()!);
  return inputEnded ? Promise.resolve(null) : new Promise(res => waiting.push(res));
};
const dim = (s: string) => `\x1b[2m${s}\x1b[0m`;

const result = await runAgent(forge, INSTRUCTION(rel, asOf), {
  onSession: id => console.log(dim(`TrueForge session ${id}  (${config.trueforgeUrl} → Agents → finance-agent → Sessions)\n`)),
  onText: (d, thread) => { if (thread === 'main') process.stdout.write(d); },
  onEvent: e => {
    // A tool call's name arrives in the first delta that carries toolInfo.
    if (e.type === 'model.message.delta') for (const c of e.toolCalls ?? []) if (c?.toolInfo?.name) console.log(dim(`\n→ ${c.toolInfo.name}${e.threadId && e.threadId !== 'main' ? ` (subagent ${e.threadId})` : ''}`));
  },
  onApproval: async c => {
    console.log(`\n\n⏸  Approval needed: ${c.name}\n${JSON.stringify(c.args, null, 2)}`);
    const a = await ask('Allow? [y/N] ');
    if (a === null) return { allow: false, reason: 'No reviewer answered.' };
    if (['y', 'yes'].includes(a.trim().toLowerCase())) return { allow: true };
    return { allow: false, reason: ((await ask('Reason (optional): ')) ?? '').trim() || 'Rejected by the reviewer.' };
  },
  onQuestion: async q => {
    console.log(`\n\n❓ ${q.args.question}`);
    (q.args.options ?? []).forEach((o: any, i: number) => console.log(`  ${i + 1}. ${typeof o === 'string' ? o : o.label ?? JSON.stringify(o)}`));
    const a = ((await ask('Answer (number or text): ')) ?? '').trim();
    const opt = q.args.options?.[Number(a) - 1];
    return opt ? (typeof opt === 'string' ? opt : opt.label ?? JSON.stringify(opt)) : a;
  },
}, s => console.log(`\n! ${s}`));
rl.close();

const m = result.metrics;
console.log(`\n\n${result.status === 'done' ? '✓' : '✗'} ${result.status}${result.error ? `: ${result.error}` : ''}`);
console.log(`time ${(result.ms / 1000).toFixed(1)} s · tokens ${m?.total_tokens ?? '?'} · cost $${(m?.total_cost_in_usd ?? 0).toFixed(4)}${result.usedFallback ? ` · fallback ${config.fallbackModel}` : ''}`);
console.log(`full report: out/audits/ · letters, escalation packs and ledger entries: outbox/ · to browse them: npm run desk`);
process.exit(result.status === 'done' ? 0 : 1);
