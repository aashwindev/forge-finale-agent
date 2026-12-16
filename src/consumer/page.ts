import { METHODS, checkCase, grievanceEmail, mailtoFor, type CaseInput, type Kind, type Verdict } from './check.ts';
import { h, post, streamRun } from './runview.ts';

// The phone page. Bundled for the browser by scripts/build-check.ts into web/assets/consumer.js, so the verdict is
// worked out on the phone by the same rule engine as a full audit. When the page is served by `npm run web`, it can
// also hand the case to the agent: a real TrueForge run whose claim waits for a person to allow it.

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const today = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };

interface KindView { kind: Kind; icon: string; title: string; sub: string; bank: string; start: string; done: string; amount?: boolean; method?: 'RECEIVED' | 'SENT' | 'SHOP'; lost?: boolean }
const KINDS: KindView[] = [
  { kind: 'ATM', icon: '🏧', title: 'ATM took money, no cash', sub: 'Account debited, cash not given', bank: 'Your bank', start: 'Date of the failed withdrawal', done: 'Date the money came back', amount: true },
  { kind: 'RECEIVED', icon: '📥', title: 'Money due to me came late', sub: 'UPI, IMPS, salary, refund, subsidy', bank: 'Your bank', start: 'Date the sender was debited', done: 'Date it reached your account', amount: true, method: 'RECEIVED' },
  { kind: 'MANDATE', icon: '🔁', title: 'Auto-debit after I cancelled it', sub: 'EMI or subscription mandate revoked', bank: 'Your bank', start: 'Date of the debit', done: 'Date the money came back', amount: true },
  { kind: 'PROPERTY', icon: '🏠', title: 'Loan closed, papers not back', sub: 'Home, car, gold or business loan', bank: 'Lender', start: 'Date the loan was fully repaid', done: 'Date the papers were returned', amount: false, lost: true },
  { kind: 'CREDIT', icon: '📊', title: 'Credit report still wrong', sub: 'CIBIL, Experian, Equifax or CRIF', bank: 'Who you complained to', start: 'Date you filed the complaint', done: 'Date it was corrected', amount: false },
  { kind: 'CARD', icon: '💳', title: 'Credit card not closed', sub: 'Asked to close it, dues paid', bank: 'Card issuer', start: 'Date you asked (or cleared dues, if later)', done: 'Date it was closed', amount: false },
  { kind: 'SENT', icon: '📤', title: 'Money I sent failed', sub: 'UPI or IMPS to a person', bank: 'Your bank', start: 'Date of the payment', done: 'Date the money came back', amount: true, method: 'SENT' },
  { kind: 'SHOP', icon: '🛒', title: 'Payment at a shop failed', sub: 'Card, UPI or wallet at a merchant', bank: 'Your bank', start: 'Date of the payment', done: 'Date the money came back', amount: true, method: 'SHOP' },
];

let current: KindView = KINDS[0];
let verdict: Verdict | null = null;
let server = false;

function pick(k: KindView) {
  current = k;
  document.querySelectorAll('.kind').forEach(b => b.classList.toggle('on', (b as HTMLElement).dataset.kind === k.kind));
  $('f-bank-l').textContent = k.bank;
  $('f-date-l').textContent = k.start;
  $('f-resolved-l').textContent = k.done;
  $('f-amount-w').hidden = !k.amount;
  $('f-lost-w').hidden = !k.lost;
  const m = $<HTMLSelectElement>('f-method');
  $('f-method-w').hidden = !k.method;
  m.replaceChildren(...(k.method ? METHODS[k.method] : []).map(x => { const o = h('option', '', x.label) as HTMLOptionElement; o.value = x.channel; return o; }));
  $('form').hidden = false;
  $('result').hidden = true;
  $('form').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function input(): CaseInput {
  const v = (id: string) => $<HTMLInputElement>(id).value.trim();
  return {
    kind: current.kind, method: current.method ? v('f-method') : undefined, bank: v('f-bank'), date: v('f-date'),
    resolved: $<HTMLInputElement>('f-open').checked ? '' : v('f-resolved'), amount: current.amount ? v('f-amount') : '', paid: v('f-paid'),
    lost: current.lost ? $<HTMLInputElement>('f-lost').checked : false, today: v('f-today') || today(),
  };
}

function show(v: Verdict) {
  // The engine writes rupees as "Rs 600"; the phone shows the symbol. The letter keeps the engine's text.
  v = { ...v, headline: v.headline.replace(/Rs /g, '₹'), lines: v.lines.map(l => l.replace(/Rs /g, '₹')) };
  verdict = v;
  const box = $('result');
  box.hidden = false;
  // `is-` keeps the outcome apart from other classes on the page (`.check` is the checkbox row).
  box.className = `result is-${v.outcome.toLowerCase()}`;
  const parts: HTMLElement[] = [h('div', 'tag', v.outcome === 'OWED' ? 'The law says you are owed' : v.outcome === 'NOT_YOURS' ? 'Checked' : v.outcome === 'NOTHING_YET' ? 'Checked' : 'One more thing'), h('h2', '', v.headline)];
  if (v.outcome === 'OWED' && v.open) parts.push(h('div', 'tick', `+₹${(v.per_day / 100).toLocaleString('en-IN')} every day it stays unresolved`));
  const ul = h('ul');
  for (const l of v.lines) ul.append(h('li', '', l));
  parts.push(ul);
  if (v.clause) parts.push(h('p', 'law', `${v.law ? v.law + ' · ' : ''}${v.clause}`));
  if (v.letter) {
    const pre = h('pre', 'letter', v.letter);
    const row = h('div', 'actions');
    const copy = h('button', 'btn', 'Copy the letter');
    copy.onclick = async () => { try { await navigator.clipboard.writeText(v.letter!); copy.textContent = 'Copied'; } catch { selectText(pre); } };
    row.append(copy);
    if ('share' in navigator) { const sh = h('button', 'btn alt', 'Share'); sh.onclick = () => navigator.share({ title: 'Compensation claim', text: v.letter! }).catch(() => {}); row.append(sh); }
    // WhatsApp takes a short message: the finding and where to check it, not the whole letter.
    const wa = h('a', 'btn alt', 'WhatsApp') as HTMLAnchorElement;
    wa.href = `https://api.whatsapp.com/send?text=${encodeURIComponent(`${v.headline}${v.clause ? ` (${v.law ? v.law + ', ' : ''}${v.clause})` : ''}. Checked with Copeybara: https://copey-claims.vercel.app/check`)}`; wa.target = '_blank'; wa.rel = 'noopener';
    const bank = /^To: The Grievance Redressal Officer, (.*)$/m.exec(v.letter)?.[1] ?? '';
    const mail = h('a', 'btn alt', grievanceEmail(bank) ? `Email ${bank}` : 'Email it') as HTMLAnchorElement;
    mail.href = mailtoFor(bank, v.letter);
    row.append(mail, wa);
    parts.push(h('h3', '', 'Your claim letter, ready to send'), pre, row);
    if (v.escalate) {
      const esc = h('p', 'esc');
      esc.append(`Not paid in 30 days? From ${v.escalate.opens} you can take it to the RBI Ombudsman, free, until ${v.escalate.last_day}: `);
      const a = h('a', '', v.escalate.url) as HTMLAnchorElement; a.href = v.escalate.url; a.target = '_blank'; a.rel = 'noopener';
      esc.append(a);
      parts.push(esc);
    }
    if (server) {
      const go = h('button', 'btn agent', 'File it through Copeybara\'s agent');
      go.onclick = () => fileWithAgent(go);
      parts.push(h('h3', '', 'Or let the agent file it'), h('p', 'hint', 'Starts a real run on TrueForge. The claim waits for your approval before anything is filed.'), go, h('div', 'run'));
      (parts.at(-1) as HTMLElement).id = 'run';
    }
  }
  box.replaceChildren(...parts);
  box.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (v.outcome === 'OWED') setTimeout(() => fx()?.celebrate(), 350);
}

/** Motion and sound from /assets/fx.js, when it loaded. */
const fx = () => (window as any).fx as { play(n: string): void; celebrate(): void } | undefined;

/** What is wrong with the answers, field by field, before the engine sees them. Empty when they can be checked. */
function problems(): [string, string][] {
  const v = (id: string) => $<HTMLInputElement>(id).value.trim();
  const out: [string, string][] = [];
  const min = '2015-01-01', now = v('f-today') || today();
  const date = v('f-date'), done = $<HTMLInputElement>('f-open').checked ? '' : v('f-resolved');
  if (!v('f-bank')) out.push(['f-bank', `Enter ${current.bank === 'Your bank' ? 'your bank' : current.bank.toLowerCase()}.`]);
  if (!date) out.push(['f-date', `Pick the ${current.start.toLowerCase()}.`]);
  else if (date < min) out.push(['f-date', 'That is before 2015. Check the year.']);
  else if (date > now) out.push(['f-date', 'This date is in the future.']);
  if (!$<HTMLInputElement>('f-open').checked && !done) out.push(['f-resolved', 'Pick the date, or tick "Not put right yet".']);
  else if (done && done < min) out.push(['f-resolved', 'That is before 2015. Check the year.']);
  else if (done && date && done < date) out.push(['f-resolved', `This is before the ${current.start.toLowerCase()}. It has to come after.`]);
  else if (done && done > now) out.push(['f-resolved', 'This date is in the future.']);
  if (current.amount) {
    const a = v('f-amount');
    if (!a) out.push(['f-amount', 'Enter the amount.']);
    else if (!/^\d{1,9}(\.\d{1,2})?$/.test(a.replace(/,/g, '')) || Number(a.replace(/,/g, '')) <= 0) out.push(['f-amount', 'Enter rupees as a number, like 2000.']);
  }
  const paid = v('f-paid');
  if (paid && !/^\d{1,9}(\.\d{1,2})?$/.test(paid.replace(/,/g, ''))) out.push(['f-paid', 'Enter rupees as a number, or leave it blank.']);
  if (v('f-today') && v('f-today') < min) out.push(['f-today', 'Check the year.']);
  return out;
}

function showProblems(list: [string, string][]) {
  document.querySelectorAll('.bad').forEach(e => e.classList.remove('bad'));
  document.querySelectorAll('.why').forEach(e => e.remove());
  for (const [id, msg] of list) {
    const el = $(id);
    el.classList.add('bad');
    el.setAttribute('aria-invalid', 'true');
    el.insertAdjacentElement('afterend', h('div', 'why', msg));
  }
  if (list.length) { fx()?.play('low'); $(list[0][0]).focus(); }
}

function selectText(el: HTMLElement) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); }

async function fileWithAgent(btn: HTMLElement) {
  btn.setAttribute('disabled', '');
  const box = $('run');
  let r: Response;
  try { r = await post('/api/check/run', input()); } catch { box.append(h('p', 'err', 'The laptop running Copeybara cannot be reached.')); return; }
  const j = await r.json();
  if (!r.ok) { box.append(h('p', 'err', j.error ?? 'The run could not start.')); btn.removeAttribute('disabled'); return; }
  streamRun(j.id, box);
}

function init() {
  const grid = $('kinds');
  for (const k of KINDS) {
    const b = h('button', 'kind');
    b.dataset.kind = k.kind;
    b.append(h('span', 'ic', k.icon), h('b', '', k.title), h('small', '', k.sub));
    b.onclick = () => pick(k);
    grid.append(b);
  }
  $<HTMLInputElement>('f-today').value = today();
  $<HTMLInputElement>('f-open').onchange = e => { $<HTMLInputElement>('f-resolved').disabled = (e.target as HTMLInputElement).checked; showProblems([]); };
  // The browser's own picker stops at sensible years too.
  for (const id of ['f-date', 'f-resolved', 'f-today']) { $<HTMLInputElement>(id).min = '2015-01-01'; }
  for (const id of ['f-date', 'f-resolved']) $<HTMLInputElement>(id).max = today();
  $<HTMLFormElement>('form').noValidate = true;
  $('form').onsubmit = e => {
    e.preventDefault();
    const bad = problems();
    showProblems(bad);
    if (bad.length) { $('result').hidden = true; return; }
    show(checkCase(input()));
  };
  // Fix-as-you-go: a field's message clears once it is edited.
  $('form').addEventListener('input', e => { const el = e.target as HTMLElement; if (!el.classList.contains('bad')) return; el.classList.remove('bad'); el.removeAttribute('aria-invalid'); if (el.nextElementSibling?.classList.contains('why')) el.nextElementSibling.remove(); });
  // Served by `npm run web`: the agent can take the case. On a static host this request fails and the page stays a calculator.
  fetch('/api/status').then(r => (r.ok ? r.json() : null)).then(s => { server = !!s && 'max_rows' in s; }).catch(() => {});
}

init();
