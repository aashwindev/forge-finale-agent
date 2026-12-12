import { config } from './config.ts';
import { ForgeClient, agentDefinition, type TurnHandlers, type TurnResult } from './forge.ts';

// One agent run with resilience: retry the primary model once, then switch the
// same TrueForge session to the fallback model and continue, so history survives.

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

  log(`switching session ${r.sessionId} to fallback model ${config.fallbackModel}`);
  await forge.updateSessionAgent(r.sessionId, agentDefinition(config.fallbackModel).manifest);
  const f = await forge.runTurn(cont, h, { sessionId: r.sessionId });
  attempts.push(`${config.fallbackModel}: ${f.status}`);
  return { ...f, toolCalls: [...r.toolCalls, ...f.toolCalls], ms: Date.now() - t0, usedFallback: true, attempts };
}
