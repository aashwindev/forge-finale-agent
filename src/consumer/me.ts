import { tableFrom } from '../data.ts';
import { RULE_CARD, StopError, scan, type OursRow, type Scan } from '../copeybara/engine.ts';
import { caseCsv, kindOf, letter } from './check.ts';
import { importStatement } from './statement.ts';
import { h, post, streamRun } from './runview.ts';
import sampleStatement from '../../data/samples/statement.csv';
import laterStatement from '../../data/demo/statement-later.csv';

// The dashboard: everything banks and lenders owe one person, found from what they connect, claimed with their
// approval, and tracked until it is paid. Sources become one register; the rule engine decides every row, in the
// browser. Filing and tracking go through the server (`npm run web`), where the agent runs on TrueForge.

interface Source { id: string; type: 'statement' | 'loan' | 'credit'; label: string; rows: string }
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const inr = (p: number) => '₹' + (p / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const HEADER = 'ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid';
const store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

let sources: Source[] = JSON.parse(store.get('copeybara.sources') ?? '[]');
let server: { model: string | null } | null = null;
let filed: string[] = JSON.parse(store.get('copeybara.filed') ?? '[]');
const save = () => { store.set('copeybara.sources', JSON.stringify(sources)); store.set('copeybara.filed', JSON.stringify(filed)); };

const register = () => `${HEADER}\n${sources.map(s => s.rows.trim()).filter(Boolean).join('\n')}\n`;
const LAW_ICON: Record<string, string> = { FAILED_PAYMENTS: '💳', PROPERTY_DOCS: '🏠', CREDIT_REPORT: '📊' };

function addStatement(text: string, bank: string, label: string) {
  const r = importStatement(text, bank);
  sources = sources.filter(s => s.type !== 'statement' || s.label.split(' · ')[0] !== bank);
  sources.push({ id: `st${Date.now().toString(36)}`, type: 'statement', label: `${bank} · ${label} · ${r.lines} lines, ${r.pairs.length} reversed debits`, rows: r.csv.split('\n').slice(1).join('\n') });
  save(); render();
}

function addCase(type: 'loan' | 'credit', bank: string, date: string, resolved: string, lost: boolean) {
  const id = `${type === 'loan' ? 'LN' : 'CR'}${Date.now().toString(36).toUpperCase()}`;
  const csv = caseCsv({ kind: type === 'loan' ? 'PROPERTY' : 'CREDIT', bank, date, resolved, lost, today: today() });
  $<HTMLFormElement>(type).reset();
  sources.push({ id, type, label: `${bank} · ${type === 'loan' ? (lost ? 'loan closed, papers lost' : 'loan closed') : 'credit report complaint'} ${date}${resolved ? `, put right ${resolved}` : ', not put right yet'}`, rows: csv.split('\n')[1].replace('"CHECK-1"', `"${id}"`) });
  save(); render();
}

function audit(): Scan | string {
  if (!sources.length) return 'Connect a statement or add a loan or complaint to see what you are owed.';
  try { return scan(tableFrom('my-money.csv', register()), today()); } catch (e) {
    if (e instanceof StopError) return `One of your dates is after today: ${e.message}`;
    throw e;
  }
}

function render() {
  // Sources
  const list = $('sources');
  list.replaceChildren(...sources.map(s => {
    const li = h('li');
    const x = h('button', 'x', 'Remove');
    x.onclick = () => { sources = sources.filter(y => y.id !== s.id); save(); render(); };
    li.append(h('span', 'ic', s.type === 'statement' ? '🏦' : s.type === 'loan' ? '🏠' : '📊'), h('span', '', s.label), x);
    return li;
  }));
  $('nosources').hidden = sources.length > 0;

  const s = audit();
  const found = $('found');
  if (typeof s === 'string') { $('total').textContent = '₹0'; $('totalsub').textContent = s; found.replaceChildren(); $('file').hidden = true; $('others').replaceChildren(); return; }
  const owed = s.ours.filter(o => o.due > 0);
  const growing = owed.filter(o => o.settled_date === null).reduce((a, o) => a + o.per_day, 0);
  $('total').textContent = inr(s.totals.due);
  $('totalsub').textContent = owed.length
    ? `${owed.length} claim${owed.length === 1 ? '' : 's'} on ${new Set(owed.map(o => o.bank)).size === 1 ? 'one bank or lender' : `${new Set(owed.map(o => o.bank)).size} banks and lenders`}${growing ? `, growing by ${inr(growing)} every day` : ''}. Worked out on this device by the rule engine.`
    : 'Nothing owed to you in what you connected. Copeybara never claims money that is someone else\'s.';

  found.replaceChildren(...[...new Set(owed.map(o => o.bank))].map(bank => {
    const rows = owed.filter(o => o.bank === bank);
    const card = h('div', 'bank');
    const top = h('div', 'bt');
    top.append(h('b', '', bank), h('span', 'amt', inr(rows.reduce((a, o) => a + o.due, 0))));
    card.append(top);
    for (const o of rows) card.append(claimRow(o));
    return card;
  }));

  const others = $('others');
  const notOurs = s.not_ours.map(n => `${n.ref}: ${n.channel.replace(/_/g, ' ').toLowerCase()} on ${n.bank}, owed to ${n.owed_to === 'PAYEE' ? 'the person you paid' : n.owed_to === 'PAYER' ? 'the payer' : 'no one the rule names'} (${n.clause}). Not claimed.`);
  const flags = s.flags.filter(f => f.left_out).map(f => `${f.ref ?? 'a row'}: ${f.code === 'UNKNOWN_CHANNEL' ? 'the statement does not say enough to tell which rule applies (for an auto-debit: was the mandate cancelled first?). Not claimed.' : f.reason}`);
  const fine = s.ours.filter(o => o.due === 0).map(o => `${o.ref}: put right in time or already paid. Nothing owed.`);
  others.replaceChildren(...[...notOurs, ...flags, ...fine].map(t => h('li', '', t)));
  $('others-w').hidden = !others.children.length;
  $('file').hidden = !owed.length;
  $('file-go').textContent = server ? `File ${owed.length} claim${owed.length === 1 ? '' : 's'} with Copeybara` : 'Filing runs on the Copeybara server';
  $('file-go').toggleAttribute('disabled', !server);
  $('file-note').textContent = server
    ? `${server.model ? `The agent runs on TrueForge (${server.model}).` : 'TrueForge is not running, so the tools run in order with no model.'} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`
    : 'This page is the static version: every figure is real, and each claim has a letter you can send yourself. Run `npm run web` to have the agent file and track them.';
  renderTracker();
}

function claimRow(o: OursRow): HTMLElement {
  const law = RULE_CARD.laws[o.law];
  const r = h('div', 'claim');
  const open = o.settled_date === null;
  const head = h('div', 'ch');
  head.append(h('span', 'ic', LAW_ICON[o.law] ?? '•'), h('b', '', `${law.name}`), h('span', 'amt', inr(o.due)));
  r.append(head);
  r.append(h('p', '', `${o.ref} · started ${o.date}, deadline ${o.deadline} · ${o.days_late} days late × ${inr(o.per_day)}${o.received ? `, less ${inr(o.received)} paid` : ''}${open ? ' · still open' : ''}`));
  if (open) r.append(h('span', 'grow', `+${inr(o.per_day)} a day`));
  const btn = h('button', 'link', 'Letter');
  const pre = h('pre', 'letter', letter(kindOf(o), today(), o));
  pre.hidden = true;
  btn.onclick = () => { pre.hidden = !pre.hidden; };
  const copy = h('button', 'link', 'Copy');
  copy.onclick = async () => { try { await navigator.clipboard.writeText(pre.textContent ?? ''); copy.textContent = 'Copied'; } catch { pre.hidden = false; } };
  const acts = h('div', 'acts'); acts.append(btn, copy);
  r.append(acts, pre);
  r.append(h('small', 'basis', `${o.clause} · ${law.id.split(',')[0]} · source ${o.cite}`));
  return r;
}

async function fileAll() {
  const box = $('run');
  box.replaceChildren();
  $('file-go').setAttribute('disabled', '');
  const name = `me-${today()}-${Date.now().toString(36)}.csv`;
  const up = await post('/api/inputs', { name, text: register() });
  const uj = await up.json();
  if (!up.ok) { box.append(h('p', 'err', uj.error)); return; }
  const r = await post('/api/runs', { file: uj.file, as_of: today(), mode: server?.model ? 'agent' : 'tools' });
  const j = await r.json();
  if (!r.ok) { box.append(h('p', 'err', j.error)); return; }
  streamRun(j.id, box, () => { filed = [...new Set([...filed, uj.file])]; save(); renderTracker(); });
}

const STAGES = ['Filed', 'Bank has 30 days', 'Ombudsman open', 'Paid'];
async function renderTracker() {
  const box = $('tracker');
  if (!server) { box.replaceChildren(h('p', 'hint', 'Claims you file through Copeybara are tracked here: what each bank has paid, what is still owed, and when the RBI Ombudsman route opens.')); return; }
  const later: { file: string; as_of: string | null } | null = JSON.parse(store.get('copeybara.later') ?? 'null');
  const target = later?.file ?? filed.at(-1);
  if (!target) { box.replaceChildren(h('p', 'hint', 'Nothing filed yet. File your claims above and they will be tracked here until they are paid.')); return; }
  // The register filed today is read as of today; a newer statement is read as of its own latest date.
  const asOf = later ? later.as_of : today();
  const r = await fetch(`/api/followup?file=${encodeURIComponent(target)}${asOf ? `&as_of=${asOf}` : ''}`);
  const f = await r.json();
  if (f.stop || !r.ok) { box.replaceChildren(h('p', 'err', f.stop ?? f.error)); return; }
  const cases = (f.cases ?? []) as any[];
  if (!cases.length) { box.replaceChildren(h('p', 'hint', 'No filed claim matches these records yet.')); return; }
  const head = h('p', 'hint', `As of ${f.as_of}${later ? ', read from your newer statement' : ''}: ${inr(f.totals.paid_since)} paid since filing, ${inr(f.totals.due_now)} still owed.`);
  box.replaceChildren(head, ...cases.map(c => {
    const step = c.stage === 'CLOSED' ? 3 : c.stage === 'ESCALATE' || c.stage === 'LAPSED' ? 2 : 1;
    const card = h('div', `case ${c.stage.toLowerCase()}`);
    const top = h('div', 'bt'); top.append(h('b', '', c.bank), h('span', 'amt', c.stage === 'CLOSED' ? 'Paid' : `${inr(c.due_now)} owed`));
    const bar = h('ol', 'steps');
    STAGES.forEach((t, i) => bar.append(h('li', i < step ? 'done' : i === step ? 'now' : '', t)));
    card.append(top, bar, h('p', '', `Filed ${c.filed_on} (${c.filings.join(', ')}) · claimed ${inr(c.claimed)} · paid since ${inr(c.paid_since)}. ${c.stage === 'WAITING' ? `Ombudsman route opens ${c.opens}.` : c.stage === 'ESCALATE' ? `Take it to the RBI Ombudsman by ${c.last_day}: the escalation pack is ready in the claims desk.` : c.stage === 'LAPSED' ? 'The Ombudsman window has passed.' : 'Closed.'}`));
    return card;
  }));
}

async function newerStatement(text: string) {
  // A later statement read against what was filed: the same refs, so the follow-up sees what each bank has paid since.
  const r = importStatement(text, (sources.find(s => s.type === 'statement')?.label.split(' · ')[0]) ?? 'BANK');
  const rows = [...r.csv.split('\n').slice(1).filter(Boolean), ...sources.filter(s => s.type !== 'statement').map(s => s.rows)];
  const name = `me-later-${Date.now().toString(36)}.csv`;
  const up = await post('/api/inputs', { name, text: `${HEADER}\n${rows.join('\n')}\n` });
  const j = await up.json();
  if (!up.ok) { $('tracker').append(h('p', 'err', j.error)); return; }
  store.set('copeybara.later', JSON.stringify({ file: j.file, as_of: r.last_date }));
  renderTracker();
}

function readFile(input: HTMLInputElement, then: (text: string) => void) {
  const f = input.files?.[0];
  if (!f) return;
  f.text().then(then);
  input.value = '';
}

function init() {
  $('st-file').onchange = e => readFile(e.target as HTMLInputElement, t => { try { addStatement(t, $<HTMLInputElement>('st-bank').value || 'My bank', 'uploaded statement'); } catch (err) { alert((err as Error).message); } });
  $('st-sample').onclick = () => addStatement(sampleStatement, 'HDFC Bank', 'sample statement, Nov to Dec 2026');
  $<HTMLFormElement>('loan').onsubmit = e => { e.preventDefault(); const v = (id: string) => $<HTMLInputElement>(id).value.trim(); addCase('loan', v('ln-bank'), v('ln-date'), $<HTMLInputElement>('ln-open').checked ? '' : v('ln-done'), $<HTMLInputElement>('ln-lost').checked); };
  $<HTMLFormElement>('credit').onsubmit = e => { e.preventDefault(); const v = (id: string) => $<HTMLInputElement>(id).value.trim(); addCase('credit', v('cr-bank'), v('cr-date'), $<HTMLInputElement>('cr-open').checked ? '' : v('cr-done'), false); };
  $('file-go').onclick = fileAll;
  $('later-file').onchange = e => readFile(e.target as HTMLInputElement, newerStatement);
  $('later-sample').onclick = () => newerStatement(laterStatement);
  $('reset').onclick = () => { sources = []; filed = []; try { localStorage.removeItem('copeybara.later'); } catch { /* */ } save(); render(); };
  // Served by the app at /me the quick check is /check; on a static host it is the sibling folder.
  $<HTMLAnchorElement>('quick').href = location.pathname.endsWith('/') ? '../check/' : '/check';
  fetch('/api/status').then(r => (r.ok ? r.json() : null)).then(s => { server = s && 'max_rows' in s ? { model: s.model } : null; $('later-w').hidden = !server; render(); }).catch(() => render());
  render();
}

init();
