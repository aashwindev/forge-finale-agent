import * as http from 'node:http';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { MCP_SERVER_NAME } from '../config.ts';
import { tools } from './tools.ts';

// MCP server over Streamable HTTP on loopback. TrueForge (local mode, same machine)
// calls it with a bearer token generated on each `npm start`.

export interface RunningMcp { url: string; close(): Promise<void> }

export async function startMcpServer(port: number, token: string, log: (s: string) => void = console.log): Promise<RunningMcp> {
  const server = http.createServer(async (req, res) => {
    if (req.headers.authorization !== `Bearer ${token}`) { res.writeHead(401).end('unauthorized'); return; }
    if ((req.url ?? '').split('?')[0] !== '/mcp') { res.writeHead(404).end(); return; }
    if (req.method !== 'POST') { res.writeHead(405, { Allow: 'POST' }).end(); return; }

    // Stateless: a fresh MCP server per request keeps restarts trivial.
    const mcp = new McpServer({ name: MCP_SERVER_NAME, version: '0.1.0' });
    for (const t of tools) {
      mcp.registerTool(t.name, { description: t.description, inputSchema: t.inputSchema, annotations: t.annotations }, async (args: any) => {
        log(`[tool] ${t.name} ${JSON.stringify(args).slice(0, 160)}`);
        try {
          const out = await t.handler(args);
          // Text written for the model to relay is passed as it is; structured results as JSON.
          return { content: [{ type: 'text' as const, text: typeof out === 'string' ? out : JSON.stringify(out, null, 1) }] };
        } catch (e) {
          return { content: [{ type: 'text' as const, text: `Error: ${(e as Error).message}` }], isError: true };
        }
      });
    }
    const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
    res.on('close', () => { transport.close(); mcp.close(); });
    try {
      await mcp.connect(transport);
      await transport.handleRequest(req, res);
    } catch (e) {
      log(`[mcp] request failed: ${(e as Error).message}`);
      if (!res.headersSent) res.writeHead(500).end();
    }
  });

  await new Promise<void>((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve());
  });
  return { url: `http://127.0.0.1:${port}/mcp`, close: () => new Promise(r => server.close(() => r())) };
}
