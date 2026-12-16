import { existsSync, readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { ROOT, config } from '../config.ts';
import { resolveInput } from '../data.ts';
import { ForgeClient, type Approval, type PendingCall } from '../forge.ts';
import { runAgent } from '../agentRun.ts';
import { INSTRUCTION } from '../instruction.ts';
import { auditPath, relayLines } from '../copeybara/final.ts';
import { markdownToHtml } from '../copeybara/html.ts';
import { tools } from '../mcp/tools.ts';

// One audit started from the web app. Two ways to run it:
//
//   agent: the saved TrueForge agent runs the turn; the model decides which tool to call, and TrueForge
//          pauses at each gated action. This is the product. It needs `npm start` and a gateway key.
//   tools: no model. The same tool code is called in the order the agent's instructions give.
//          It exists so the reviewer screen can be tried without a key, and it is labelled as such everywhere.
//
// In both, every approval is answered by the person at the screen, and nothing is filed or booked without one.

export type Mode = 'agent' | 'tools';
export type RunEvent =
  | { type: 'started'; mode: Mode; model: string | null; file: string; as_of: string | null; instruction: string }
  | { type: 'session'; id: string; url: string }
  | { type: 'tool'; name: string }
  | { type: 'result'; name: string; text: string }
  | { type: 'approval'; id: string; name: string; args: any }
  | { type: 'decision'; id: string; allow: boolean; reason: string }
  | { type: 'note'; text: string }
  | { type: 'done'; status: string; error?: string; report_html: string; relayed: boolean | null; ms: number; tokens: number | null; cost_usd: number | null };

export interface Run {
  id: string; mode: Mode; file: string; as_of: string | null;
  events: RunEvent[]; finished: boolean;
  subscribe(fn: (e: RunEvent) => void): () => void;
  /** Answer a waiting approval. Returns false if there is no such approval waiting. */
  decide(approvalId: string, allow: boolean, reason?: string): boolean;
}

const runs = new Map<string, Run>();
export const getRun = (id: string) => runs.get(id);

const clean = (s: unknown) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, 300);

/** What a reviewer may be shown and asked: the two action tools, and nothing else. */
const GATED = new Set(['file_claim', 'post_ledger_entry']);

export async function forgeStatus(): Promise<{ reachable: boolean; model: string | null; url: string }> {
  const reachable = await new ForgeClient().ping();
  return { reachable, model: reachable && config.model ? config.model : null, url: config.trueforgeUrl };
}

export function startRun(input: { file: string; as_of?: string | null; mode: Mode }): Run {
  const file = relative(ROOT, resolveInput(input.file)).split('\\').join('/');
  const asOf = input.as_of ? String(input.as_of) : null;
  if (asOf && !/^\d{4}-\d{2}-\d{2}$/.test(asOf)) throw new Error('The as-of date must be YYYY-MM-DD.');
  const id = `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  const listeners = new Set<(e: RunEvent) => void>();
  const waiting = new Map<string, (a: Approval) => void>();
  let seq = 0;

  const run: Run = {
    id, mode: input.mode, file, as_of: asOf, events: [], finished: false,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    decide(approvalId, allow, reason) {
      const answer = waiting.get(approvalId);
      if (!answer) return false;
      waiting.delete(approvalId);
      const why = allow ? '' : clean(reason) || 'Rejected by the reviewer.';
      emit({ type: 'decision', id: approvalId, allow, reason: why });
      answer(allow ? { allow: true } : { allow: false, reason: why });
      return true;
    },
  };
  const emit = (e: RunEvent) => { run.events.push(e); for (const fn of listeners) fn(e); };
  /** Shows the action to the reviewer and waits. There is no timeout and no default: no answer is never a yes. */
  const ask = (name: string, args: any): Promise<Approval> => new Promise(res => {
    const approvalId = `a${++seq}`;
    waiting.set(approvalId, res);
    emit({ type: 'approval', id: approvalId, name, args });
  });
  const finish = (status: string, t0: number, extra: { error?: string; output?: string; tokens?: number | null; cost?: number | null } = {}) => {
    // The report shown is the one submit_report checked and saved, not the model's retelling of it.
    const saved = auditPath(file, 'md');
    const md = existsSync(saved) ? readFileSync(saved, 'utf8') : '';
    const relayed = extra.output === undefined || !md ? null : relayLines(file).every(l => extra.output!.includes(l));
    run.finished = true;
    emit({ type: 'done', status, error: extra.error, report_html: md ? markdownToHtml(md) : '', relayed, ms: Date.now() - t0, tokens: extra.tokens ?? null, cost_usd: extra.cost ?? null });
  };

  runs.set(id, run);
  const instruction = INSTRUCTION(file, asOf ?? undefined);
  const t0 = Date.now();
  queueMicrotask(() => {
    emit({ type: 'started', mode: input.mode, model: input.mode === 'agent' ? config.model : null, file, as_of: asOf, instruction });
    const work = input.mode === 'agent' ? agentRun(instruction, emit, ask) : toolsRun(file, asOf, emit, ask);
    work.then(r => finish(r.status, t0, r), e => finish('error', t0, { error: (e as Error).message }));
  });
  return run;
}

type Emit = (e: RunEvent) => void;
type Ask = (name: string, args: any) => Promise<Approval>;
type Outcome = { status: string; error?: string; output?: string; tokens?: number | null; cost?: number | null };

async function agentRun(instruction: string, emit: Emit, ask: Ask): Promise<Outcome> {
  const forge = new ForgeClient();
  if (!(await forge.ping())) throw new Error(`TrueForge is not reachable at ${config.trueforgeUrl}. Run \`npm start\` first.`);
  const r = await runAgent(forge, instruction, {
    onSession: sessionId => emit({ type: 'session', id: sessionId, url: config.trueforgeUrl }),
    onEvent: e => { if (e.type === 'model.message.delta') for (const c of e.toolCalls ?? []) if (c?.toolInfo?.name) emit({ type: 'tool', name: c.toolInfo.name }); },
    onApproval: (call: PendingCall) => ask(call.name, call.args),
    // The agent is configured not to ask questions. If one arrives anyway it gets the standing answer, not a guess.
    onQuestion: async () => 'Do not ask. Flag what you cannot verify and finish with what you can.',
  }, s => emit({ type: 'note', text: s }));
  return { status: r.status, error: r.error, output: r.output ?? '', tokens: r.metrics?.total_tokens ?? null, cost: r.metrics?.total_cost_in_usd ?? null };
}

/** The steps of agent/instructions.md, carried out by code. No model reads or writes anything here. */
async function toolsRun(file: string, asOf: string | null, emit: Emit, ask: Ask): Promise<Outcome> {
  const call = async (name: string, args: any): Promise<string> => {
    emit({ type: 'tool', name });
    let text: string;
    try { text = String(await tools.find(t => t.name === name)!.handler(args)); } catch (e) { text = (e as Error).message; }
    emit({ type: 'result', name, text: text.split('\n---\n')[0].slice(0, 4000) });
    return text;
  };
  const scan = await call('scan_failed_payments', { file, ...(asOf ? { as_of: asOf } : {}) });
  const args = JSON.parse(scan.split('\n').at(-1)!.replace(/^.*call submit_report: /, ''));
  const planned = [...scan.matchAll(/^\d+\. file_claim (\{.*\})$/gm)].map(m => JSON.parse(m[1]));
  let ledger = /(?:If none is FILED, call|Call) post_ledger_entry (\{.*\})/.exec(scan)?.[1] ?? '';
  for (const claim of planned) {
    const status = args.banks.find((b: any) => b.bank === claim.bank);
    const answer = await ask('file_claim', claim);
    if (!answer.allow) { Object.assign(status, { status: 'HELD', reason: answer.reason }); continue; }
    const result = await call('file_claim', claim);
    if (!/^(FILED|ALREADY_FILED)/.test(result)) { Object.assign(status, { status: 'HELD', reason: clean(result) }); continue; }
    ledger = /post_ledger_entry (\{.*\})/.exec(result)?.[1] ?? ledger;
    Object.assign(status, { status: 'FILED' });
    delete status.reason;
  }
  if (ledger) {
    const ledgerArgs = JSON.parse(ledger);
    const answer = await ask('post_ledger_entry', ledgerArgs);
    if (!answer.allow) args.ledger_held_reason = answer.reason;
    else if (!/^(POSTED|ALREADY_POSTED)/.test(await call('post_ledger_entry', ledgerArgs))) args.ledger_held_reason = 'The ledger refused the entry.';
  }
  const done = await call('submit_report', args);
  return { status: done.startsWith('REPORT ACCEPTED') ? 'done' : 'error', error: done.startsWith('REPORT ACCEPTED') ? undefined : done.split('\n')[0] };
}

export { GATED };
