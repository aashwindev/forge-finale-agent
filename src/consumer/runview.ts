// A run of the agent, shown on a consumer page: each tool call, each approval as a card with Allow and Deny, and the end.
// The run itself is the server's (src/web/runs.ts): in agent mode it is a TrueForge session and the approvals are
// TrueForge's own pauses. Shared by the phone check and the dashboard.

export function h(tag: string, cls = '', text = ''): HTMLElement { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }

const post = (url: string, body: unknown) => fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

export function streamRun(id: string, box: HTMLElement, onDone?: (e: any) => void): void {
  const line = (t: string, cls = '') => { const p = h('p', cls, t); box.append(p); p.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return p; };
  const es = new EventSource(`/api/runs/${id}/events`);
  es.onmessage = m => {
    const e = JSON.parse(m.data);
    if (e.type === 'started') line(e.mode === 'agent' ? `Agent run on TrueForge (${e.model}).` : 'Tools-only mode: TrueForge is not running here, so the same tools run in order with no model.');
    else if (e.type === 'session') line(`TrueForge session ${e.id}`, 'mono');
    else if (e.type === 'tool') line(`→ ${e.name}`, 'mono');
    else if (e.type === 'approval') approval(e, id, box);
    else if (e.type === 'decision') {
      line(e.allow ? '✓ Allowed' : `✗ Denied${e.reason ? `: ${e.reason}` : ''}`, e.allow ? 'ok' : 'err');
      if (e.allow) (window as any).fx?.celebrate(); // a claim filed: the wow moment
    }
    else if (e.type === 'done') {
      es.close();
      const cost = e.cost_usd != null ? ` · model cost $${Number(e.cost_usd).toFixed(4)}` : '';
      line(e.error ? `Stopped: ${e.error}` : `Done in ${Math.round((e.ms ?? 0) / 1000)} s${e.tokens ? ` · ${e.tokens.toLocaleString('en-IN')} tokens` : ''}${cost}. Letters and filings are in the claims desk.`, e.error ? 'err' : 'ok');
      onDone?.(e);
    }
  };
}

function approval(e: any, run: string, box: HTMLElement) {
  const card = h('div', 'approve');
  const inr = (v: string) => '₹' + Number(v).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  const what = e.name === 'file_claim' ? `File a claim on ${e.args.bank} for ${inr(e.args.amount)}` : e.name === 'post_ledger_entry' ? `Record ${inr(e.args.total)} as money owed to you` : e.name;
  card.append(h('div', 'tag', 'Waiting for your approval'), h('b', '', what));
  if (e.name === 'file_claim' && e.args.claim_ids) card.append(h('small', '', `Covers ${e.args.claim_ids.join(', ')}`));
  const yes = h('button', 'btn ok', 'Allow'), no = h('button', 'btn deny', 'Deny');
  const answer = async (allow: boolean) => {
    yes.setAttribute('disabled', ''); no.setAttribute('disabled', '');
    await post(`/api/runs/${run}/approvals/${e.id}`, { allow, reason: allow ? '' : 'Declined by the account holder' });
  };
  yes.onclick = () => answer(true); no.onclick = () => answer(false);
  const row = h('div', 'actions'); row.append(yes, no); card.append(row);
  box.append(card);
  card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

export { post };
