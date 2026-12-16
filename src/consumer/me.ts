import { tableFrom } from '../data.ts';
import { RULE_CARD, StopError, scan, type OursRow, type Scan } from '../copeybara/engine.ts';
import { caseCsv, grievanceEmail, kindOf, letter, mailtoFor } from './check.ts';
import { importStatement } from './statement.ts';
import { importAa } from './aa.ts';
import { readMail, splitMail } from './mail.ts';
import demoInbox from '../../data/demo/inbox.txt';
import { followUp, type FollowUp } from '../copeybara/followup.ts';
import type { Filing } from '../copeybara/register.ts';
import { h, post, streamRun } from './runview.ts';
import sampleStatement from '../../data/samples/statement.csv';
import laterStatement from '../../data/demo/statement-later.csv';
import aaSandbox from '../../data/demo/aa-sbi.json' with { type: 'json' };

// The dashboard: everything banks and lenders owe one person, found from what they connect, claimed with their
// approval, and tracked until it is paid. Sources become one register; the rule engine decides every row, in the
// browser. With the server (`npm run web`) the agent files on TrueForge; on the hosted site the same claims are
// filed on this device, one Allow per bank, to the mock grievance desk, and tracked here with the same follow-up code.

type SourceType = 'statement' | 'aa' | 'email' | 'loan' | 'credit' | 'card';
interface Source { id: string; type: SourceType; label: string; rows: string; /** The account, loan or card number the claims from it are on. */ account?: string; /** What else the statement showed: double charges, fees. */ notes?: string[] }
const ICON: Record<SourceType, string> = { statement: '🏦', aa: '🔗', email: '✉️', loan: '🏠', credit: '📊', card: '💳' };
/** Motion and sound from /assets/fx.js, when it loaded. */
const fx = () => (window as any).fx as { play(n: string): void; count(el: HTMLElement): void; celebrate(): void } | undefined;
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const inr = (p: number) => '₹' + (p / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const HEADER = 'ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid';
const store = { get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode */ } } };

let sources: Source[] = JSON.parse(store.get('copeybara.sources') ?? '[]');
let server: { model: string | null } | null = null;
let filed: string[] = JSON.parse(store.get('copeybara.filed') ?? '[]');
/** Claims filed on this device (hosted site), in the same shape the server's register keeps. */
let filings: Filing[] = JSON.parse(store.get('copeybara.filings') ?? '[]');
/** A connection was just made: the next rise in the total is a wow moment. */
let wow = false;
const save = () => { store.set('copeybara.sources', JSON.stringify(sources)); store.set('copeybara.filed', JSON.stringify(filed)); store.set('copeybara.filings', JSON.stringify(filings)); };
/** A short fingerprint of a register, so filings from the same records group into one case. */
const fingerprint = (t: string) => { let x = 2166136261; for (let i = 0; i < t.length; i++) x = Math.imul(x ^ t.charCodeAt(i), 16777619); return (x >>> 0).toString(16).padStart(8, '0'); };
/** The person: their name signs each letter, and a copy of each filed claim goes to their email. */
/** One claim per bank or lender, however many payments it covers. */
const claimsOf = (rows: { bank: string }[]) => { const k = new Set(rows.map(o => o.bank)).size; return `${k} claim${k === 1 ? '' : 's'}`; };
const me = (): { name: string; email: string } => { try { return { name: '', email: '', ...JSON.parse(store.get('copeybara.me') ?? '{}') }; } catch { return { name: '', email: '' }; } };
const norm = (b: string) => b.trim().toUpperCase().replace(/\s+/g, ' ');
/** Who signs the letter to this bank: the name, and the account number from the source the claim came from. */
const whoFor = (bank: string) => ({ name: me().name, account: sources.find(s => s.account && norm(s.label.split(/ · | XX/)[0]) === norm(bank))?.account });
const isFiled = (o: OursRow) => filings.some(f => f.bank === o.bank && f.claims.some(c => c.ref === o.ref));

const register = () => `${HEADER}\n${sources.map(s => s.rows.trim()).filter(Boolean).join('\n')}\n`;
const LAW_ICON: Record<string, string> = { FAILED_PAYMENTS: '🏧', PROPERTY_DOCS: '🏠', CREDIT_REPORT: '📊', CREDIT_CARD: '💳' };

function addStatement(text: string, bank: string, label: string, account?: string) {
  const r = importStatement(text, bank);
  sources = sources.filter(s => s.type !== 'statement' || s.label.split(' · ')[0] !== bank);
  sources.push({ id: `st${Date.now().toString(36)}`, type: 'statement', label: `${bank} · ${label} · ${r.lines} lines, ${r.pairs.length} reversed debits`, rows: r.csv.split('\n').slice(1).join('\n'), account: account || undefined, notes: r.notes.map(n => n.text) });
  wow = true; save(); render();
}

/** Account Aggregator FI data (ReBIT deposit schema): each account becomes a source, read by the same statement pairing. */
function addAa(text: string, bank: string, label: string) {
  for (const r of importAa(text, bank)) {
    const acct = r.account.masked || 'account';
    sources = sources.filter(s => !(s.type === 'aa' && s.label.startsWith(`${bank} ${acct}`)));
    sources.push({ id: `aa${Date.now().toString(36)}`, type: 'aa', label: `${bank} ${acct} · ${label} · ${r.lines} transactions, ${r.pairs.length} reversed debits`, rows: r.csv.split('\n').slice(1).join('\n'), account: r.account.masked || undefined });
  }
  wow = true; save(); render();
}

/** Dates that cannot be right are stopped at the form, with the browser's own message on the field. */
function datesOk(start: string, done: string, open: boolean): boolean {
  const a = $<HTMLInputElement>(start), b = $<HTMLInputElement>(done), now = today();
  a.setCustomValidity(a.value && (a.value < '2015-01-01' || a.value > now) ? (a.value > now ? 'This date is in the future.' : 'That is before 2015. Check the year.') : '');
  b.setCustomValidity(open ? '' : !b.value ? 'Pick the date, or tick the box below.' : b.value < a.value ? 'This is before the first date. It has to come after.' : b.value > now ? 'This date is in the future.' : '');
  return (a.form as HTMLFormElement).reportValidity();
}

/** Bank alert emails: read into statement lines, then the same pairing and rule engine. */
function addMail(text: string, bank: string | undefined, label: string): boolean {
  const r = readMail(text, bank);
  if (!r.alerts) return false;
  const name = bank?.trim() || r.bank || 'My bank';
  sources = sources.filter(s => !(s.type === 'email' && s.label.startsWith(`${name} · ${label}`)));
  sources.push({ id: `em${Date.now().toString(36)}`, type: 'email', label: `${name} · ${label} · ${r.alerts} alert${r.alerts === 1 ? '' : 's'} read, ${r.ignored} skipped, ${r.pairs.length} reversed debit${r.pairs.length === 1 ? '' : 's'}`, rows: r.csv.split('\n').slice(1).join('\n') });
  wow = true; save(); render();
  return true;
}

/** The Gmail tile: the demo inbox, listed the way Copey reads it, then read in one go. */
function mailFlow() {
  $('mail-connect').onclick = () => {
    $('mail-connect').hidden = true;
    $('mail-inbox').hidden = false;
    const list = $('mail-list');
    list.replaceChildren(...splitMail(demoInbox).map((m, i) => {
      const head = (k: string) => new RegExp(`^${k}:\\s*(.*)$`, 'mi').exec(m)?.[1] ?? '';
      const hit = readMail(m, 'X').alerts > 0;
      const li = h('li', hit ? 'hit' : 'skip');
      li.style.animationDelay = `${i * 70}ms`;
      const t = h('div'); t.append(h('b', '', head('Subject')), h('span', '', head('From').replace(/<.*>/, '').trim()));
      li.append(t, h('time', '', head('Date')));
      return li;
    }));
  };
  $('mail-read').onclick = () => {
    addMail(demoInbox, undefined, 'demo inbox');
    $('mail-inbox').hidden = true; $('mail-connect').hidden = false; $('mail-connect').textContent = 'Read the demo inbox again';
    document.querySelector('#found')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  $('mail-paste').onclick = () => {
    const t = $<HTMLTextAreaElement>('mail-text').value;
    const ok = t.trim() && addMail(t, $<HTMLInputElement>('mail-bank').value || undefined, 'pasted emails');
    $('mail-why').textContent = ok ? '' : 'No debit or credit alert found. An alert needs an amount (INR, Rs or ₹), a date and the word debited or credited.';
    $('mail-why').hidden = !!ok;
    if (ok) $<HTMLTextAreaElement>('mail-text').value = ''; else fx()?.play('low');
  };
}

function addCase(type: 'loan' | 'credit' | 'card', bank: string, date: string, resolved: string, lost: boolean, account = '') {
  const id = `${type === 'loan' ? 'LN' : type === 'card' ? 'CC' : 'CR'}${Date.now().toString(36).toUpperCase()}`;
  const csv = caseCsv({ kind: type === 'loan' ? 'PROPERTY' : type === 'card' ? 'CARD' : 'CREDIT', bank, date, resolved, lost, today: today() });
  $<HTMLFormElement>(type).reset();
  sources.push({ id, type, label: `${bank} · ${type === 'loan' ? (lost ? 'loan closed, papers lost' : 'loan closed') : type === 'card' ? 'card closure asked' : 'credit report complaint'} ${date}${resolved ? `, put right ${resolved}` : ', not put right yet'}`, rows: csv.split('\n')[1].replace('"CHECK-1"', `"${id}"`), account: account ? (type === 'card' ? `XXXX XXXX XXXX ${account}` : account) : undefined });
  wow = true; save(); render();
}

/** A failed payment entered by hand: one register row; the rule card decides who is owed and the deadline. */
function addFailed(bank: string, what: string, amount: string, date: string, back: string) {
  const [channel, dir] = what.split('|');
  const id = `FP${Date.now().toString(36).toUpperCase()}`;
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const name = bank.replace(/[^A-Za-z ]+/g, ' ').trim() || 'BANK';
  sources.push({ id, type: 'statement', label: `${bank} · failed payment ₹${Number(amount).toLocaleString('en-IN')} on ${date}${back ? `, came back ${back}` : ', never came back'}`, rows: [id, date, name, dir, channel, Number(amount).toFixed(2), 'FAILED', back, ''].map(cell).join(',') });
  $<HTMLFormElement>('fail').reset();
  wow = true; save(); render();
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
    li.append(h('span', 'ic', ICON[s.type] ?? '•'), h('span', '', s.label), x);
    return li;
  }));
  $('nosources').hidden = sources.length > 0;
  const has = (t: SourceType[]) => sources.some(s => t.includes(s.type));
  for (const [tile, types] of [['p-aa', ['aa']], ['p-st', ['statement']], ['p-mail', ['email']], ['p-docs', ['loan', 'credit', 'card']]] as [string, SourceType[]][]) document.querySelector(`[data-open="${tile}"]`)?.classList.toggle('got', has(types));

  const s = audit();
  const found = $('found');
  if (typeof s === 'string') { showTotal(0); stage(sources.length ? 2 : 1); $('totalsub').textContent = s; found.replaceChildren(); $('file').hidden = true; $('others').replaceChildren(); return; }
  const owed = s.ours.filter(o => o.due > 0);
  const growing = owed.filter(o => o.settled_date === null).reduce((a, o) => a + o.per_day, 0);
  showTotal(s.totals.due);
  $('totalsub').textContent = owed.length
    ? `${owed.length} ${owed.length === 1 ? 'thing' : 'things'} owed, filed as ${claimsOf(owed)}, one per bank or lender${growing ? `, growing by ${inr(growing)} every day` : ''}. Worked out on this device by the rule engine.`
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
  renderNotes(s);
  $('file').hidden = !owed.length;
  const toFile = server ? owed : owed.filter(o => !isFiled(o));
  stage(filed.length || filings.length ? 3 : owed.length ? 2 : sources.length ? 2 : 1);
  $('file-go').textContent = toFile.length ? `File ${claimsOf(toFile)} with Copeybara` : '✓ All claims filed';
  $('file-go').toggleAttribute('disabled', !toFile.length);
  if (!server && filings.length && !$('run').children.length) $('run').append(nextSteps());
  $('file-note').textContent = server
    ? `${server.model ? `The agent runs on TrueForge (${server.model}).` : 'TrueForge is not running, so the tools run in order with no model.'} Each claim waits for you to allow it. Nothing is sent to a real bank: this is a demo with a mock grievance desk.`
    : 'Copey\'s agent runs on a model through the TrueFoundry AI Gateway, which TrueForge is built on; the rule engine decides every rupee. One claim per bank, each waiting for your Allow. Demo: claims go to a mock grievance desk, never a real bank.';
  renderTracker();
}

/** Beyond the four laws: what the statements showed, and the two places money hides that need the person to act. */
function renderNotes(s: Scan) {
  const items: (string | HTMLElement)[] = sources.flatMap(x => x.notes ?? []);
  const open = s.ours.filter(o => o.settled_date === null && o.due > 0);
  for (const o of open) items.unshift(`${o.bank} still has not put right ${o.ref} from ${o.date}: ${inr(o.per_day)} is added every day until it does. File now.`);
  const link = (t: string, href: string, rest: string) => { const li = h('span'); const a = h('a', '', t) as HTMLAnchorElement; a.href = href; a.target = '_blank'; a.rel = 'noopener'; li.append(a, rest); return li; };
  items.push(link('A payment you did not make?', 'https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11040', ' Report it to your bank within 3 days and RBI rules cap your loss at zero.'));
  items.push(link('Forgotten deposits?', 'https://udgam.rbi.org.in', ' Accounts untouched for 10 years move to RBI\'s fund. Search your name on RBI\'s UDGAM and claim them back.'));
  $('notes').replaceChildren(...items.map(t => { const li = h('li'); li.append(t); return li; }));
}

/** The three steps in the header: connect, see what is owed, approve and file. */
function stage(n: number) {
  ['fl1', 'fl2', 'fl3'].forEach((id, i) => { const el = document.getElementById(id); if (!el) return; el.classList.toggle('on', i === n - 1); el.classList.toggle('done', i < n - 1); });
}

/** The total counts up from where it was, with a coin sound when it grows. */
let shown = 0;
function showTotal(p: number) {
  const el = $('total');
  if (p === shown) { el.textContent = inr(p); return; }
  const from = shown, t0 = performance.now(), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (p > from) { if (wow) setTimeout(() => fx()?.celebrate(), 500); else fx()?.play('coin'); }
  wow = false;
  shown = p;
  if (still) { el.textContent = inr(p); return; }
  const step = (now: number) => { const k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3); el.textContent = inr(Math.round((from + (p - from) * e) / 100) * 100); if (k < 1) requestAnimationFrame(step); else el.textContent = inr(p); };
  requestAnimationFrame(step);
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
  const pre = h('pre', 'letter', letter(kindOf(o), today(), o, whoFor(o.bank)));
  pre.hidden = true;
  btn.onclick = () => { pre.hidden = !pre.hidden; };
  const copy = h('button', 'link', 'Copy');
  copy.onclick = async () => { try { await navigator.clipboard.writeText(pre.textContent ?? ''); copy.textContent = 'Copied'; } catch { pre.hidden = false; } };
  // Send it yourself: the bank's grievance desk by email, or RBI's complaint portal. Copeybara never sends to a bank.
  const mail = h('a', 'link', grievanceEmail(o.bank) ? `Email ${o.bank}` : 'Email it') as HTMLAnchorElement;
  mail.onclick = () => { mail.href = mailtoFor(o.bank, pre.textContent ?? ''); };
  mail.href = '#';
  const cms = h('a', 'link', 'RBI complaint portal') as HTMLAnchorElement; cms.href = 'https://cms.rbi.org.in'; cms.target = '_blank'; cms.rel = 'noopener';
  const acts = h('div', 'acts'); acts.append(btn, copy, mail, cms);
  r.append(acts, pre);
  r.append(h('small', 'basis', `${o.clause} · ${law.id.split(',')[0]} · source ${o.cite}`));
  return r;
}

/** On the hosted site: the same steps the agent takes, shown as they happen, one approval per bank, then the claim
 *  is recorded on this device for the tracker and a signed copy is emailed to the person. */
function fileHere() {
  const s = audit();
  if (typeof s === 'string') return;
  const owed = s.ours.filter(o => o.due > 0 && !isFiled(o));
  const box = $('run');
  box.replaceChildren();
  $('file-go').setAttribute('disabled', '');
  const reg = register(), file = `my-money-${today()}.csv`, sha = fingerprint(reg);
  let banks = [...new Set(owed.map(o => o.bank))];
  const reasons = new Map<string, string>();
  const who = me();
  const wait = (ms: number) => new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : ms));
  const line = (t: string, cls = '') => { const p = h('p', cls, t); box.append(p); p.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return p; };
  /** The step log: each tool Copey calls, with what it was given and what came back. */
  const trace = h('div', 'trace');
  box.append(trace);
  const step = async (tool: string, args: string, out: string, ms = 380) => {
    const d = h('div'); d.append(h('span', 't', `▸ ${tool}`), h('span', 'k', `(${args})`));
    trace.append(d); d.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); fx()?.play('tick');
    await wait(ms);
    const r = h('div', 'ok2', `  ↳ ${out}`); trace.append(r);
    await wait(160);
  };
  let n = 0, total = 0;
  const finish = () => {
    if (n) {
      line(`Filed ${n} claim${n === 1 ? '' : 's'} for ${inr(total)}. Copey tracks ${n === 1 ? 'it' : 'them'} below.`, 'ok');
      box.append(nextSteps());
    }
    render();
  };
  const email = async (id: string, bank: string, amount: number, rows: OursRow[]) => {
    if (!who.email) { await step('send_copy', 'no email', 'add your email above to get a copy of each claim'); return; }
    const letters = rows.map(o => letter(kindOf(o), today(), o, whoFor(bank)));
    try {
      const r = await post('/api/claim', { email: who.email, id, bank, amount: inr(amount), letters });
      await step('send_copy', `to: "${who.email}"`, r.ok ? `emailed: claim ${id} with ${letters.length} letter${letters.length === 1 ? '' : 's'}` : r.status === 404 ? 'email needs the hosted site; the letters are in the report' : 'email not sent; the letters are in the report', 120);
    } catch { await step('send_copy', `to: "${who.email}"`, 'offline: the letters are in the report', 120); }
  };
  const next = async (i: number) => {
    if (i >= banks.length) return finish();
    const bank = banks[i], rows = owed.filter(o => o.bank === bank), amount = rows.reduce((a, o) => a + o.due, 0);
    const acct = whoFor(bank).account;
    await step('draft_letter', `bank: "${bank}", claims: ${rows.length}`, `${rows.length} letter${rows.length === 1 ? '' : 's'} citing ${[...new Set(rows.map(o => o.clause))].join(', ')}, signed ${who.name || '[your name]'}${acct ? `, a/c ${acct}` : ''}`);
    const card = h('div', 'approve');
    card.append(h('div', 'tag', 'Waiting for your approval · file_claim'), h('b', '', `File a claim on ${bank} for ${inr(amount)}`), h('small', '', `Covers ${rows.map(o => o.ref).join(', ')} · letter cites ${rows[0].clause}${acct ? ` · account ${acct}` : ''}`));
    if (reasons.get(bank)) card.append(h('p', 'why-agent', `Copey: “${reasons.get(bank)}”`));
    const yes = h('button', 'btn ok', 'Allow'), no = h('button', 'btn deny', 'Deny');
    yes.dataset.sound = 'coin'; no.dataset.sound = 'low';
    const done = async (allow: boolean) => {
      row.replaceWith(h('div', `decided ${allow ? 'yes' : 'no'}`, allow ? 'Allowed' : 'Denied'));
      if (allow) {
        const id = `CPY-${String(filings.length + 1).padStart(4, '0')}`;
        await step('file_claim', `bank: "${bank}", amount: ${amount / 100}`, `accepted by the grievance desk · claim ${id}`);
        filings.push({ id, file, file_sha256: sha, as_of: today(), bank, amount, claims: rows.map(o => ({ ref: o.ref, row: o.row, due: o.due, received: o.received })), recorded_at: new Date().toISOString() });
        save(); n += 1; total += amount;
        line(`✓ Filed with ${bank}'s grievance desk · claim ${id}`, 'ok');
        fx()?.celebrate();
        await email(id, bank, amount, rows);
      } else line(`✗ Not filed with ${bank}. You can still send the letter yourself.`, 'err');
      next(i + 1);
    };
    yes.onclick = () => done(true); no.onclick = () => done(false);
    const row = h('div', 'actions'); row.append(yes, no); card.append(row);
    box.append(card);
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };
  (async () => {
    const rowsIn = reg.trim().split('\n').length - 1;
    await step('read_register', `file: "${file}"`, `${rowsIn} payment${rowsIn === 1 ? '' : 's'} from ${sources.length} source${sources.length === 1 ? '' : 's'}`);
    await step('scan', `as_of: "${today()}"`, `${owed.length} owed to you, ${s.not_ours.length} owed to someone else, ${s.flags.filter(f => f.left_out).length} flagged · rule engine, not the model`, 520);
    // The agent: a model on the TrueFoundry AI Gateway reads the engine's findings through tools and puts each
    // claim up for approval. Where it is not reachable (local static copy, offline) the same steps run without it.
    const hold = h('div'); hold.append(h('span', 't', '▸ agent'), h('span', 'k', '(model on the TrueFoundry AI Gateway, thinking…)')); trace.append(hold);
    let agent: { model: string; ms: number; steps: { tool: string; args: Record<string, unknown>; result: unknown }[]; proposals: { bank: string; reason: string }[]; summary: string; usage: { prompt_tokens: number; completion_tokens: number } } | null = null;
    try {
      const r = await post('/api/agent', { as_of: today(), not_ours: s.not_ours.length, flags: s.flags.filter(f => f.left_out).length, claims: owed.map(o => ({ bank: o.bank, ref: o.ref, rule: RULE_CARD.laws[o.law].name, clause: o.clause, days_late: o.days_late, due_inr: o.due / 100 })) });
      if (r.ok) agent = await r.json();
    } catch { /* offline */ }
    hold.remove();
    if (agent && agent.proposals?.length) {
      const d = h('div'); d.append(h('span', 't', `▸ agent`), h('span', 'k', `(${agent.model.split('/').pop()} via TrueFoundry AI Gateway · ${(agent.ms / 1000).toFixed(1)} s · ${agent.usage.prompt_tokens + agent.usage.completion_tokens} tokens)`)); trace.append(d);
      for (const st of agent.steps) {
        const a = st.tool === 'propose_filing' ? `bank: "${String(st.args.bank)}"` : st.tool === 'finish' ? '' : '';
        const res = st.result as Record<string, unknown>;
        await step(`  ${st.tool}`, a, st.tool === 'read_findings' ? `${res.banks} bank${res.banks === 1 ? '' : 's'} owe you · ${res.owed_to_someone_else} owed to someone else · ${res.flagged} flagged` : st.tool === 'propose_filing' ? (res.ok ? `₹${Number(res.amount_inr).toLocaleString('en-IN')} from the engine · waiting for your Allow` : String(res.error)) : 'done', 200);
      }
      for (const p of agent.proposals) reasons.set(p.bank, p.reason);
      // Only what the agent proposed and the engine owes; anything it skipped is still listed after.
      banks = [...agent.proposals.map(p => p.bank).filter(b => banks.includes(b)), ...banks.filter(b => !agent!.proposals.some(p => p.bank === b))];
      if (agent.summary) line(`Copey: ${agent.summary}`, 'agent-say');
    } else {
      await step('group_by_bank', '', banks.map(b => `${b} ${inr(owed.filter(o => o.bank === b).reduce((a, o) => a + o.due, 0))}`).join(' · '));
    }
    next(0);
  })();
}

/** After filing: the report to keep, and the tracker. */
function nextSteps(): HTMLElement {
  const row = h('div', 'acts-row');
  const rep = h('button', 'btn', 'Open claim report');
  rep.onclick = openReport;
  const tr = h('button', 'btn alt', 'See the tracker');
  tr.onclick = () => $('tracker').scrollIntoView({ behavior: 'smooth', block: 'center' });
  row.append(rep, tr);
  return row;
}

const esc = (t: string) => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

/** A printable report of every claim filed from this device: totals, each claim's rule and sum, and its letter. */
function openReport() {
  const s = audit();
  const rows = typeof s === 'string' ? [] : s.ours;
  const byRef = new Map(rows.map(o => [`${o.bank}\u0000${o.ref}`, o]));
  const total = filings.reduce((a, f) => a + f.amount, 0);
  const body = filings.map(f => {
    const claims = f.claims.map(c => byRef.get(`${f.bank}\u0000${c.ref}`)).filter((o): o is OursRow => !!o);
    const opens = new Date(Date.parse(f.as_of) + 30 * 86400000).toISOString().slice(0, 10);
    return `<section><header><div><small>${esc(f.id)} · filed ${esc(f.as_of)}</small><h2>${esc(f.bank)}</h2></div><b>${inr(f.amount)}</b></header>
      <table><tr><th>Payment</th><th>Rule</th><th>Dates</th><th>Sum</th></tr>${claims.map(o => `<tr><td>${esc(o.ref)}</td><td>${esc(RULE_CARD.laws[o.law].name)}<br><small>${esc(o.clause)} · ${esc(RULE_CARD.laws[o.law].id.split(',')[0])}</small></td><td>started ${esc(o.date)}<br>deadline ${esc(o.deadline)}<br>${o.days_late} days late</td><td>${inr(o.due)}<br><small>${o.days_late} × ${inr(o.per_day)}${o.received ? `, less ${inr(o.received)} paid` : ''}</small></td></tr>`).join('')}</table>
      <p class="next">The bank has 30 days. Not paid by ${esc(opens)}? Take it to the RBI Ombudsman, free, at https://cms.rbi.org.in.</p>
      ${claims.map(o => `<pre>${esc(letter(kindOf(o), f.as_of, o, whoFor(f.bank)))}</pre>`).join('')}</section>`;
  }).join('');
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Copeybara claim report</title><style>
  body{font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;color:#12281e;background:#f4f8f3;margin:0;padding:32px 18px}main{max-width:820px;margin:0 auto}
  .top{background:linear-gradient(170deg,#173d2a,#0b1a12);color:#fff;border-radius:22px;padding:24px 26px;display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap}
  .top small{color:#c4fa4f;letter-spacing:.17em;text-transform:uppercase;font-size:11px;font-weight:700}.top h1{margin:6px 0 0;font-size:30px;letter-spacing:-.04em}.top b{font-size:40px;color:#c4fa4f;letter-spacing:-.05em}
  section{background:#fff;border:1px solid #dae7db;border-radius:20px;padding:20px;margin-top:16px}header,table,.next,pre{break-inside:avoid}header{display:flex;justify-content:space-between;align-items:baseline}header h2{margin:2px 0 8px;font-size:20px}header b{font-size:22px;color:#15553a}
  small{color:#476455}table{width:100%;border-collapse:collapse;font-size:13.5px}th{text-align:left;color:#476455;font-weight:600;border-bottom:1px solid #dae7db;padding:6px}td{border-bottom:1px solid #eef3ed;padding:8px 6px;vertical-align:top}
  pre{white-space:pre-wrap;font:12.5px/1.55 ui-monospace,Menlo,monospace;background:#fbfdfa;border:1px solid #dae7db;border-radius:12px;padding:12px;margin:12px 0 0}.next{background:#fcf3e3;color:#865119;border-radius:12px;padding:8px 12px;font-size:13.5px}
  .bar{display:flex;gap:8px;margin:14px 0}.bar button{font:inherit;font-weight:650;border:0;border-radius:999px;padding:10px 18px;background:#15553a;color:#fff;cursor:pointer}
  footer{color:#476455;font-size:12px;margin-top:18px}.who{color:#cfe0d4;font-size:14px;margin-top:4px}@page{size:A4;margin:0}@media print{body{background:#fff;padding:14mm 12mm}.bar{display:none}.top,section,.next{-webkit-print-color-adjust:exact;print-color-adjust:exact}section{border-color:#dae7db}}
  </style></head><body><main><div class="top"><div><small>Copeybara claim report</small><h1>${filings.length} claim${filings.length === 1 ? '' : 's'} on ${new Set(filings.map(f => f.bank)).size} bank${new Set(filings.map(f => f.bank)).size === 1 ? '' : 's'}</h1>${me().name ? `<div class="who">For ${esc(me().name)}${me().email ? ` · ${esc(me().email)}` : ''} · ${esc(today())}</div>` : ''}</div><b>${inr(total)}</b></div>
  <div class="bar"><button onclick="print()">Save as PDF</button></div>${body}
  <footer>Every sum was worked out by Copeybara's rule engine from the rows cited. Demo: claims go to a mock grievance desk and sample data is synthetic. Not legal advice. Made ${esc(new Date().toLocaleString('en-IN'))}.</footer></main></body></html>`;
  const w = window.open(URL.createObjectURL(new Blob([html], { type: 'text/html' })), '_blank');
  if (!w) alert('Allow pop-ups for this site to open the report.');
}

async function fileAll() {
  if (!server) return fileHere();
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
  streamRun(j.id, box, () => {
    filed = [...new Set([...filed, uj.file])]; save(); renderTracker();
    const row = h('div', 'acts-row');
    const desk = h('a', 'btn', 'Open the claims desk') as HTMLAnchorElement; desk.href = '/desk/'; desk.target = '_blank';
    const tr = h('button', 'btn alt', 'See the tracker'); tr.onclick = () => $('tracker').scrollIntoView({ behavior: 'smooth', block: 'center' });
    row.append(desk, tr); box.append(row);
  });
}

const STAGES = ['Filed', 'Bank has 30 days', 'Ombudsman open', 'Paid'];
async function renderTracker() {
  $('later-w').hidden = !(server ? filed.length : filings.length);
  if (!server) return renderLocalTracker();
  const box = $('tracker');
  const later: { file: string; as_of: string | null } | null = JSON.parse(store.get('copeybara.later') ?? 'null');
  const target = later?.file ?? filed.at(-1);
  if (!target) { box.replaceChildren(h('p', 'hint', 'Nothing filed yet. File your claims above and they will be tracked here until they are paid.')); return; }
  // The register filed today is read as of today; a newer statement is read as of its own latest date.
  const asOf = later ? later.as_of : today();
  const r = await fetch(`/api/followup?file=${encodeURIComponent(target)}${asOf ? `&as_of=${asOf}` : ''}`);
  const f = await r.json();
  if (f.stop || !r.ok) { box.replaceChildren(h('p', 'err', f.stop ?? f.error)); return; }
  drawTracker(f, !!later);
}

/** The hosted site's tracker: the filings on this device, read against today's records or a newer statement. */
function renderLocalTracker() {
  const box = $('tracker');
  if (!filings.length) { box.replaceChildren(h('p', 'hint', 'Nothing filed yet. File your claims above and they will be tracked here until they are paid.')); return; }
  const later: { csv: string; as_of: string } | null = JSON.parse(store.get('copeybara.laterLocal') ?? 'null');
  try { drawTracker(followUp(filings, scan(tableFrom('my-money.csv', later?.csv ?? register()), later?.as_of ?? today())), !!later); } catch (e) {
    box.replaceChildren(h('p', 'err', e instanceof StopError ? e.message : 'These records could not be read.'));
  }
}

function drawTracker(f: FollowUp, later: boolean) {
  const box = $('tracker');
  const cases = f.cases ?? [];
  if (!cases.length) { box.replaceChildren(h('p', 'hint', 'No filed claim matches these records yet.')); return; }
  const head = h('p', 'hint', `As of ${f.as_of}${later ? ', read from your newer statement' : ''}: ${inr(f.totals.paid_since)} paid since filing, ${inr(f.totals.due_now)} still owed.`);
  box.replaceChildren(head, ...cases.map(c => {
    const step = c.stage === 'CLOSED' ? 3 : c.stage === 'ESCALATE' || c.stage === 'LAPSED' ? 2 : 1;
    const card = h('div', `case ${c.stage.toLowerCase()}`);
    const top = h('div', 'bt'); top.append(h('b', '', c.bank), h('span', 'amt', c.stage === 'CLOSED' ? 'Paid' : `${inr(c.due_now)} owed`));
    const bar = h('ol', 'steps');
    STAGES.forEach((t, i) => bar.append(h('li', i < step ? 'done' : i === step ? 'now' : '', t)));
    card.append(top, bar, h('p', '', `Filed ${c.filed_on} (${c.filings.join(', ')}) · claimed ${inr(c.claimed)} · paid since ${inr(c.paid_since)}. ${c.stage === 'WAITING' ? `Ombudsman route opens ${c.opens}.` : c.stage === 'ESCALATE' ? `Take it to the RBI Ombudsman, free, at cms.rbi.org.in by ${c.last_day}.` : c.stage === 'LAPSED' ? 'The Ombudsman window has passed.' : 'Closed.'}`));
    return card;
  }));
}

async function newerStatement(text: string) {
  // A later statement read against what was filed: the same refs, so the follow-up sees what each bank has paid since.
  // Which bank it is from: the filed bank whose payments it mentions, else the bank of the first filing.
  const note = (t: string, cls = 'hint') => { $('later-note').className = cls; $('later-note').textContent = t; $('later-note').hidden = false; };
  let r;
  try { r = importStatement(text, 'BANK'); } catch (e) { note((e as Error).message, 'err'); fx()?.play('low'); return; }
  const refs = new Set(r.pairs.map(p => p.ref));
  const fl = server ? [] : filings;
  const bank = fl.find(f => f.claims.some(c => refs.has(c.ref) || refs.has(c.ref.replace(/^S/, ''))))?.bank
    ?? sources.find(s => s.type === 'statement')?.label.split(' · ')[0] ?? fl[0]?.bank ?? 'BANK';
  r = importStatement(text, bank);
  // Keep every other source; drop the old lines of this bank so the newer statement replaces them.
  const keep = sources.filter(s => norm(s.label.split(/ · | XX/)[0]) !== norm(bank)).map(s => s.rows);
  const rows = [...r.csv.split('\n').slice(1).filter(Boolean), ...keep];
  note(`Read ${r.lines} lines from ${bank}, up to ${r.last_date ?? 'today'}.`);
  if (!server) {
    store.set('copeybara.laterLocal', JSON.stringify({ csv: `${HEADER}\n${rows.join('\n')}\n`, as_of: r.last_date ?? today() }));
    renderTracker();
    $('tracker').scrollIntoView({ behavior: 'smooth', block: 'center' });
    const f = (() => { try { return followUp(filings, scan(tableFrom('later.csv', `${HEADER}\n${rows.join('\n')}\n`), r.last_date ?? today())); } catch { return null; } })();
    if (f && f.totals.paid_since > 0) fx()?.celebrate();
    return;
  }
  const name = `me-later-${Date.now().toString(36)}.csv`;
  const up = await post('/api/inputs', { name, text: `${HEADER}\n${rows.join('\n')}\n` });
  const j = await up.json();
  if (!up.ok) { note(j.error, 'err'); return; }
  store.set('copeybara.later', JSON.stringify({ file: j.file, as_of: r.last_date }));
  renderTracker();
}

function readFile(input: HTMLInputElement, then: (text: string) => void) {
  const f = input.files?.[0];
  if (!f) return;
  input.value = '';
  f.text().then(then).catch(e => alert((e as Error).message));
}

/** The Account Aggregator consent journey, against the sandbox account: bank and mobile, OTP, consent, fetch. */
function aaFlow() {
  const show = (n: number) => { for (let i = 1; i <= 4; i++) $(`aa-${i}`).hidden = i !== n; if (n === 3) consent(); };
  // The bank's reply is a test account made out to this person at the bank they picked: their name as holder,
  // an account number of their own (from their email), the same ReBIT schema a live AA fetch returns.
  const bank = () => $<HTMLSelectElement>('aa-bank').value;
  const masked = () => `XXXXXXXX${(parseInt(fingerprint(`${me().email || $<HTMLInputElement>('aa-email').value}|${bank()}`).slice(0, 6), 16) % 9000 + 1000)}`;
  const consent = () => { $('aa-holder').textContent = me().name || 'You'; $('aa-acct').textContent = `${bank()} savings ${masked()}`; };
  const reply = () => {
    const d = JSON.parse(JSON.stringify(aaSandbox));
    const o = d.body[0].fiObjects[0];
    o.maskedAccNumber = masked();
    if (me().name) o.Profile.Holders.Holder[0].name = me().name;
    d.body[0].fipId = `${bank().replace(/\W+/g, '-').toUpperCase()}-FIP`;
    return JSON.stringify(d);
  };
  // A real one-time code by email on the hosted site (docs/api/otp.js, Resend). Where that endpoint is missing
  // (the local server, a plain static copy) the step says so and takes any 6 digits.
  let token: string | null = null, sandbox = false;
  const why = (id: string, t: string) => { $(id).textContent = t; $(id).hidden = !t; if (t) fx()?.play('low'); };
  const send = async () => {
    const email = $<HTMLInputElement>('aa-email').value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { why('aa-why', 'Enter your email address.'); $('aa-email').focus(); return; }
    why('aa-why', ''); $('aa-otp').setAttribute('disabled', ''); $('aa-otp').textContent = 'Sending…';
    try {
      const r = await post('/api/otp', { action: 'send', email });
      const j = r.headers.get('content-type')?.includes('json') ? await r.json() : null;
      if (r.ok && j?.token) { token = j.token; sandbox = false; $('aa-sent').textContent = `Code sent to ${email}. Check your inbox (and spam). It expires in 10 minutes.`; }
      else if (j?.error && r.status !== 404 && r.status !== 503) { why('aa-why', j.error); return; }
      else { sandbox = true; $('aa-sent').textContent = 'Email codes need the hosted site. Here, any 6 digits will do.'; }
      show(2); $<HTMLInputElement>('aa-code').focus();
    } catch { sandbox = true; $('aa-sent').textContent = 'Offline: any 6 digits will do.'; show(2); }
    finally { $('aa-otp').removeAttribute('disabled'); $('aa-otp').textContent = 'Send code'; }
  };
  $('aa-otp').onclick = send;
  // A demo code works everywhere: it fills a code, marks the step as sandbox, and Verify takes it to the consent.
  const demo = () => { sandbox = true; $<HTMLInputElement>('aa-code').value = '246810'; $('aa-sent').textContent = 'Demo code 246810 filled in. Tap Verify.'; why('aa-why', ''); why('aa-why2', ''); show(2); $('aa-verify').focus(); };
  $('aa-demo1').onclick = demo; $('aa-demo2').onclick = demo;
  $('aa-email').onkeydown = e => { if ((e as KeyboardEvent).key === 'Enter') send(); };
  $('aa-back').onclick = () => { show(1); $<HTMLInputElement>('aa-code').value = ''; why('aa-why2', ''); };
  const verify = async () => {
    const code = $<HTMLInputElement>('aa-code').value.trim();
    if (!/^\d{6}$/.test(code)) { why('aa-why2', 'Enter the 6-digit code.'); $('aa-code').focus(); return; }
    if (!sandbox) {
      $('aa-verify').setAttribute('disabled', '');
      try {
        const r = await post('/api/otp', { action: 'verify', token, code });
        const j = await r.json();
        if (!j.ok) { why('aa-why2', j.error ?? 'That code is not right.'); return; }
      } catch { why('aa-why2', 'Could not check the code. Try again.'); return; } finally { $('aa-verify').removeAttribute('disabled'); }
    }
    why('aa-why2', ''); fx()?.play('tick'); show(3);
  };
  $('aa-verify').onclick = verify;
  $('aa-code').onkeydown = e => { if ((e as KeyboardEvent).key === 'Enter') verify(); };
  $('aa-deny').onclick = () => { show(1); $<HTMLInputElement>('aa-code').value = ''; };
  $('aa-allow').onclick = () => {
    show(4);
    const list = $('aa-4');
    const steps = ['Consent approved', `Statement requested from ${bank()}`, `Account ${masked()} received${me().name ? `, holder ${me().name}` : ''}`, 'Read on this device and checked against the RBI rule card'];
    list.replaceChildren();
    steps.forEach((t, i) => setTimeout(() => {
      list.lastElementChild?.classList.add('done');
      list.append(h('li', '', t));
      fx()?.play('tick');
      if (i === steps.length - 1) setTimeout(() => {
        list.lastElementChild?.classList.add('done');
        addAa(reply(), bank(), 'Account Aggregator, test account');
        setTimeout(() => {
          const done = h('div', 'aa-done', `✓ ${bank()} ${masked()} connected. Copey checks it again every month.`);
          const again = h('button', 'link', 'Connect another bank'); again.onclick = () => { done.remove(); again.remove(); show(1); $<HTMLInputElement>('aa-code').value = ''; };
          $('aa-4').hidden = true; $('aa-flow').append(done, again);
          document.querySelector('#found')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 900);
      }, 600);
    }, i * 550));
  };
}

/** The guided demo: every way in, one after another, with a caption for each, then the filing is left to the visitor. */
let demoRunning = false;
async function runDemo() {
  if (demoRunning) return;
  demoRunning = true; $('demo').setAttribute('disabled', '');
  try { await demoSteps(); } finally { demoRunning = false; $('demo').removeAttribute('disabled'); }
}
async function demoSteps() {
  const cap = $('demo-cap');
  if (!me().name) { store.set('copeybara.me', JSON.stringify({ ...me(), name: 'Priya Sharma' })); $<HTMLInputElement>('me-name').value = 'Priya Sharma'; }
  const wait = (ms: number) => new Promise(r => setTimeout(r, ms));
  const say = (t: string) => { cap.textContent = t; cap.hidden = false; cap.classList.remove('pop'); void cap.offsetWidth; cap.classList.add('pop'); };
  sources = []; filings = []; filed = []; $('run').replaceChildren(); save(); render();
  $('connect').scrollIntoView({ behavior: 'smooth', block: 'start' });
  const open = (id: string) => { for (const p of document.querySelectorAll<HTMLElement>('.panel')) p.hidden = p.id !== id; for (const x of document.querySelectorAll<HTMLElement>('.tile')) x.classList.toggle('on', x.dataset.open === id); };
  say('1 of 4 · Account Aggregator: consent approved, SBI sends the statement'); open('p-aa'); await wait(1400);
  addAa(JSON.stringify(aaSandbox), 'SBI', 'Account Aggregator, sandbox'); await wait(1800);
  say('2 of 4 · A bank statement: HDFC, downloaded from net banking'); open('p-st'); await wait(1200);
  addStatement(sampleStatement, 'HDFC Bank', 'sample statement, Nov to Dec 2026'); await wait(1800);
  say('3 of 4 · Email: Axis Bank alerts, read for debits that came back late'); open('p-mail'); await wait(1200);
  addMail(demoInbox, undefined, 'demo inbox'); await wait(1800);
  say('4 of 4 · A loan closed 52 days ago, papers back only last week'); open('p-docs'); await wait(1200);
  const t = new Date(today()); const ago = (d: number) => { const x = new Date(t); x.setDate(x.getDate() - d); return x.toISOString().slice(0, 10); };
  addCase('loan', 'Bajaj Finance', ago(52), ago(6), false, 'P400PLN81726354'); await wait(1600);
  open('');
  say('Your turn: file the claims. Each one waits for your Allow.');
  $('file-go').classList.add('nudge');
  $('file').scrollIntoView({ behavior: 'smooth', block: 'center' });
  $('file-go').addEventListener('click', () => { $('file-go').classList.remove('nudge'); cap.hidden = true; }, { once: true });
}

function init() {
  // The name typed here is the bank every claim and letter from this statement is addressed to.
  const bankName = (fallback: string) => $<HTMLInputElement>('st-bank').value.trim().replace(/\s+/g, ' ') || fallback;
  $('st-file').onchange = e => readFile(e.target as HTMLInputElement, t => {
    if (!$<HTMLInputElement>('st-bank').value.trim()) { $('st-bank').classList.add('bad'); $('st-bank').focus(); fx()?.play('low'); $('st-bank-why').hidden = false; return; }
    try { addStatement(t, bankName('My bank'), 'uploaded statement', $<HTMLInputElement>('st-acct').value.trim()); } catch (err) { alert((err as Error).message); }
  });
  $('st-bank').oninput = () => { $('st-bank').classList.remove('bad'); $('st-bank-why').hidden = true; };
  $('st-sample').onclick = () => addStatement(sampleStatement, bankName('HDFC Bank'), 'sample statement, Nov to Dec 2026', $<HTMLInputElement>('st-acct').value.trim() || '50100412345678');
  $<HTMLFormElement>('loan').onsubmit = e => { e.preventDefault(); if (!datesOk('ln-date', 'ln-done', $<HTMLInputElement>('ln-open').checked)) return; const v = (id: string) => $<HTMLInputElement>(id).value.trim(); addCase('loan', v('ln-bank'), v('ln-date'), $<HTMLInputElement>('ln-open').checked ? '' : v('ln-done'), $<HTMLInputElement>('ln-lost').checked, v('ln-acct')); };
  $<HTMLFormElement>('fail').onsubmit = e => { e.preventDefault(); if (!datesOk('fp-date', 'fp-done', $<HTMLInputElement>('fp-open').checked)) return; const v = (id: string) => $<HTMLInputElement>(id).value.trim(); addFailed(v('fp-bank'), $<HTMLSelectElement>('fp-what').value, v('fp-amt'), v('fp-date'), $<HTMLInputElement>('fp-open').checked ? '' : v('fp-done')); };
  $<HTMLFormElement>('card').onsubmit = e => { e.preventDefault(); if (!datesOk('cc-date', 'cc-done', $<HTMLInputElement>('cc-open').checked)) return; const v = (id: string) => $<HTMLInputElement>(id).value.trim(); addCase('card', v('cc-bank'), v('cc-date'), $<HTMLInputElement>('cc-open').checked ? '' : v('cc-done'), false, v('cc-acct')); };
  for (const t of document.querySelectorAll<HTMLButtonElement>('.tile')) t.onclick = () => {
    const id = t.dataset.open!, open = !$(id).hidden;
    for (const p of document.querySelectorAll<HTMLElement>('.panel')) p.hidden = true;
    for (const x of document.querySelectorAll('.tile')) x.classList.remove('on');
    if (!open) { $(id).hidden = false; t.classList.add('on'); }
  };
  // Name and email, kept on this device: they sign the letters and receive the copies.
  const mine = me();
  $<HTMLInputElement>('me-name').value = mine.name; $<HTMLInputElement>('me-email').value = mine.email;
  if (mine.email) $<HTMLInputElement>('aa-email').value = mine.email;
  const keep = () => { store.set('copeybara.me', JSON.stringify({ name: $<HTMLInputElement>('me-name').value.trim(), email: $<HTMLInputElement>('me-email').value.trim() })); render(); };
  $('me-name').onchange = keep; $('me-email').onchange = () => { keep(); if (!$<HTMLInputElement>('aa-email').value) $<HTMLInputElement>('aa-email').value = me().email; };
  aaFlow();
  mailFlow();
  // Worked examples, dated back from today so each one is late now.
  const ago = (d: number) => { const t = new Date(today()); t.setDate(t.getDate() - d); return t.toISOString().slice(0, 10); };
  const EXAMPLES: Record<string, [string, string][]> = {
    fail: [['fp-bank', 'Canara Bank'], ['fp-amt', '5000'], ['fp-date', ago(19)]],
    loan: [['ln-bank', 'Bajaj Finance'], ['ln-acct', 'P400PLN81726354'], ['ln-date', ago(52)], ['ln-done', ago(6)]],
    credit: [['cr-bank', 'CIBIL'], ['cr-acct', 'DSP2611048823'], ['cr-date', ago(45)]],
    card: [['cc-bank', 'Axis Bank'], ['cc-acct', '4417'], ['cc-date', ago(20)], ['cc-done', ago(3)]],
  };
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-example]')) b.onclick = () => {
    const k = b.dataset.example!;
    for (const [id, v] of EXAMPLES[k]) { const el = $<HTMLInputElement>(id); el.value = v; el.setCustomValidity(''); }
    if (k === 'credit') $<HTMLInputElement>('cr-open').checked = true;
    if (k === 'fail') $<HTMLInputElement>('fp-open').checked = true;
  };
  for (const id of ['fp-date', 'fp-done', 'ln-date', 'ln-done', 'cr-date', 'cr-done', 'cc-date', 'cc-done']) { const el = $<HTMLInputElement>(id); el.min = '2015-01-01'; el.max = today(); el.oninput = () => el.setCustomValidity(''); }
  $('aa-file').onchange = e => readFile(e.target as HTMLInputElement, t => { try { addAa(t, 'My bank', 'Account Aggregator file'); } catch (err) { alert((err as Error).message); } });
  $<HTMLFormElement>('credit').onsubmit = e => { e.preventDefault(); if (!datesOk('cr-date', 'cr-done', $<HTMLInputElement>('cr-open').checked)) return; const v = (id: string) => $<HTMLInputElement>(id).value.trim(); addCase('credit', v('cr-bank'), v('cr-date'), $<HTMLInputElement>('cr-open').checked ? '' : v('cr-done'), false, v('cr-acct')); };
  $('file-go').onclick = fileAll;
  $('demo').onclick = () => { runDemo(); };
  if (new URLSearchParams(location.search).has('demo')) setTimeout(runDemo, 600);
  $('later-file').onchange = e => readFile(e.target as HTMLInputElement, newerStatement);
  $('later-sample').onclick = () => newerStatement(laterStatement);
  $('reset').onclick = () => { sources = []; filed = []; filings = []; $('run').replaceChildren(); try { localStorage.removeItem('copeybara.later'); localStorage.removeItem('copeybara.laterLocal'); } catch { /* */ } save(); render(); };
  // Served by the app at /me the quick check is /check; on a static host it is the sibling folder.
  $<HTMLAnchorElement>('quick').href = location.pathname.endsWith('/') ? '../check/' : '/check';
  fetch('/api/status').then(r => (r.ok ? r.json() : null)).then(s => { server = s && 'max_rows' in s ? { model: s.model } : null; render(); }).catch(() => render());
  render();
}

init();
