// Copey's agent on the hosted site: a real tool-calling loop on a model served by the TrueFoundry AI Gateway
// (TrueForge's gateway: DeepSeek first, Sonnet as fallback). The rule engine already ran in the browser and decided
// every rupee; the model reads those findings through tools, decides which claims to put up for approval, and says
// why. It cannot change an amount: propose_filing takes a bank, and the amount is looked up from the engine's rows.
// Env: TFY_API_KEY, TFY_BASE_URL, TFY_MODELS (comma list, first is primary).

let minute = { at: 0, n: 0 };
const TOOLS = [
  { type: 'function', function: { name: 'read_findings', description: "Read the rule engine's findings for this person: claims owed to them by bank, payments owed to someone else, rows flagged as unclear.", parameters: { type: 'object', properties: {}, additionalProperties: false } } },
  { type: 'function', function: { name: 'propose_filing', description: 'Put one claim on one bank up for the person to Allow or Deny. One call per bank. The amount comes from the engine, not from you.', parameters: { type: 'object', properties: { bank: { type: 'string' }, reason: { type: 'string', description: 'One sentence the person will read: what the bank did late and which RBI rule pays for it.' } }, required: ['bank', 'reason'], additionalProperties: false } } },
  { type: 'function', function: { name: 'finish', description: 'End the run with a two-sentence summary for the person.', parameters: { type: 'object', properties: { summary: { type: 'string' } }, required: ['summary'], additionalProperties: false } } },
];
const SYSTEM = `You are Copey, the agent in Copeybara. Indian RBI rules make banks pay customers by the day when they are late. A deterministic rule engine has already worked out every amount. Your job: call read_findings, then call propose_filing once for every bank that owes this person money (never for money owed to someone else, never for flagged rows), then call finish. Never state an amount the engine did not give. compensation_due_inr is the compensation the bank owes, not the payment's amount: never call it the payment. Be brief and plain.`;

export default async function handler(req, res) {
  res.setHeader('cache-control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  if (!process.env.TFY_API_KEY || !process.env.TFY_BASE_URL) return res.status(503).json({ error: 'The agent is not configured' });
  const now = Date.now();
  if (now - minute.at > 60_000) minute = { at: now, n: 0 };
  if (++minute.n > 20) return res.status(429).json({ error: 'Busy. Try again in a minute.' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body ?? {};
  const claims = (Array.isArray(b.claims) ? b.claims : []).slice(0, 60).map((c) => ({ bank: String(c.bank).slice(0, 60), ref: String(c.ref).slice(0, 40), rule: String(c.rule).slice(0, 80), clause: String(c.clause).slice(0, 40), days_late: Number(c.days_late) || 0, compensation_due_inr: Number(c.due_inr) || 0 }));
  if (!claims.length) return res.status(400).json({ error: 'No claims to look at.' });
  const banks = [...new Set(claims.map((c) => c.bank))];
  const findings = { as_of: String(b.as_of ?? '').slice(0, 10), owed_to_you: banks.map((bank) => ({ bank, compensation_total_inr: claims.filter((c) => c.bank === bank).reduce((a, c) => a + c.compensation_due_inr, 0), claims: claims.filter((c) => c.bank === bank) })), owed_to_someone_else: Number(b.not_ours) || 0, flagged: Number(b.flags) || 0 };

  const models = (process.env.TFY_MODELS || 'tfy-managed/deepseek-v4.1-flash').split(',').map((s) => s.trim()).filter(Boolean);
  const t0 = Date.now();
  for (const model of models) {
    try {
      const out = await run(model, findings, banks);
      return res.status(200).json({ ...out, model, gateway: 'TrueFoundry AI Gateway (TrueForge)', ms: Date.now() - t0 });
    } catch (e) { /* next model */ }
  }
  return res.status(502).json({ error: 'The model did not answer.' });
}

async function run(model, findings, banks) {
  const messages = [{ role: 'system', content: SYSTEM }, { role: 'user', content: 'Check my findings and put up the claims I should file.' }];
  const steps = [], proposals = [];
  let summary = '', usage = { prompt_tokens: 0, completion_tokens: 0 };
  for (let turn = 0; turn < 8; turn++) {
    const ctl = new AbortController(); const timer = setTimeout(() => ctl.abort(), 12_000);
    const r = await fetch(`${process.env.TFY_BASE_URL}/chat/completions`, {
      method: 'POST', signal: ctl.signal,
      headers: { authorization: `Bearer ${process.env.TFY_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({ model, messages, tools: TOOLS, tool_choice: 'auto', max_tokens: 500, temperature: 0 }),
    }).finally(() => clearTimeout(timer));
    if (!r.ok) throw new Error(`gateway ${r.status}`);
    const j = await r.json();
    usage.prompt_tokens += j.usage?.prompt_tokens ?? 0; usage.completion_tokens += j.usage?.completion_tokens ?? 0;
    const m = j.choices?.[0]?.message;
    if (!m) throw new Error('no message');
    messages.push({ role: 'assistant', content: m.content ?? '', tool_calls: m.tool_calls });
    if (!m.tool_calls?.length) { summary = summary || m.content || ''; break; }
    let done = false;
    for (const call of m.tool_calls) {
      let args = {}; try { args = JSON.parse(call.function.arguments || '{}'); } catch { /* empty */ }
      let result;
      if (call.function.name === 'read_findings') result = findings;
      else if (call.function.name === 'propose_filing') {
        const bank = banks.find((x) => x.toUpperCase() === String(args.bank ?? '').trim().toUpperCase());
        if (!bank) result = { ok: false, error: 'No claim on that bank in the findings.' };
        else if (proposals.some((p) => p.bank === bank)) result = { ok: false, error: 'Already proposed.' };
        else { const total = findings.owed_to_you.find((x) => x.bank === bank).compensation_total_inr; proposals.push({ bank, reason: String(args.reason ?? '').slice(0, 300) }); result = { ok: true, bank, amount_inr: total, status: 'waiting for the person to Allow' }; }
      } else if (call.function.name === 'finish') { summary = String(args.summary ?? '').slice(0, 600); result = { ok: true }; done = true; }
      else result = { ok: false, error: 'Unknown tool' };
      steps.push({ tool: call.function.name, args, result: call.function.name === 'read_findings' ? { banks: banks.length, owed_to_someone_else: findings.owed_to_someone_else, flagged: findings.flagged } : result });
      messages.push({ role: 'tool', tool_call_id: call.id, content: JSON.stringify(result) });
    }
    if (done) break;
  }
  if (!proposals.length) throw new Error('no proposals');
  return { steps, proposals, summary, usage };
}
