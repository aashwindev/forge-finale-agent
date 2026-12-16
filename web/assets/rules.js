// The rule card as the engine holds it, and a one-payment check that calls the engine. Nothing is computed here.
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const rs = n => 'Rs ' + Number(n).toLocaleString('en-IN');
const tag = who => el('span', 'tag ' + (who === 'US' ? 'us' : who === 'FLAG' ? 'flag' : 'no'), who === 'FLAG' ? 'flagged' : who.replace('_', ' '));

async function check() {
  const body = { channel: $('channel').value, direction: $('direction').value, date: $('date').value, settled_date: $('settled').value, compensation_paid: $('paid').value.trim(), as_of: $('asof').value };
  const box = $('answer');
  let r;
  try {
    const res = await fetch('/api/check', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
    r = await res.json();
    if (!res.ok) throw new Error(r.error);
  } catch (e) { box.replaceChildren(el('div', 'err', e.message)); return; }
  const line = (k, v) => { const p = el('p'); p.append(el('b', '', k + ' '), v); return p; };
  if (r.outcome === 'OURS') {
    box.replaceChildren(
      el('div', 'num', 'Owed to us'), el('h3', '', r.due > 0 ? `Claim ${rs(r.due)}` : 'Nothing to claim'),
      line('Deadline', `${r.deadline} (T+${r.deadline_days})`), line('Counted to', r.settled ? `${r.settled}, the day it was settled` : `${r.as_of}, the as-of date: it is still not settled`),
      line('Days late', String(r.days_late)), line('Earned', `${rs(r.earned)} · already paid ${rs(r.received)} · status ${r.status}`), line(`Annex ${r.annex}`, r.basis.replace(/^Annex row \w+: /, '')));
  } else if (r.outcome === 'NOT_OURS') {
    box.replaceChildren(el('div', 'num', 'Not ours'), el('h3', '', `Owed to: ${r.owed_to.replace('_', ' ')}`), el('p', '', 'Listed in the report with no amount. Copeybara does not claim it.'), line(`Annex ${r.annex}`, r.basis));
  } else {
    box.replaceChildren(el('div', 'num', r.outcome === 'STOP' ? 'Stop' : 'Flagged and left out'), el('h3', '', r.code || 'The check cannot run'), el('p', '', r.reason));
  }
}

const data = await (await fetch('/api/rules')).json();
$('source').textContent = `${data.circular.id}, ${data.circular.date}: "${data.circular.title}". Compensation is Rs ${data.per_day_inr} per calendar day after the deadline. This table is data/rule-card.json, the only place the engine reads these rules from.`;
$('outside').textContent = `${data.outside_card.join(', ')} are outside this circular: such rows are flagged, never guessed. Any other channel name is flagged as unknown.`;
for (const [name, c] of Object.entries(data.channels)) {
  const tr = el('tr');
  const td = child => { const d = el('td'); d.append(child); return d; };
  const basis = el('td', 'long', c.basis);
  tr.append(td(el('code', '', name)), td(c.annex), td(`T+${c.deadline_days}`), td(tag(c.owed_to.OUT)), td(tag(c.owed_to.IN)), basis);
  $('card').append(tr);
  const o = el('option', '', name); o.value = name; $('channel').append(o);
}
$('channel').value = 'IMPS';
for (const id of ['channel', 'direction', 'date', 'settled', 'paid', 'asof']) $(id).addEventListener('input', check);
$('check').addEventListener('submit', e => e.preventDefault());
check();
