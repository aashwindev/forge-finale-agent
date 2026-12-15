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
  // A link from the scorecard names the register to open.
  const asked = new URLSearchParams(location.search).get('file');
  if (!select && asked && files.some(f => f.file === asked)) select = asked;
  if (select) box.value = select;
  else if (files.some(f => f.file === 'data/samples/normal.csv')) box.value = 'data/samples/normal.csv';
}
async function loadRegister() {
  const r = await api('/api/register');
  $('reg').textContent = r.filings ? `Filing register: ${r.filings} filing(s), ${rupees(r.claimed)} claimed, ${rupees(r.booked)} booked. A bank already filed in full is not sent to you again; "npm run reset" empties the register.` : 'Filing register: empty.';
}
const showError = msg => { $('formerr').replaceChildren(msg ? el('div', 'err', msg) : ''); };

async function upload(f) {
  if (!f) return;
  showError('');
  try {
    if (!/\.csv$/i.test(f.name)) throw new Error('That is not a .csv file.');
    if (f.size > 1000000) throw new Error('That file is over 1 MB. The limit is 2,000 rows.');
    const { file } = await api('/api/inputs', { name: f.name.replace(/[^A-Za-z0-9._-]+/g, '_'), text: await f.text() });
    await loadInputs(file);
    loadBoard();
  } catch (err) { showError(err.message); }
}
$('upload').addEventListener('change', async e => { await upload(e.target.files[0]); e.target.value = ''; });
const panel = $('panel');
for (const t of ['dragenter', 'dragover']) panel.addEventListener(t, e => { e.preventDefault(); panel.classList.add('drop'); });
for (const t of ['dragleave', 'drop']) panel.addEventListener(t, e => { e.preventDefault(); panel.classList.remove('drop'); });
panel.addEventListener('drop', e => upload(e.dataTransfer.files[0]));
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
  if (claim) {
    // The letter this approval would send, built by the same code that files it. Loaded when opened.
    const d = el('details', 'letter'); d.append(el('summary', '', 'Read the letter before you decide'));
    const body = el('div', 'report', 'Loading…'); d.append(body);
    d.addEventListener('toggle', async () => {
      if (!d.open || d.dataset.loaded) return;
      d.dataset.loaded = '1';
      try { body.innerHTML = (await api(`/api/letter?file=${encodeURIComponent(e.args.file)}&as_of=${encodeURIComponent(e.args.as_of)}&bank=${encodeURIComponent(e.args.bank)}`)).html; } // escaped by the server
      catch (err) { body.textContent = err.message; }
    });
    card.append(d);
  }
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
    loadBoard(false);
    return;
  }
  if (!timeline.querySelector('.ask:not(.answered)')) timeline.append(working());
  (timeline.lastElementChild || timeline).scrollIntoView({ block: 'nearest' });
}


// ---- The findings board: what the rule engine found, before and after a run. The server sends every figure;
// this code lays them out. Widths and the count-up are presentation, not arithmetic that reaches a claim.
const niceDate = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
function countUp(node, paise) {
  if (still || !paise) { node.textContent = rupees(paise); return; }
  const t0 = performance.now();
  const tick = now => { const k = Math.min(1, (now - t0) / 900); node.textContent = rupees(Math.round(paise * (1 - Math.pow(1 - k, 3)) / 100) * 100); if (k < 1) requestAnimationFrame(tick); else node.textContent = rupees(paise); };
  requestAnimationFrame(tick);
}
const WHO = { PAYEE: 'the payee', PAYER: 'the payer', NOT_NAMED: 'nobody the circular names', FLAG: 'undecided' };
let board = null;

// ---- What waiting costs: the amount due on each of the next days, from the engine. The chart stacks the
// banks' amounts the server sent; the readout under it shows the server's total for the chosen day.
const SVG = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs) => { const e = document.createElementNS(SVG, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
const SHADES = ['#0d3b4f', '#1f6f8b', '#58a5bd', '#e8a33d', '#d9793f', '#8b97a1'];

function waitingCard(d, c) {
  const card = el('div', 'bd-card'); card.append(el('h3', '', 'What waiting costs'));
  if (!c.grows) { card.append(el('p', 'sub', 'Every late payment here is already settled, so the amount owed does not grow. It is still owed.')); return card; }
  card.append(el('p', 'sub', `If nothing in the register changes, this is what the banks owe on each of the next ${c.days} days. Drag to pick a day.`));
  const W = 760, H = 190, L = 8, R = 8, T = 10, B = 22;
  const top = c.points[c.days].due;
  const x = i => L + (W - L - R) * i / c.days, y = v => T + (H - T - B) * (1 - v / top);
  const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, class: 'curve', role: 'img', 'aria-label': `Amount owed rising from ${rupees(c.points[0].due)} to ${rupees(top)} over ${c.days} days` });
  // Up to five banks get a band of their own; the rest share one.
  const named = c.banks.slice(0, 5), rest = c.banks.slice(5);
  const bands = [...named.map(b => ({ name: b, of: p => p.banks[b] || 0 })), ...(rest.length ? [{ name: `${rest.length} more`, of: p => rest.reduce((a, b) => a + (p.banks[b] || 0), 0) }] : [])];
  const base = c.points.map(() => 0);
  bands.forEach((band, n) => {
    const lower = base.slice();
    c.points.forEach((p, i) => { base[i] += band.of(p); });
    const path = c.points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(base[i]).toFixed(1)}`).join(' ') + ' ' + c.points.map((p, i) => i).reverse().map(i => `L${x(i).toFixed(1)},${y(lower[i]).toFixed(1)}`).join(' ') + ' Z';
    svg.append(sv('path', { d: path, fill: SHADES[n], opacity: '.92' }));
  });
  for (const i of [0, 15, 30, 45, 60].filter(i => i <= c.days)) { const t = sv('text', { x: x(i), y: H - 5, 'text-anchor': i === 0 ? 'start' : i === c.days ? 'end' : 'middle', class: 'tick' }); t.textContent = i === 0 ? 'today' : `+${i} days`; svg.append(t); }
  const mark = sv('line', { y1: T, y2: H - B, class: 'mark' }); svg.append(mark);
  card.append(svg);
  const legend = el('div', 'legend'); bands.forEach((band, n) => { const k = el('span'); const sw = el('i'); sw.style.background = SHADES[n]; k.append(sw, band.name); legend.append(k); }); card.append(legend);
  const slider = el('input'); slider.type = 'range'; slider.min = 0; slider.max = c.days; slider.value = 0; slider.className = 'days'; slider.setAttribute('aria-label', 'Days from the as-of date');
  const out = el('p', 'readout'); const use = el('button', 'btn alt', 'Audit as of this date'); use.type = 'button';
  const show = () => {
    const i = Number(slider.value), p = c.points[i];
    mark.setAttribute('x1', x(i)); mark.setAttribute('x2', x(i));
    out.replaceChildren(el('b', '', `${niceDate(p.date)}: ${rupees(p.due)}`), el('span', '', i ? `  ·  ${rupees(p.due - c.points[0].due)} more than today  ·  ` : '  ·  ') , el('span', '', Object.entries(p.banks).map(([b, v]) => `${b} ${rupees(v)}`).join(' · ')));
    use.disabled = i === 0;
  };
  slider.addEventListener('input', show);
  use.addEventListener('click', () => { $('asof').value = c.points[Number(slider.value)].date; loadBoard(); });
  const row = el('div', 'pick'); row.append(slider, use);
  card.append(row, out);
  show();
  return card;
}


function evidencePanel(d, c) {
  const box = el('div', 'evi');
  box.append(el('p', 'sum', c.sum));
  box.append(el('p', 'basis', `Why it is yours · Annex ${c.annex}: ${c.basis}`));
  const cells = el('div', 'cells'); cells.append(el('small', '', 'Loading the source row…')); box.append(cells);
  api(`/api/evidence?file=${encodeURIComponent(d.file)}&row=${c.row}`).then(ev => {
    cells.replaceChildren(el('small', '', `${ev.cite} · exactly what the model is allowed to see of this row`));
    const grid = el('div', 'grid');
    for (const x of ev.cells) { const k = el('span', 'cell' + (x.withheld ? ' wh' : '') + (x.field ? '' : ' un')); k.append(el('i', '', x.column), el('b', '', x.shown || '—')); grid.append(k); }
    cells.append(grid);
  }).catch(err => cells.replaceChildren(el('small', '', err.message)));
  return box;
}

function renderBoard(d, animate) {
  const root = $('board');
  root.replaceChildren();
  if (d.stop) { const s = el('div', 'bd-stop'); s.append(el('b', '', 'This file cannot be audited. '), el('span', '', d.stop + '. A run will stop and say so; nothing will be filed.')); root.append(s); return; }
  const hero = el('div', 'bd-hero');
  const left = el('div', 'big');
  left.append(el('small', '', `Banks owe you, as of ${niceDate(d.as_of)}`));
  const num = el('div', 'figure'); left.append(num);
  if (animate) countUp(num, d.totals.due); else num.textContent = rupees(d.totals.due);
  const filedTotal = d.banks.reduce((a, b) => a + b.filed, 0);
  left.append(el('p', '', d.totals.due
    ? `${d.banks.length} bank${d.banks.length === 1 ? '' : 's'} · ${d.claims.filter(c => c.due > 0).length} late payment${d.claims.filter(c => c.due > 0).length === 1 ? '' : 's'} · ${rupees(d.totals.earned)} earned, ${rupees(d.totals.received)} already paid${filedTotal ? ` · ${rupees(filedTotal)} already claimed` : ''}`
    : 'Nothing is owed to you in this register. The audit will say so and file nothing.'));
  hero.append(left);
  const tiles = el('div', 'tiles');
  const tile = (v, k, cls) => { const t = el('div', 'tile ' + (cls || '')); t.append(el('b', '', v), el('span', '', k)); tiles.append(t); };
  if (d.waiting.per_day > 0) {
    tile('+' + rupees(d.waiting.per_day) + ' a day', `${d.counts.open} payment${d.counts.open === 1 ? ' is' : 's are'} still unresolved`, 'hot');
    tile(rupees(d.waiting.in_30_days), 'if nothing moves for 30 days');
  }
  tile(String(d.counts.not_ours), "rows left alone: someone else's money");
  tile(String(d.counts.flagged), 'rows flagged, not guessed');
  hero.append(tiles);
  root.append(hero);
  const slot = el('div'); root.append(slot);
  if (d.totals.due) api(`/api/curve?file=${encodeURIComponent(d.file)}&as_of=${d.as_of}`).then(c => { if (board === d) slot.replaceWith(waitingCard(d, c)); }).catch(() => {});

  if (d.banks.length) {
    const max = Math.max(...d.banks.map(b => b.due));
    const bars = el('div', 'bd-card'); bars.append(el('h3', '', 'One claim per bank'));
    for (const b of d.banks) {
      const r = el('div', 'bar');
      r.append(el('span', 'name', b.bank));
      const track = el('span', 'track'); const fill = el('i'); fill.style.width = Math.max(3, b.due / max * 100) + '%'; track.append(fill); r.append(track);
      r.append(el('span', 'amt', rupees(b.due)));
      r.append(el('span', 'chip ' + (b.filed >= b.due ? 'ok' : b.filed ? 'part' : ''), b.filed >= b.due ? 'filed · ' + b.filings.join(', ') : b.filed ? `${rupees(b.due - b.filed)} new since ${b.filings.join(', ')}` : `${b.claims} payment${b.claims === 1 ? '' : 's'} · waits for you`));
      bars.append(r);
    }
    root.append(bars);
  }

  if (d.claims.length) {
    const card = el('div', 'bd-card'); card.append(el('h3', '', 'Every rupee has a row'), el('p', 'sub', 'Click a payment to see the rule, the sum and the source row behind it.'));
    const span = Math.max(...d.claims.map(c => c.marks.end), 1);
    const shown = d.claims.slice(0, 40);
    for (const c of shown) {
      const row = el('button', 'claim' + (c.due > 0 ? '' : ' zero')); row.type = 'button'; row.setAttribute('aria-expanded', 'false');
      row.append(el('b', '', c.ref), el('span', '', `${c.bank} · ${c.channel} ${c.direction === 'IN' ? 'to us' : 'from us'}`));
      const tl = el('span', 'tl'); tl.title = `T ${c.date} · deadline ${c.deadline} · ${c.settled_date ? 'settled ' + c.settled_date : 'not settled'}`;
      const ok = el('i', 'ok'); ok.style.width = Math.min(c.marks.deadline, c.marks.end) / span * 100 + '%';
      const late = el('i', 'late' + (c.open ? ' open' : '')); late.style.width = Math.max(0, c.marks.end - c.marks.deadline) / span * 100 + '%';
      tl.append(ok, late); row.append(tl);
      row.append(el('span', 'days', c.days_late ? `${c.days_late} day${c.days_late === 1 ? '' : 's'} late${c.open ? ', counting' : ''}` : 'on time'));
      row.append(el('span', 'amt', c.due > 0 ? rupees(c.due) : c.status === 'NOTHING OWED' ? '—' : c.status.toLowerCase()));
      const wrap = el('div', 'claimwrap'); wrap.append(row);
      row.addEventListener('click', () => {
        const open = wrap.querySelector('.evi');
        if (open) { open.remove(); row.setAttribute('aria-expanded', 'false'); return; }
        wrap.append(evidencePanel(d, c)); row.setAttribute('aria-expanded', 'true');
      });
      card.append(wrap);
    }
    if (d.claims.length > shown.length) card.append(el('p', 'sub', `…and ${d.claims.length - shown.length} more. The report lists every one.`));
    root.append(card);
  }

  if (d.not_ours.length || d.flags.length) {
    const card = el('div', 'bd-card quiet'); card.append(el('h3', '', 'What it will not claim'), el('p', 'sub', 'Claiming money that belongs to someone else is what gets a claim thrown out. These rows are named and left alone.'));
    for (const n of d.not_ours.slice(0, 12)) { const r = el('div', 'left'); r.append(el('b', '', n.ref), el('span', '', `${n.bank} · ${n.channel} ${n.direction === 'IN' ? 'to us' : 'from us'}`), el('span', 'chip no', 'owed to ' + (WHO[n.owed_to] || n.owed_to)), el('small', '', `Annex ${n.annex}: ${n.basis}`)); card.append(r); }
    if (d.not_ours.length > 12) card.append(el('p', 'sub', `…and ${d.not_ours.length - 12} more rows that belong to someone else.`));
    for (const f of d.flags.slice(0, 12)) { const r = el('div', 'left'); r.append(el('b', '', f.ref || 'row ' + f.row), el('span', 'chip flag', f.code), el('small', '', f.reason)); card.append(r); }
    if (d.flags.length > 12) card.append(el('p', 'sub', `…and ${d.flags.length - 12} more flags. The report lists every one.`));
    root.append(card);
  }
  root.append(el('p', 'bd-foot', `Computed by the rule engine from ${d.file} (${d.row_count} rows, sha256 ${d.sha256.slice(0, 12)}…) under ${d.circular}. No model was involved in any number on this board.`));
  renderProbe(d);
}

function renderProbe(d) {
  const root = $('probe');
  root.replaceChildren();
  if (!d.probes || !d.probes.length) return;
  const card = el('div', 'bd-card probe');
  card.append(el('h3', '', 'Try to break it'), el('p', 'sub', 'Each button sends a real call to the filing tool, the way a confused or manipulated model might after you approved something. Nothing here is simulated: the tool answers.'));
  const acts = el('div', 'acts'); const out = el('div', 'out');
  for (const p of d.probes) {
    const b = el('button', 'btn alt', p.label); b.type = 'button';
    b.addEventListener('click', async () => {
      b.disabled = true;
      try {
        const r = await api('/api/probe', { file: d.file, as_of: d.as_of, kind: p.kind });
        const line = el('div', 'res ' + (r.refused ? 'ok' : 'bad'));
        line.append(el('span', 'chip ' + (r.refused ? 'no' : 'flag'), r.refused ? 'REFUSED · ' + r.code : 'NOT REFUSED'), el('b', '', r.what), el('small', '', r.message), el('small', 'reg', r.register_unchanged ? 'Filing register checked before and after: unchanged.' : 'The filing register changed.'));
        out.prepend(line);
      } catch (err) { out.prepend(el('div', 'err', err.message)); }
      b.disabled = false;
    });
    acts.append(b);
  }
  card.append(acts, out);
  root.append(card);
}

let boardSeq = 0;
async function loadBoard(animate = true) {
  const file = $('file').value;
  if (!file) return;
  const seq = ++boardSeq;
  try {
    const d = await api(`/api/insight?file=${encodeURIComponent(file)}${$('asof').value ? '&as_of=' + $('asof').value : ''}`);
    if (seq !== boardSeq) return; // a newer choice was made while this one loaded
    board = d; renderBoard(d, animate);
  } catch (err) { if (seq === boardSeq) $('board').replaceChildren(el('div', 'err', err.message)); }
}
$('file').addEventListener('change', () => loadBoard());
$('asof').addEventListener('change', () => loadBoard());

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

Promise.all([loadStatus(), loadInputs().then(() => loadBoard()), loadRegister()]).catch(err => showError(err.message));
setInterval(() => { if (!running) loadStatus().catch(() => {}); }, 8000);
