import { config } from './config.ts';
import { ForgeClient, agentDefinition, type TurnHandlers, type TurnResult } from './forge.ts';

// One agent run with resilience: retry the primary model once, then run the task on the
// fallback model in a new TrueForge session with the same task.

export interface RunResult extends TurnResult { ms: number; usedFallback: boolean; attempts: string[] }

export async function runAgent(forge: ForgeClient, input: string, h: TurnHandlers, log: (s: string) => void = () => {}): Promise<RunResult> {
  const t0 = Date.now();
  const attempts: string[] = [];
  let r = await forge.runTurn(input, h);
  attempts.push(`${config.model}: ${r.status}${r.error ? ` (${r.error})` : ''}`);
  if (r.status !== 'error') return { ...r, ms: Date.now() - t0, usedFallback: false, attempts };

  log(`primary model failed: ${r.error}. Retrying in 2 s…`);
  await new Promise(res => setTimeout(res, 2000));
  const cont = 'Continue the task from where you stopped.';
  r = { ...(await forge.runTurn(cont, h, { sessionId: r.sessionId })), toolCalls: [...r.toolCalls] };
  attempts.push(`${config.model} retry: ${r.status}`);
  if (r.status !== 'error' || !config.fallbackModel) return { ...r, ms: Date.now() - t0, usedFallback: false, attempts };

  // TrueForge will not change the agent of a session it has named, so the fallback gets a new session with the
  // same task. Filing is safe to repeat: file_claim refuses a claim the register already holds.
  log(`starting a new session on fallback model ${config.fallbackModel}`);
  const f = await forge.runTurn(input, h, { spec: agentDefinition(config.fallbackModel).manifest });
  attempts.push(`${config.fallbackModel}: ${f.status}`);
  return { ...f, toolCalls: [...r.toolCalls, ...f.toolCalls], ms: Date.now() - t0, usedFallback: true, attempts };
}
