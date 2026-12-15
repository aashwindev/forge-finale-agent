// The reviewer screen. It shows what the server sends and posts the reviewer's answers; it computes nothing.
// Text from the server is set with textContent. The one exception is the final report, which the server
// builds as HTML from the checked report with every value escaped (src/harjana/html.ts).
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const api = async (path, body) => {
  const r = await fetch(path, body ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) } : undefined);
  const j = await r.json().catch(() => ({ error: 'The server sent something that is not JSON.' }));
  if (!r.ok) throw new Error(j.error || `Request failed (${r.status})`);
  return j;
};
const rupees = paise => 'Rs ' + (paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
let agentAvailable = false;
let running = false;

function setMode(mode) {
  for (const m of ['agent', 'tools']) {
    $('m-' + m).classList.toggle('sel', m === mode);
    $('m-' + m).querySelector('input').checked = m === mode;
  }
}
const mode = () => (document.querySelector('input[name=mode]:checked') || {}).value || 'tools';

async function loadStatus() {
  const s = await api('/api/status');
  agentAvailable = !!s.model;
  const pill = $('status');
  pill.className = 'pill ' + (agentAvailable ? 'on' : 'off');
  pill.lastElementChild.textContent = agentAvailable ? 'Agent ready · ' + s.model : 'Tools-only · TrueForge not running';
  $('m-agent').classList.toggle('dis', !agentAvailable);
  $('m-agent').querySelector('input').disabled = !agentAvailable;
  $('m-agent-sub').textContent = agentAvailable ? 'the saved TrueForge agent, on ' + s.model : 'not available: fill in .env and run npm start';
  if (!document.querySelector('input[name=mode]:checked') || (!agentAvailable && mode() === 'agent')) setMode(agentAvailable ? 'agent' : 'tools');
}
async function loadInputs(select) {
  const { files } = await api('/api/inputs');
  const box = $('file');
  box.replaceChildren(...files.map(f => { const o = el('option', '', f.file); o.value = f.file; return o; }));
  if (select) box.value = select;
  else if (files.some(f => f.file === 'data/samples/normal.csv')) box.value = 'data/samples/normal.csv';
}
async function loadRegister() {
  const r = await api('/api/register');
  $('reg').textContent = r.filings ? `Filing register: ${r.filings} filing(s), ${rupees(r.claimed)} claimed, ${rupees(r.booked)} booked. A bank already filed in full is not sent to you again; "npm run reset" empties the register.` : 'Filing register: empty.';
}
const showError = msg => { $('formerr').replaceChildren(msg ? el('div', 'err', msg) : ''); };

$('upload').addEventListener('change', async e => {
  const f = e.target.files[0];
  if (!f) return;
  showError('');
  try {
    if (f.size > 1000000) throw new Error('That file is over 1 MB. The limit is 2,000 rows.');
    const { file } = await api('/api/inputs', { name: f.name.replace(/[^A-Za-z0-9._-]+/g, '_'), text: await f.text() });
    await loadInputs(file);
  } catch (err) { showError(err.message); }
  e.target.value = '';
});
for (const m of ['agent', 'tools']) $('m-' + m).addEventListener('click', () => { if (m === 'tools' || agentAvailable) setMode(m); });

const LABEL = {
  scan_failed_payments: 'Scan the register with the rule engine', file_claim: 'File a claim', post_ledger_entry: 'Book the receivable',
  submit_report: 'Build and check the report', list_inputs: 'List the input files',
};

function approvalCard(runId, e) {
  const card = el('div', 'ask');
  const claim = e.name === 'file_claim';
  card.append(el('h3', '', claim ? `Approval needed: file a claim with ${e.args.bank}` : 'Approval needed: book the receivable in the ledger'));
  card.append(el('p', '', claim ? 'Nothing is sent until you answer. If you allow it, a grievance letter and an escalation pack are written and the filing is recorded (mock desk).' : 'Nothing is booked until you answer. Only banks whose claim was filed are in this entry (mock ledger).'));
  const dl = el('dl');
  const row = (k, v, cls) => { dl.append(el('dt', '', k)); dl.append(el('dd', cls || '', v)); };
  if (claim) {
    row('Amount due', 'Rs ' + Number(e.args.amount).toLocaleString('en-IN'), 'amount');
    if (e.args.already_filed) row('Already claimed', 'Rs ' + Number(e.args.already_filed).toLocaleString('en-IN') + ' on an earlier run; only the difference is filed now');
    row('Transactions', e.args.claim_ids ? e.args.claim_ids.join(', ') : e.args.claim_count + ' claims');
    row('As of', e.args.as_of);
  } else {
    row('Total', 'Rs ' + Number(e.args.total).toLocaleString('en-IN'), 'amount');
    row('Entries', (e.args.entries || []).map(x => `${x.bank} Rs ${Number(x.amount).toLocaleString('en-IN')}`).join(' · '));
  }
  row('Register', e.args.file);
  row('File hash', String(e.args.file_sha256 || '').slice(0, 16) + '…  (the call is refused if the file changes)');
  card.append(dl);
  const acts = el('div', 'acts');
  const allow = el('button', 'btn ok', 'Allow');
  const reason = el('input'); reason.type = 'text'; reason.placeholder = 'Reason, if you deny'; reason.maxLength = 300; reason.setAttribute('aria-label', 'Reason for denying');
  const deny = el('button', 'btn deny', 'Deny');
  const answer = async ok => {
    allow.disabled = deny.disabled = true;
    try { await api(`/api/runs/${runId}/approvals/${e.id}`, { allow: ok, reason: reason.value }); }
    catch (err) { allow.disabled = deny.disabled = false; card.append(el('div', 'err', err.message)); }
  };
  allow.addEventListener('click', () => answer(true));
  deny.addEventListener('click', () => answer(false));
  acts.append(allow, reason, deny);
  card.append(acts);
  card.dataset.approval = e.id;
  return card;
}

function render(runId, e, timeline) {
  const working = () => { const w = el('div', 'step'); w.id = 'working'; const h = el('div', 'h'); h.append(el('span', 'spin'), el('small', '', 'working…')); w.append(h); return w; };
  $('working')?.remove();
  if (e.type === 'started') {
    const b = el('div', 'banner ' + e.mode);
    b.textContent = e.mode === 'agent'
      ? `The agent is running on ${e.model} through TrueForge. Instruction: "${e.instruction}"`
      : 'Tools-only mode: no model is in this loop. The same tool code is called in the order the agent\'s instructions give. It shows what the tools do, not how the agent behaves.';
    $('banner').replaceChildren(b);
    timeline.replaceChildren();
  } else if (e.type === 'session') {
    const s = el('div', 'step'); const h = el('div', 'h'); h.append(el('small', '', `TrueForge session ${e.id} · watch it at ${e.url} → Agents → finance-agent → Sessions`)); s.append(h); timeline.append(s);
  } else if (e.type === 'tool') {
    const s = el('div', 'step'); const h = el('div', 'h'); const c = el('code', '', e.name); h.append(c, el('small', '', LABEL[e.name] || '')); s.append(h); s.dataset.tool = e.name; timeline.append(s);
  } else if (e.type === 'result') {
    const last = [...timeline.querySelectorAll('.step')].reverse().find(s => s.dataset.tool === e.name && !s.querySelector('.first'));
    if (last) {
      // The first line is the outcome; the rest is what the tool returned, there for anyone who wants to read it.
      const [first, ...rest] = e.text.split('\n');
      last.append(el('div', 'first', first.replace(/\*\*|`/g, '')));
      if (rest.join('').trim()) { const d = el('details'); d.append(el('summary', '', 'what the tool returned'), el('pre', '', e.text)); last.append(d); }
    }
  } else if (e.type === 'approval') {
    timeline.append(approvalCard(runId, e));
  } else if (e.type === 'decision') {
    const card = timeline.querySelector(`[data-approval="${e.id}"]`);
    if (card) { card.classList.add('answered'); card.append(el('div', 'verdict ' + (e.allow ? 'ok' : 'held'), e.allow ? 'Allowed' : `Denied: "${e.reason}"`)); }
  } else if (e.type === 'note') {
    const s = el('div', 'step'); const h = el('div', 'h'); h.append(el('small', '', e.text)); s.append(h); timeline.append(s);
  } else if (e.type === 'done') {
    const out = $('result');
    out.replaceChildren();
    if (e.error) out.append(el('div', 'err', (e.status === 'done' ? '' : 'The run did not finish: ') + e.error));
    if (e.report_html) {
      const meta = el('div', 'meta');
      meta.append(el('span', '', `${(e.ms / 1000).toFixed(1)} s`));
      if (e.tokens !== null) meta.append(el('span', '', `${e.tokens.toLocaleString('en-IN')} tokens`));
      if (e.cost_usd !== null) meta.append(el('span', '', `$${e.cost_usd.toFixed(4)}`));
      if (e.relayed !== null) meta.append(el('span', '', e.relayed ? "The agent's final message carries this report unchanged." : "The agent's final message did NOT carry this report unchanged; what you see below is the checked report."));
      const link = el('a', '', 'Open the claims desk'); link.href = '/desk/'; meta.append(link);
      const rep = el('div', 'report');
      rep.innerHTML = e.report_html; // built and escaped by the server from the checked report
      out.append(meta, rep);
    }
    running = false; $('run').disabled = false; $('run').textContent = 'Run the audit';
    loadRegister().catch(() => {});
    return;
  }
  if (!timeline.querySelector('.ask:not(.answered)')) timeline.append(working());
  (timeline.lastElementChild || timeline).scrollIntoView({ block: 'nearest' });
}

$('run').addEventListener('click', async () => {
  if (running) return;
  showError('');
  try {
    const { id } = await api('/api/runs', { file: $('file').value, as_of: $('asof').value || null, mode: mode() });
    running = true; $('run').disabled = true; $('run').textContent = 'Running…';
    $('result').replaceChildren();
    const timeline = $('timeline');
    const es = new EventSource(`/api/runs/${id}/events`);
    es.onmessage = m => { const e = JSON.parse(m.data); render(id, e, timeline); if (e.type === 'done') es.close(); };
  } catch (err) { showError(err.message); }
});

Promise.all([loadStatus(), loadInputs(), loadRegister()]).catch(err => showError(err.message));
setInterval(() => { if (!running) loadStatus().catch(() => {}); }, 8000);
