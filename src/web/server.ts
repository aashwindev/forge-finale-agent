import { createServer, type IncomingMessage, type Server, type ServerResponse } from 'node:http';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { networkInterfaces } from 'node:os';
import { ROOT, config } from '../config.ts';
import { listInputs, tableFrom, decodeText, MAX_ROWS } from '../data.ts';
import { RULE_CARD, StopError, scan } from '../copeybara/engine.ts';
import { readRegister } from '../copeybara/register.ts';
import { buildDesk } from '../../scripts/desk.ts';
import { forgeStatus, getRun, startRun, type Mode } from './runs.ts';
import { banksView, curve, evidence, followUpView, insight, letterPreview, probe } from './insight.ts';
import { caseCsv, checkCase, type CaseInput } from '../consumer/check.ts';

// `npm run web`: the landing page and the reviewer app, on loopback only.
//
//   /            what Copeybara is
//   /app         pick or upload a register, run the audit, answer each approval, read the report
//   /desk/       every filing, letter, ledger entry and report so far
//
// No dependency beyond Node. The server never calls a model: an agent run goes through TrueForge
// (src/forge.ts), exactly as `npm run agent` does.

const WEB = join(ROOT, 'web');
const MAX_BODY = 1_500_000;

const send = (res: ServerResponse, status: number, body: string | Buffer, type = 'application/json; charset=utf-8') => {
  res.writeHead(status, {
    'content-type': type, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer',
    'content-security-policy': "default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; frame-ancestors 'none'",
  });
  res.end(body);
};
const json = (res: ServerResponse, status: number, value: unknown) => send(res, status, JSON.stringify(value));
const page = (res: ServerResponse, name: string) => send(res, 200, readFileSync(join(WEB, name)), name.endsWith('.js') ? 'text/javascript; charset=utf-8' : name.endsWith('.css') ? 'text/css; charset=utf-8' : 'text/html; charset=utf-8');

async function body(req: IncomingMessage): Promise<any> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const c of req) { size += c.length; if (size > MAX_BODY) throw new Error('The request is too large.'); chunks.push(c as Buffer); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

/**
 * A request that changes something must come from this app's own pages: JSON, and same origin when the
 * browser says where it came from. Another site open in the same browser cannot file a claim through us.
 */
function ownRequest(req: IncomingMessage): boolean {
  if (!/^application\/json/.test(req.headers['content-type'] ?? '')) return false;
  const origin = req.headers.origin;
  return !origin || origin === `http://${req.headers.host}`;
}

/**
 * One payment through the rule engine: the same code path as a full audit, on a register of one row.
 * Nothing is read from disk and nothing is written; a value the engine would flag comes back as that flag.
 */
export function checkOne(b: any): object {
  const cellOf = (v: unknown) => `"${String(v ?? '').replace(/[\r\n"]/g, ' ').slice(0, 60)}"`;
  const row = [ 'CHECK-1', b.date, b.bank || 'BANK', b.direction, b.channel, b.amount || '1', 'FAILED', b.settled_date, b.compensation_paid ].map(cellOf).join(',');
  try {
    const s = scan(tableFrom('one payment', `ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid\n${row}\n`), b.as_of || null);
    const paise = (p: number) => p / 100;
    if (s.ours[0]) {
      const o = s.ours[0];
      return { outcome: 'OURS', as_of: s.as_of, annex: o.annex, basis: o.basis, deadline: o.deadline, deadline_days: o.deadline_days, settled: o.settled_date ?? null, days_late: o.days_late, earned: paise(o.earned), received: paise(o.received), due: paise(o.due), status: o.status };
    }
    if (s.not_ours[0]) return { outcome: 'NOT_OURS', as_of: s.as_of, owed_to: s.not_ours[0].owed_to, annex: s.not_ours[0].annex, basis: s.not_ours[0].basis };
    const flag = s.flags.find(f => f.left_out);
    return { outcome: 'FLAG', as_of: s.as_of, code: flag?.code ?? 'UNDECIDED', reason: flag?.reason ?? 'The row could not be decided.' };
  } catch (e) {
    if (e instanceof StopError) return { outcome: 'STOP', reason: e.message };
    throw e;
  }
}

export function createApp(): Server {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');
    const path = url.pathname;
    try {
      if (req.method === 'GET') {
        if (path === '/') return page(res, 'landing.html');
        if (path === '/app') return page(res, 'app.html');
        if (path === '/rules') return page(res, 'rules.html');
        if (path === '/check' || path === '/check/') return page(res, 'check.html');
        if (path === '/me' || path === '/me/') return page(res, 'me.html');
        if (path === '/banks') return page(res, 'banks.html');
        if (path === '/followup') return page(res, 'followup.html');
        if (path === '/api/rules') return json(res, 200, { circular: RULE_CARD.circular, per_day_inr: RULE_CARD.compensation_per_day_inr, outside_card: RULE_CARD.outside_card, channels: RULE_CARD.channels });
        if (/^\/assets\/[a-z]+\.(css|js)$/.test(path)) return page(res, path.slice(1));
        if (path === '/assets/copey-song.mp3') return send(res, 200, readFileSync(join(WEB, 'assets/copey-song.mp3')), 'audio/mpeg');
        const brand = /^\/assets\/brand\/([a-z-]+\.(webp|png|svg))$/.exec(path);
        if (brand) return send(res, 200, readFileSync(join(WEB, 'assets/brand', brand[1])), { webp: 'image/webp', png: 'image/png', svg: 'image/svg+xml' }[brand[2]]);
        if (path === '/api/status') return json(res, 200, { ...(await forgeStatus()), max_rows: MAX_ROWS });
        if (path === '/api/inputs') return json(res, 200, { files: listInputs().filter(f => /\.csv$/i.test(f.file)) });
        // Read-only views of the rule engine's findings. A file outside inputs/ is refused by the loader.
        if (path === '/api/insight') return json(res, 200, insight(url.searchParams.get('file') ?? '', url.searchParams.get('as_of') || null));
        if (path === '/api/curve') return json(res, 200, curve(url.searchParams.get('file') ?? '', url.searchParams.get('as_of') || null));
        if (path === '/api/banks') return json(res, 200, banksView());
        if (path === '/api/followup') return json(res, 200, followUpView(url.searchParams.get('file') ?? '', url.searchParams.get('as_of') || null));
        if (path === '/api/evidence') return json(res, 200, evidence(url.searchParams.get('file') ?? '', Number(url.searchParams.get('row'))));
        if (path === '/api/letter') return json(res, 200, letterPreview(url.searchParams.get('file') ?? '', url.searchParams.get('as_of') ?? '', url.searchParams.get('bank') ?? ''));
        if (path === '/api/register') {
          const reg = readRegister();
          return json(res, 200, { filings: Object.values(reg.filings).length, claimed: Object.values(reg.filings).reduce((a, f) => a + f.amount, 0), booked: reg.journals.reduce((a, j) => a + j.total, 0) });
        }
        if (path === '/desk' || path === '/desk/') { buildDesk(); return send(res, 200, readFileSync(join(config.reportsDir, 'desk', 'index.html')), 'text/html; charset=utf-8'); }
        const deskFile = /^\/desk\/([A-Za-z0-9._-]+\.html)$/.exec(path)?.[1];
        if (deskFile) {
          const f = join(config.reportsDir, 'desk', deskFile);
          if (!existsSync(f)) buildDesk(); // a link from the follow-up page may arrive before the desk was ever opened
          return existsSync(f) ? send(res, 200, readFileSync(f), 'text/html; charset=utf-8') : send(res, 404, 'Not found', 'text/plain');
        }
        const events = /^\/api\/runs\/([a-z0-9-]+)\/events$/.exec(path)?.[1];
        if (events) {
          const run = getRun(events);
          if (!run) return json(res, 404, { error: 'No such run.' });
          res.writeHead(200, { 'content-type': 'text/event-stream', 'cache-control': 'no-store', connection: 'keep-alive' });
          const write = (e: unknown) => res.write(`data: ${JSON.stringify(e)}\n\n`);
          run.events.forEach(write); // a page that reconnects sees the run from the start, including a waiting approval
          const stop = run.subscribe(write);
          req.on('close', stop);
          return;
        }
      }
      if (req.method === 'POST') {
        if (!ownRequest(req)) return json(res, 403, { error: 'This request did not come from the app.' });
        const b = await body(req);
        if (path === '/api/inputs') {
          const name = String(b.name ?? '');
          if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,80}\.csv$/i.test(name)) return json(res, 400, { error: 'Name the file with letters, digits, dot, dash or underscore, ending in .csv.' });
          const text = String(b.text ?? '');
          // The upload must at least be a table; whether it can be audited is the scan's call, and it will say why not.
          try { tableFrom(name, decodeText(Buffer.from(text, 'utf8'))); } catch (e) { return json(res, 400, { error: (e as Error).message }); }
          mkdirSync(config.inputsDir, { recursive: true });
          writeFileSync(join(config.inputsDir, name), text);
          return json(res, 200, { file: `inputs/${name}` });
        }
        if (path === '/api/check') return json(res, 200, checkOne(b));
        if (path === '/api/check/run') {
          // A case from the phone page becomes a one-row register in inputs/, and the agent audits it like any other.
          const c: CaseInput = { kind: b.kind, method: b.method, bank: String(b.bank ?? ''), date: String(b.date ?? ''), resolved: String(b.resolved ?? ''), amount: String(b.amount ?? ''), paid: String(b.paid ?? ''), lost: !!b.lost, today: String(b.today ?? '') };
          if (checkCase(c).outcome !== 'OWED') return json(res, 400, { error: 'Nothing is owed on this case, so there is nothing to file.' });
          mkdirSync(config.inputsDir, { recursive: true });
          const name = `phone-${c.today}-${Date.now().toString(36)}.csv`;
          writeFileSync(join(config.inputsDir, name), caseCsv(c).replace('CHECK-1', `PH-${Date.now().toString(36).toUpperCase()}`));
          const status = await forgeStatus();
          const mode: Mode = status.model ? 'agent' : 'tools';
          const run = startRun({ file: `inputs/${name}`, as_of: c.today, mode });
          return json(res, 200, { id: run.id, mode, model: status.model, file: `inputs/${name}` });
        }
        if (path === '/api/probe') return json(res, 200, probe(String(b.file ?? ''), String(b.as_of ?? ''), String(b.kind ?? '')));
        if (path === '/api/runs') {
          const mode: Mode = b.mode === 'agent' ? 'agent' : 'tools';
          if (mode === 'agent' && !(await forgeStatus()).model) return json(res, 409, { error: 'The agent is not available: TrueForge is not running or no model is configured. Run `npm start`, or use tools-only mode.' });
          const run = startRun({ file: String(b.file ?? ''), as_of: b.as_of || null, mode });
          return json(res, 200, { id: run.id });
        }
        const decide = /^\/api\/runs\/([a-z0-9-]+)\/approvals\/([a-z0-9]+)$/.exec(path);
        if (decide) {
          const run = getRun(decide[1]);
          if (!run) return json(res, 404, { error: 'No such run.' });
          if (typeof b.allow !== 'boolean') return json(res, 400, { error: 'Say allow: true or allow: false.' });
          return run.decide(decide[2], b.allow, b.reason) ? json(res, 200, { ok: true }) : json(res, 409, { error: 'That approval is not waiting: it was already answered.' });
        }
      }
      return json(res, 404, { error: 'Not found.' });
    } catch (e) {
      return json(res, 400, { error: (e as Error).message });
    }
  });
}

if (import.meta.filename === process.argv[1]) {
  const port = config.webPort;
  // Loopback only by default: this app can file claims in the mock register. WEB_HOST=0.0.0.0 opens it to the local
  // network for the phone demo (a phone hotspot, never a shared Wi-Fi); the outbox is still a mock.
  const host = process.env.WEB_HOST || '127.0.0.1';
  createApp().listen(port, host, async () => {
    if (host !== '127.0.0.1') for (const ip of lanAddresses()) console.log(`Phone page  http://${ip}:${port}/check   (open to the local network)`);
    const s = await forgeStatus();
    console.log(`Copeybara  http://localhost:${port}        landing page\n         http://localhost:${port}/app    run an audit and answer approvals\n         http://localhost:${port}/desk/  filings, letters, ledger, reports\n`);
    console.log(s.model ? `Agent mode is available: TrueForge at ${s.url}, model ${s.model}.` : `TrueForge is not reachable at ${s.url} (or no model is configured), so only tools-only mode is available: no model in the loop.\nFor the agent: fill in .env, run \`npm start\`, then reload the page.`);
  });
}

function lanAddresses(): string[] {
  return Object.values(networkInterfaces()).flat().filter(a => a && a.family === 'IPv4' && !a.internal).map(a => a!.address);
}
