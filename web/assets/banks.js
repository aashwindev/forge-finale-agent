// The bank scorecard. Every count, amount, share and average comes from the server (src/copeybara/scorecard.ts);
// this page lays them out. Bar widths and cell shades are presentation only.
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const rupees = paise => 'Rs ' + (paise / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const pct = v => (v === null ? '—' : v + '%');

function bar(share, cls) {
  const t = el('span', 'mini ' + (cls || '')); const i = el('i'); i.style.width = Math.max(0, Math.min(100, share)) + '%'; t.append(i); return t;
}

function render(d) {
  const tiles = $('tiles');
  const tile = (v, k, cls) => { const t = el('div', 'sc-tile ' + (cls || '')); t.append(el('b', '', v), el('span', '', k)); tiles.append(t); };
  tiles.replaceChildren();
  tile(rupees(d.totals.due), 'still owed to you', 'hot');
  tile(pct(d.totals.paid_share), `of ${rupees(d.totals.earned)} earned was paid without a claim`);
  tile(`${d.totals.late} of ${d.totals.payments}`, 'failed payments were resolved late');
  tile(d.totals.avg_days_late === null ? '—' : d.totals.avg_days_late + ' days', 'average delay past the deadline');

  const league = $('league');
  league.replaceChildren();
  if (!d.banks.length) { league.append(el('caption', '', 'No register here has a failed payment that is yours.')); }
  else {
    const head = el('tr'); for (const h of ['Bank', 'Payments', 'Late', 'On time', 'Average delay', 'Worst', 'Earned', 'Paid without a claim', 'Still owed']) head.append(el('th', '', h));
    const thead = el('thead'); thead.append(head); league.append(thead);
    const max = Math.max(...d.banks.map(b => b.due), 1);
    const body = el('tbody');
    for (const b of d.banks) {
      const r = el('tr');
      r.append(el('td', 'name', b.bank), el('td', 'n', String(b.payments)), el('td', 'n', String(b.late) + (b.open ? ` (${b.open} open)` : '')), el('td', 'n', pct(b.on_time)));
      r.append(el('td', 'n', b.avg_days_late === null ? '—' : b.avg_days_late + ' days'));
      r.append(el('td', '', b.worst ? `${b.worst.ref} · ${b.worst.days_late} days` : '—'));
      r.append(el('td', 'n', rupees(b.earned)));
      const paid = el('td', 'withbar'); paid.append(el('span', '', b.paid_share === null ? '—' : `${pct(b.paid_share)} · ${rupees(b.paid)}`)); if (b.paid_share !== null) paid.append(bar(b.paid_share, 'ok')); r.append(paid);
      const due = el('td', 'withbar'); due.append(el('b', '', rupees(b.due)), bar(b.due / max * 100)); r.append(due);
      body.append(r);
    }
    league.append(body);
  }

  const heat = $('heat');
  heat.replaceChildren();
  if (!d.channels.length) heat.append(el('p', 'sub', 'No late payments.'));
  else {
    const channels = [...new Set(d.channels.map(c => c.channel))].sort();
    const banks = d.banks.filter(b => b.late).map(b => b.bank);
    const top = Math.max(...d.channels.map(c => c.days_late / c.late));
    const t = el('table', 'heat');
    const hr = el('tr'); hr.append(el('th', '', '')); for (const c of channels) hr.append(el('th', '', c.replaceAll('_', ' '))); const th = el('thead'); th.append(hr); t.append(th);
    const tb = el('tbody');
    for (const b of banks) {
      const r = el('tr'); r.append(el('th', 'name', b));
      for (const c of channels) {
        const x = d.channels.find(y => y.bank === b && y.channel === c);
        const td = el('td');
        if (x) { const step = Math.min(4, Math.floor((x.days_late / x.late) / top * 4.999)); td.className = 'h' + step; td.append(el('b', '', x.avg_days_late), el('small', '', `${x.late} payment${x.late === 1 ? '' : 's'}`)); td.title = `${b}, ${c}: ${x.days_late} late days over ${x.late} late payment(s)`; }
        r.append(td);
      }
      tb.append(r);
    }
    t.append(tb); heat.append(t);
  }

  const regs = $('regs');
  regs.replaceChildren();
  for (const r of d.registers) { const row = el('div', 'left'); const a = el('a', '', r.file); a.href = '/app?file=' + encodeURIComponent(r.file); row.append(a, el('span', '', `as of ${r.as_of} · ${r.rows} rows · ${r.payments} yours`), el('span', 'chip ' + (r.due ? 'part' : 'ok'), r.due ? rupees(r.due) + ' owed' : 'nothing owed')); regs.append(row); }
  for (const s of d.skipped) { const row = el('div', 'left'); row.append(el('b', '', s.file), el('span', 'chip flag', 'not counted'), el('small', '', s.reason)); regs.append(row); }
  if (!d.registers.length && !d.skipped.length) regs.append(el('p', 'sub', 'No registers yet. Add a CSV in the app.'));
  $('foot').textContent = `Compensation is Rs ${d.rate / 100} for each day past the deadline. Shares are rounded down to a whole percent and averages to one decimal. Synthetic data; a scorecard of these registers, not of the banks named in them.`;
}

fetch('/api/banks').then(r => r.json()).then(render).catch(err => { $('tiles').replaceChildren(el('div', 'err', err.message)); });
