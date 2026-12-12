import { AGENT_NAME, config } from '../config.ts';
import { ForgeClient, agentDefinition } from '../forge.ts';
import { ACTION_TOOLS } from '../mcp/tools.ts';

// Health check before a demo: TrueForge up, models known, MCP tools reachable,
// agent saved with approval on every action tool, and each model answering.

const forge = new ForgeClient();
let failed = false;
const ok = (s: string) => console.log(`✓ ${s}`);
const bad = (s: string) => { failed = true; console.log(`✗ ${s}`); };

if (!(await forge.ping())) {
  bad(`TrueForge not reachable at ${config.trueforgeUrl}. Run \`npm start\` first.`);
  process.exit(1);
}
ok(`TrueForge at ${config.trueforgeUrl}`);

const models = await forge.listModels();
console.log(`  models: ${models.join(', ') || '(none)'}`);
for (const [label, m] of [['primary', config.model], ['fallback', config.fallbackModel]] as const) {
  if (!m) { if (label === 'primary') bad('No primary model set (TFY_MODELS or AGENT_MODEL)'); continue; }
  if (models.includes(m)) ok(`${label} model ${m} is configured`);
  else bad(`${label} model ${m} is not in TrueForge's model list`);
}

try {
  const tools = await forge.listMcpTools();
  ok(`MCP tools reachable: ${tools.join(', ')}`);
} catch (e) { bad(`MCP server not reachable through TrueForge: ${(e as Error).message}`); }

try {
  const list = await forge.api('GET', `/agents?agent_name=${AGENT_NAME}`);
  const agent = (list?.data ?? []).find((a: any) => a.name === AGENT_NAME);
  if (!agent) bad(`Agent ${AGENT_NAME} not saved; \`npm start\` saves it once a model is set`);
  else {
    const gated: string[] = agent.manifest?.mcp_servers?.flatMap((s: any) => s.require_approval_for_tools ?? []) ?? [];
    const missing = ACTION_TOOLS.filter(t => !gated.includes(t));
    if (missing.length) bad(`Saved agent does not require approval for: ${missing.join(', ')}`);
    else ok(`Agent ${AGENT_NAME} saved; approval required for ${ACTION_TOOLS.join(', ')}`);
  }
} catch (e) { bad((e as Error).message); }

for (const m of [config.model, config.fallbackModel].filter(Boolean)) {
  const t0 = Date.now();
  try {
    const spec = { model: { type: 'fixed', name: m }, instructions: 'Reply with the single word OK.', config: { dynamic_sub_agents: { enabled: false }, generative_ui: { enabled: false }, ask_user_questions: { enabled: false } } };
    const r = await forge.runTurn('Say OK', { onApproval: async () => ({ allow: false, reason: 'doctor' }), onQuestion: async () => 'OK' }, { spec });
    if (r.status === 'done') ok(`${m} answered in ${Date.now() - t0} ms ($${(r.metrics?.total_cost_in_usd ?? 0).toFixed(4)})`);
    else bad(`${m}: ${r.status} ${r.error ?? ''}`);
  } catch (e) { bad(`${m}: ${(e as Error).message}`); }
}

try { agentDefinition(); } catch (e) { bad((e as Error).message); }
process.exit(failed ? 1 : 0);
