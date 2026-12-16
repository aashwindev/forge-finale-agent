import { spawn, type ChildProcess } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { randomBytes } from 'node:crypto';
import { connect } from 'node:net';
import { AGENT_NAME, ROOT, config } from '../config.ts';
import { ForgeClient } from '../forge.ts';
import { startMcpServer } from '../mcp/server.ts';
import { createApp } from '../web/server.ts';

// One command for the whole stack: the finance MCP server, TrueForge (pinned version,
// local mode, repo-local SQLite), and registration of the gateway, MCP server and agent.

const forge = new ForgeClient();
let child: ChildProcess | undefined;

const token = randomBytes(24).toString('hex');
const mcp = await startMcpServer(config.mcpPort, token).catch((e: Error) => {
  console.error(`Could not start the MCP server on port ${config.mcpPort}: ${e.message}\nIs another \`npm start\` running? Change MCP_PORT in .env if the port is taken.`);
  process.exit(1);
});
console.log(`✓ MCP server  ${mcp.url}`);

if (await forge.ping()) {
  console.log(`✓ TrueForge already running at ${config.trueforgeUrl}`);
} else {
  const taken = await new Promise<boolean>(res => {
    const sock = connect(config.trueforgePort, '127.0.0.1', () => { sock.destroy(); res(true); });
    sock.on('error', () => res(false));
  });
  if (taken) {
    console.error(`Port ${config.trueforgePort} is in use by something that is not TrueForge. Free it, or set TRUEFORGE_PORT in .env to another port.`);
    process.exit(1);
  }
  mkdirSync(dirname(config.sqlitePath), { recursive: true });
  const bin = resolve(ROOT, 'node_modules/.bin/trueforge');
  console.log(`… starting TrueForge on port ${config.trueforgePort} (data: ${config.sqlitePath})`);
  child = spawn(bin, ['--port', String(config.trueforgePort)], {
    env: { ...process.env, OUTBOUND_URL_ALLOWED_HOSTS: '["127.0.0.1"]', SQLITE_PATH: config.sqlitePath, PORT: String(config.trueforgePort) },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const logs: string[] = [];
  const keep = (b: Buffer) => { logs.push(b.toString()); if (logs.length > 50) logs.shift(); };
  child.stdout!.on('data', keep);
  child.stderr!.on('data', keep);
  child.on('exit', code => { console.error(`TrueForge exited (${code}).\n${logs.join('').slice(-3000)}`); process.exit(1); });
  const deadline = Date.now() + 120_000;
  while (!(await forge.ping())) {
    if (Date.now() > deadline) { console.error(`TrueForge did not come up in 120 s.\n${logs.join('').slice(-3000)}`); process.exit(1); }
    await new Promise(r => setTimeout(r, 1000));
  }
  console.log(`✓ TrueForge   ${config.trueforgeUrl}`);
}

try {
  if (config.gateway.apiKey) {
    await forge.registerGateway();
    console.log(`✓ Gateway     ${config.gateway.baseUrl} (${config.gateway.models.join(', ')})`);
  } else {
    console.log('! No TFY_API_KEY in .env: add a model under TrueForge Settings → Models, then set AGENT_MODEL.');
  }
  await forge.registerMcp(mcp.url, token);
  console.log(`✓ MCP tools   ${(await forge.listMcpTools()).join(', ')}`);
  if (config.model) {
    await forge.upsertAgent();
    console.log(`✓ Agent       ${AGENT_NAME} on ${config.model}`);
    const w = await forge.upsertWatch();
    console.log(`✓ Watch       ${w.agent} (read-only), schedule ${w.schedule}: ${w.cron}. Run it now: npm run watch`);
  } else {
    console.log('! No model set (TFY_MODELS / AGENT_MODEL), so the agent was not saved.');
  }
} catch (e) {
  console.error(`✗ ${(e as Error).message}`);
}

// The landing page and reviewer app come up with the stack, on loopback. If the port is taken the stack still runs.
const web = createApp();
const webUp = await new Promise<boolean>(res => { web.once('error', () => res(false)); web.listen(config.webPort, process.env.WEB_HOST || '127.0.0.1', () => res(true)); });
console.log(webUp ? `✓ Web app     http://localhost:${config.webPort}  (run an audit at /app, the phone check at /check, filings at /desk/)${process.env.WEB_HOST ? `; open to the network on ${process.env.WEB_HOST}` : ''}` : `! Web app not started: port ${config.webPort} is in use. Set WEB_PORT in .env, or it is already running from \`npm run web\`.`);

console.log(`\nReady. Open http://localhost:${config.webPort}/app, or ${config.trueforgeUrl} → Agents → ${AGENT_NAME}, or run \`npm run agent -- <file>\` in another terminal. Ctrl+C stops everything.`);

const stop = async () => { child?.kill('SIGTERM'); web.close(); web.closeAllConnections(); await mcp.close(); process.exit(0); };
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
