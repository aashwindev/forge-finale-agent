// Where each filed claim stands against a later register. The server works out every amount, stage and date
// (src/copeybara/followup.ts); this page shows them.
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const rupees = paise => 'Rs ' + (paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const niceDate = iso => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const STAGE = {
  CLOSED: ['ok', 'Paid in full'],
  WAITING: ['', 'Waiting for the bank'],
  ESCALATE: ['no', 'Ombudsman route is open'],
  LAPSED: ['flag', 'Ombudsman window has passed'],
};
const LINE = { RECOVERED: ['ok', 'paid in full'], PART_PAID: ['part', 'part paid'], OUTSTANDING: ['no', 'not paid'], NOT_IN_REGISTER: ['flag', 'not in this register'] };

function next(c) {
  if (c.stage === 'CLOSED') return 'Nothing more to do. The receivable can be cleared when the credit is seen in the account.';
  if (c.stage === 'WAITING') return `The bank has until ${niceDate(c.opens)} (${c.days_left} day${c.days_left === 1 ? '' : 's'} left) before the Ombudsman route opens.`;
  if (c.stage === 'ESCALATE') return `The bank had 30 days and has not paid in full. The Ombudsman route has been open since ${niceDate(c.opens)}; the last day to use it is ${niceDate(c.last_day)} (${c.days_left} day${c.days_left === 1 ? '' : 's'} left).`;
  return `The last day for the Ombudsman route was ${niceDate(c.last_day)}. Take advice before relying on it.`;
}

function render(d) {
  const tiles = $('tiles'), cases = $('cases');
  tiles.replaceChildren(); cases.replaceChildren(); $('foot').textContent = '';
  if (d.stop) { cases.append(el('div', 'bd-stop', `This file cannot be read as a payment register: ${d.stop}.`)); return; }
  if (!d.filings) { cases.append(el('div', 'empty', 'Nothing has been filed yet. Run an audit and approve a claim first.')); return; }
  if (!d.cases.length) { cases.append(el('div', 'empty', `None of the ${d.filings} filing(s) on record is about a payment in this register.`)); return; }
  const tile = (v, k, cls) => { const t = el('div', 'sc-tile ' + (cls || '')); t.append(el('b', '', v), el('span', '', k)); tiles.append(t); };
  tile(rupees(d.totals.paid_since), `paid since filing, of ${rupees(d.totals.claimed)} claimed`, 'hot');
  tile(rupees(d.totals.due_now), `still owed as of ${niceDate(d.as_of)}`);
  tile(`${d.totals.closed} of ${d.cases.length}`, 'claims paid in full');
  tile(String(d.totals.to_escalate), 'ready for the Ombudsman');
  for (const c of d.cases) {
    const card = el('div', 'bd-card fu ' + c.stage.toLowerCase());
    const h = el('div', 'fu-head'); h.append(el('h3', '', c.bank), el('span', 'chip ' + STAGE[c.stage][0], STAGE[c.stage][1]), el('span', 'sp'), el('b', '', rupees(c.due_now) + ' owed now'));
    card.append(h);
    card.append(el('p', 'sub', `Filed ${niceDate(c.filed_on)} as ${c.filings.join(', ')} for ${rupees(c.claimed)} · ${rupees(c.paid_since)} paid since`));
    const track = el('div', 'fu-track'); const done = el('i'); done.style.width = (c.claimed ? Math.min(100, c.paid_since / c.claimed * 100) : 0) + '%'; track.append(done); card.append(track);
    for (const l of c.lines) {
      const r = el('div', 'left');
      r.append(el('b', '', l.ref), el('span', 'chip ' + LINE[l.outcome][0], LINE[l.outcome][1]), el('span', '', `claimed ${rupees(l.claimed)}` + (l.paid_since === null ? '' : ` · paid since ${rupees(l.paid_since)}`) + (l.due_now === null ? '' : ` · owed now ${rupees(l.due_now)}`)));
      card.append(r);
    }
    card.append(el('p', 'fu-next', next(c)));
    const links = el('p', 'sub');
    for (const id of c.filings) { const a = el('a', '', `${id} letter`); a.href = `/desk/${id}-letter.html`; const b = el('a', '', 'escalation pack'); b.href = `/desk/${id}-pack.html`; links.append(a, ' · ', b, '   '); }
    card.append(links);
    cases.append(card);
  }
  $('foot').textContent = `${d.unrelated.length ? d.unrelated.length + ' filing(s) are about other registers and are not shown. ' : ''}The 30 and 90 day periods are computed from the first filing date; confirm the scheme's current timelines before relying on them. Mock desk, synthetic data. Not legal advice.`;
}

async function check() {
  const file = $('file').value;
  if (!file) return;
  try {
    const r = await fetch(`/api/followup?file=${encodeURIComponent(file)}${$('asof').value ? '&as_of=' + $('asof').value : ''}`);
    const d = await r.json();
    if (!r.ok) throw new Error(d.error || 'Request failed');
    render(d);
  } catch (err) { $('cases').replaceChildren(el('div', 'err', err.message)); }
}
$('go').addEventListener('click', check);
$('file').addEventListener('change', check);
$('asof').addEventListener('change', check);
fetch('/api/inputs').then(r => r.json()).then(({ files }) => {
  $('file').replaceChildren(...files.map(f => { const o = el('option', '', f.file); o.value = f.file; return o; }));
  const asked = new URLSearchParams(location.search).get('file');
  if (asked && files.some(f => f.file === asked)) $('file').value = asked;
  else if (files.some(f => f.file === 'data/samples/normal.csv')) $('file').value = 'data/samples/normal.csv';
  check();
});
