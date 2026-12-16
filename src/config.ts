import { existsSync } from 'node:fs';
import { resolve } from 'node:path';

export const ROOT = resolve(import.meta.dirname, '..');

const envFile = resolve(ROOT, '.env');
if (existsSync(envFile)) process.loadEnvFile(envFile);

const env = (key: string, fallback = ''): string => (process.env[key] ?? '').trim() || fallback;

/** TrueForge resource names: lowercase letters, digits and dashes. */
export function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 64);
}

export const GATEWAY_PROVIDER = 'tfy-gateway';
export const MCP_SERVER_NAME = 'finance-tools';
export const AGENT_NAME = 'finance-agent';

const port = Number(env('TRUEFORGE_PORT', '8790'));
const gatewayModels = env('TFY_MODELS').split(',').map(s => s.trim()).filter(Boolean);
/** TrueForge names a custom provider's model `<provider>/<model name>`. */
const gatewayFqn = (id: string) => `${GATEWAY_PROVIDER}/${slug(id)}`;

export const config = {
  trueforgePort: port,
  trueforgeUrl: env('TRUEFORGE_BASE_URL', `http://localhost:${port}`),
  mcpPort: Number(env('MCP_PORT', '8766')),
  webPort: Number(env('WEB_PORT', '8800')),
  gateway: {
    baseUrl: env('TFY_BASE_URL'),
    apiKey: env('TFY_API_KEY'),
    models: gatewayModels,
  },
  model: env('AGENT_MODEL') || (gatewayModels[0] ? gatewayFqn(gatewayModels[0]) : ''),
  fallbackModel: env('AGENT_FALLBACK_MODEL') || (gatewayModels[1] ? gatewayFqn(gatewayModels[1]) : ''),
  sqlitePath: env('TRUEFORGE_SQLITE_PATH', resolve(ROOT, '.trueforge/db.sqlite')),
  inputsDir: resolve(ROOT, 'inputs'),
  samplesDir: resolve(ROOT, 'data/samples'),
  evalInputsDir: resolve(ROOT, 'evals/inputs'),
  outboxDir: resolve(ROOT, 'outbox'),
  reportsDir: resolve(ROOT, 'out'),
  agentFile: resolve(ROOT, 'agent/finance-agent.json'),
  watchAgentFile: resolve(ROOT, 'agent/watch-agent.json'),
  watchInstructionsFile: resolve(ROOT, 'agent/watch-instructions.md'),
  scheduleFile: resolve(ROOT, 'agent/schedule.json'),
  instructionsFile: resolve(ROOT, 'agent/instructions.md'),
};
