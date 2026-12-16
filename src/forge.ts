import { readFileSync } from 'node:fs';
import { TrueForge, isEventDelta, mergeEventDelta } from '@truefoundry/trueforge-sdk';
import { AGENT_NAME, GATEWAY_PROVIDER, MCP_SERVER_NAME, config, slug } from './config.ts';

// Thin client over TrueForge. TrueForge owns the agent loop and every model call;
// this file registers the provider, MCP server and agent, runs turns, and answers pauses.

export interface PendingCall { threadId: string; toolCallId: string; name: string; args: any }
export type Approval = { allow: true } | { allow: false; reason: string };

export interface TurnHandlers {
  /** threadId is 'main' for the root agent; anything else is a subagent thread. */
  onText?(delta: string, threadId: string): void;
  onEvent?(e: any): void;
  onSession?(sessionId: string): void;
  /** A tool in require_approval_for_tools is waiting for a human. */
  onApproval(call: PendingCall): Promise<Approval>;
  /** The agent used ask_user_question. Return the answer text. */
  onQuestion(call: PendingCall): Promise<string>;
}

export interface Metrics { total_tokens?: number; total_input_tokens?: number; total_output_tokens?: number; total_cost_in_usd?: number; cache_read_tokens?: number; cache_write_tokens?: number }

export interface TurnResult {
  sessionId: string;
  status: 'done' | 'cancelled' | 'error';
  output?: string;
  error?: string;
  metrics?: Metrics;
  /** Every tool call the agent made, in order, with what the human decided for gated ones. */
  toolCalls: { name: string; args: any; approval?: 'allow' | 'deny' }[];
}

export class ForgeClient {
  readonly client: TrueForge;

  constructor(readonly baseUrl = config.trueforgeUrl) {
    this.client = new TrueForge({ baseUrl, timeoutInSeconds: 900 });
  }

  async api(method: string, path: string, body?: unknown) {
    const res = await fetch(`${this.baseUrl}/api/v1${path}`, {
      method,
      headers: body ? { 'content-type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`TrueForge ${method} ${path} -> ${res.status}: ${text.slice(0, 500)}`);
    return text ? JSON.parse(text) : undefined;
  }

  async ping(): Promise<boolean> {
    try { await this.api('GET', '/models'); return true; } catch { return false; }
  }

  async listModels(): Promise<string[]> {
    const r = await this.api('GET', '/models');
    return (r?.data ?? []).map((m: any) => m.name ?? m.fqn ?? m.id);
  }

  /** Register the TrueFoundry LLM gateway (OpenAI-compatible) as a custom provider. The key is stored only in TrueForge. */
  async registerGateway(): Promise<void> {
    const { baseUrl, apiKey, models } = config.gateway;
    if (!baseUrl || !apiKey || !models.length) return;
    await this.api('PUT', '/settings/model-providers', {
      manifest: {
        type: 'custom',
        name: GATEWAY_PROVIDER,
        base_url: baseUrl,
        auth: { api_key: apiKey },
        models: models.map(id => ({ name: slug(id), model_id: id, properties: {} })),
      },
    });
  }

  async registerMcp(url: string, token: string): Promise<void> {
    await this.api('PUT', '/settings/mcp-servers', {
      manifest: {
        type: 'remote',
        name: MCP_SERVER_NAME,
        url,
        description: 'Finance tools: read input files with row-level source references, compute totals in code, submit a checked report, and approval-gated mock actions.',
        auth: { type: 'header', headers: { Authorization: `Bearer ${token}` } },
      },
    }).catch((e: Error) => {
      if (/Outbound URL blocked/i.test(e.message)) {
        throw new Error(`TrueForge blocks loopback MCP servers by default. Start it with OUTBOUND_URL_ALLOWED_HOSTS='["127.0.0.1"]' (npm start does this).`);
      }
      throw e;
    });
  }

  async listMcpTools(): Promise<string[]> {
    const r = await this.api('GET', `/mcp-servers/${MCP_SERVER_NAME}/tools`);
    return (r?.data ?? r?.tools ?? []).map((t: any) => t.name);
  }

  /** Save the agent under its name so it shows in the TrueForge UI (Agents), ready to chat with. */
  async upsertAgent(model = config.model): Promise<void> {
    const def = agentDefinition(model);
    const list = await this.api('GET', `/agents?agent_name=${encodeURIComponent(AGENT_NAME)}`);
    const existing = (list?.data ?? []).find((a: any) => a.name === AGENT_NAME);
    if (existing) await this.api('PUT', `/agents/${existing.id}`, { description: def.description, manifest: def.manifest });
    else await this.api('POST', '/agents', def);
  }

  /** Save the read-only watch agent and its monthly schedule. The watch has no action tool, so a scheduled run can never file. */
  async upsertWatch(model = config.fallbackModel || config.model): Promise<{ agent: string; schedule: string; cron: string }> {
    const def = watchDefinition(model);
    const list = await this.api('GET', `/agents?agent_name=${encodeURIComponent(def.name)}`);
    const existing = (list?.data ?? []).find((a: any) => a.name === def.name);
    if (existing) await this.api('PUT', `/agents/${existing.id}`, { description: def.description, manifest: def.manifest });
    else await this.api('POST', '/agents', def);
    const sch = JSON.parse(readFileSync(config.scheduleFile, 'utf8'));
    const all = await this.api('GET', '/schedules');
    const found = (all?.data ?? []).find((x: any) => x.name === sch.name);
    if (found) await this.api('PUT', `/schedules/${found.id}`, { name: sch.name, manifest: sch.manifest });
    else await this.api('POST', '/schedules', sch);
    return { agent: def.name, schedule: sch.name, cron: `${sch.manifest.cron} ${sch.manifest.timezone}` };
  }

  /** Start the monthly watch now, outside its cron. Returns the run TrueForge created. */
  async runWatchNow(): Promise<any> {
    const sch = JSON.parse(readFileSync(config.scheduleFile, 'utf8'));
    const found = ((await this.api('GET', '/schedules'))?.data ?? []).find((x: any) => x.name === sch.name);
    if (!found) throw new Error(`Schedule ${sch.name} is not saved: run npm start with a model configured.`);
    return this.api('POST', `/schedules/${found.id}/runs`, {});
  }

  /** Run one turn on a new session of the saved agent (or an inline spec), or on an existing session, answering every pause. */
  async runTurn(input: string, h: TurnHandlers, opts: { spec?: any; signal?: AbortSignal; sessionId?: string } = {}): Promise<TurnResult> {
    const signal = opts.signal;
    const agent = opts.spec ? { spec: opts.spec } : { name: AGENT_NAME };
    const sessionId = opts.sessionId ?? (await this.client.sessions.create({ agent } as any, { abortSignal: signal })).data.id;
    h.onSession?.(sessionId);
    const events = new Map<string, any>();
    const decisions = new Map<string, 'allow' | 'deny'>();
    // Tool calls stream in as deltas, so read them from the merged events at the end.
    const collect = (): TurnResult['toolCalls'] => [...events.values()]
      .filter(e => e.type === 'model.message')
      .flatMap(e => (e.toolCalls ?? []).map((c: any) => {
        let name = c?.toolInfo?.name ?? c?.function?.name;
        let args = safeJson(c?.function?.arguments);
        if (name === 'call_tool' && args?.tool_name) { name = args.tool_name; args = args.input ?? {}; }
        return { name, args, approval: decisions.get(c.id) };
      }));
    let turnId: string | undefined;
    let lastEventId: string | undefined;
    let stream: AsyncIterable<any> = await this.client.sessions.createTurnStream(sessionId, { input: [{ type: 'user.message', content: input }] }, { abortSignal: signal });

    const lookup = (r: any, threadId: string): PendingCall & { system: boolean } => {
      const call = (events.get(r.sourceEventId)?.toolCalls ?? []).find((c: any) => c.id === r.id);
      let args: any = {};
      try { args = JSON.parse(call?.function?.arguments || '{}'); } catch { /* leave empty */ }
      let name: string = call?.toolInfo?.name ?? call?.function?.name ?? '?';
      // Deferred tools arrive wrapped: call_tool({ tool_name, input }).
      if (name === 'call_tool' && args?.tool_name) { name = args.tool_name; args = args.input ?? {}; }
      const system = /system$/.test(call?.toolInfo?.type ?? '');
      return { threadId, toolCallId: r.id, name, args, system };
    };

    while (true) {
      const approvals: (PendingCall & { system: boolean })[] = [];
      const questions: (PendingCall & { system: boolean })[] = [];
      let paused = false;
      for await (const e of stream) {
        if (signal?.aborted) return { sessionId, status: 'cancelled', toolCalls: collect() };
        lastEventId = e.id ?? lastEventId;
        if (isEventDelta(e)) {
          const base = events.get(e.id);
          if (base) mergeEventDelta(base, e);
          if (e.type === 'model.message.delta' && (e as any).content) h.onText?.((e as any).content, (e as any).threadId ?? 'main');
        } else {
          events.set(e.id, e);
        }
        h.onEvent?.(e);
        if (e.type === 'turn.created') turnId = (e as any).turnId;
        if (e.type === 'tool.approval_required') for (const r of (e as any).toolCalls ?? []) approvals.push(lookup(r, (e as any).threadId));
        if (e.type === 'tool.response_required') for (const r of (e as any).toolCalls ?? []) questions.push(lookup(r, (e as any).threadId));
        if (e.type === 'turn.update' && (e as any).state?.status === 'paused') { paused = true; break; }
        if (e.type === 'turn.done') {
          const st = (e as any).state ?? {};
          return {
            sessionId, status: st.status, toolCalls: collect(), metrics: normalizeMetrics(st.metrics),
            output: typeof st.output?.content === 'string' ? st.output.content : undefined,
            error: st.status === 'error' ? String(st.message ?? st.error?.message ?? JSON.stringify(st)).slice(0, 500) : undefined,
          };
        }
      }
      if (signal?.aborted) return { sessionId, status: 'cancelled', toolCalls: collect() };
      if (!paused || !turnId) return { sessionId, status: 'error', error: 'The turn stream ended without a result.', toolCalls: collect() };

      const replies: any[] = [];
      for (const c of approvals) {
        const d = await h.onApproval(c);
        decisions.set(c.toolCallId, d.allow ? 'allow' : 'deny');
        replies.push({ type: 'user.tool_approval', threadId: c.threadId, toolCallId: c.toolCallId, approval: d.allow ? { status: 'allow' } : { status: 'deny', reason: d.reason } });
      }
      for (const q of questions) {
        replies.push({ type: 'user.tool_response', threadId: q.threadId, toolCallId: q.toolCallId, content: await h.onQuestion(q) });
      }
      if (signal?.aborted) return { sessionId, status: 'cancelled', toolCalls: collect() };
      // Subscribe first, then send the answers, so no event is missed in between.
      stream = await this.client.sessions.subscribeToTurn(sessionId, turnId, { afterEventId: lastEventId }, { abortSignal: signal });
      await this.client.sessions.createTurnEvents(sessionId, turnId, { events: replies }, { abortSignal: signal });
    }
  }

  /** Swap the agent spec (e.g. to the fallback model) of an existing session. History is kept. */
  async updateSessionAgent(sessionId: string, spec: any): Promise<void> {
    await this.api('PATCH', `/sessions/${sessionId}`, { agent: { spec } });
  }

  async cancel(sessionId: string): Promise<void> {
    try { await this.client.sessions.cancel(sessionId); } catch { /* already finished */ }
  }
}

export function agentDefinition(model = config.model): { name: string; description: string; manifest: any } {
  if (!model) throw new Error('No model set. Fill TFY_MODELS (or AGENT_MODEL) in .env; `npm run doctor` lists the names TrueForge knows.');
  const def = JSON.parse(readFileSync(config.agentFile, 'utf8').replaceAll('{{MODEL}}', model));
  // The instructions live in Markdown so a prompt change reads as a normal diff.
  def.manifest.instructions = readFileSync(config.instructionsFile, 'utf8').trim();
  return def;
}

export function watchDefinition(model = config.fallbackModel || config.model): { name: string; description: string; manifest: any } {
  if (!model) throw new Error('No model set for the watch agent.');
  const def = JSON.parse(readFileSync(config.watchAgentFile, 'utf8').replaceAll('{{MODEL}}', model));
  def.manifest.instructions = readFileSync(config.watchInstructionsFile, 'utf8').trim();
  return def;
}

/** The SDK returns camelCase; the HTTP API snake_case. Accept both. */
function normalizeMetrics(m: any): Metrics | undefined {
  if (!m) return undefined;
  const pick = (snake: string, camel: string) => m[snake] ?? m[camel];
  return {
    total_tokens: pick('total_tokens', 'totalTokens'),
    total_input_tokens: pick('total_input_tokens', 'totalInputTokens'),
    total_output_tokens: pick('total_output_tokens', 'totalOutputTokens'),
    total_cost_in_usd: pick('total_cost_in_usd', 'totalCostInUsd'),
    cache_read_tokens: pick('total_cache_read_tokens', 'totalCacheReadTokens'),
    cache_write_tokens: pick('total_cache_write_tokens', 'totalCacheWriteTokens'),
  };
}

function safeJson(s: string | undefined): any {
  try { return JSON.parse(s || '{}'); } catch { return s; }
}
