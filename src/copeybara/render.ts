import { formatPaise } from '../data.ts';
import { PAYMENTS_LAW, RULE_CARD, type OursRow, type Scan } from './engine.ts';

// Every piece of text with a figure in it is written here, by code, from the engine's result.
// The model relays it; it has no way to change a figure that reaches the filing register or the ledger.

/** Paise as rupees with Indian digit grouping: 250000 -> "Rs 2,500". */
export function rs(paise: number): string {
  const [whole, frac] = formatPaise(Math.abs(paise)).split('.');
  const grouped = whole.length <= 3 ? whole : `${whole.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',')},${whole.slice(-3)}`;
  return `${paise < 0 ? '-' : ''}Rs ${grouped}${frac === '00' ? '' : `.${frac}`}`;
}

export const table = (head: string[], rows: (string | number)[][]) =>
  [`| ${head.join(' | ')} |`, `| ${head.map(() => '---').join(' | ')} |`, ...rows.map(r => `| ${r.join(' | ')} |`)].join('\n');

export function oursTable(rows: OursRow[], filing?: (c: OursRow) => string): string {
  const head = ['ref', 'source', 'bank', 'dir', 'channel', 'basis', 'T', 'deadline', 'settled', 'days late', 'earned', 'received', 'due', 'status'];
  return table(filing ? [...head, 'filing'] : head, rows.map(c => {
    const line = [c.ref, c.cite, c.bank, c.direction, c.channel, c.clause, c.date, `${c.deadline} (T+${c.deadline_days})`, c.settled_date ?? 'not settled (as_of)', c.days_late, rs(c.earned), rs(c.received), `**${rs(c.due)}**`, c.status];
    return filing ? [...line, filing(c)] : line;
  }));
}

export const headerLine = (s: Scan) => `**AS OF ${s.as_of}** (source: ${s.as_of_source}) · file \`${s.file}\` · ${s.row_count} data rows`;

export const totalsLine = (s: Scan) =>
  `**Totals:** earned ${rs(s.totals.earned)} · received ${rs(s.totals.received)} · **due ${rs(s.totals.due)}** across ${s.ours.filter(c => c.due > 0).length} claim(s) · principal stuck ${rs(s.totals.principal_stuck)}`;

/** Rows that are not claimed, and why: owed to someone else, not failed, or flagged. */
export function otherSections(s: Scan): string[] {
  return [
    `### Not ours: listed, no amount claimed (${s.not_ours.length})`,
    s.not_ours.length ? table(['ref', 'source', 'bank', 'dir', 'channel', 'owed to', 'basis'], s.not_ours.map(n => [n.ref, n.cite, n.bank, n.direction, n.channel, `**${n.owed_to}**`, n.clause])) : 'None.',
    `### Not a failed payment (${s.not_failed.length})`,
    s.not_failed.length ? s.not_failed.map(n => `${n.ref} (${n.cite})`).join(', ') : 'None.',
    `### Flags (${s.flags.length}; ${s.flags.filter(f => f.left_out).length} rows left out)`,
    s.flags.length ? table(['source', 'ref', 'flag', 'reason', 'effect'], s.flags.map(f => [f.cite, f.ref ?? '[withheld]', f.code, f.reason, f.left_out ? 'left out' : 'row still counted'])) : 'None.',
  ];
}

export function clauses(s: Scan): string[] {
  const seen = new Map<string, string>();
  for (const x of [...s.ours, ...s.not_ours]) if (!seen.has(x.clause)) seen.set(x.clause, x.basis);
  if (!seen.size) return [];
  return ['### Clauses cited', [...seen].map(([clause, basis]) => `- ${clause}: ${basis}`).join('\n'), ...lawsCited(s).map(l => `Source: ${l.id}, ${l.date}, "${l.title}". ${l.rule_text}${l.now_in ? ` ${l.now_in}.` : ''}`)];
}

export function bankTable(s: Scan, status?: (bank: string) => string): string {
  const head = ['bank', 'earned', 'received', 'due', 'principal stuck', 'claims'];
  return table(status ? [...head, 'status'] : head, s.by_bank.map(b => {
    const line = [b.bank, rs(b.earned), rs(b.received), `**${rs(b.due)}**`, rs(b.principal_stuck), b.claim_ids.length > 10 ? `${b.claim_ids.length} claims` : b.claim_ids.join(', ') || 'none'];
    return status ? [...line, status(b.bank)] : line;
  }));
}

/**
 * What scan_failed_payments shows the model: the as-of date, the totals, and what each bank owes.
 * It is the same size for 8 rows or 2,000, because the model only has to sequence the claims;
 * the row-by-row detail goes into the final report, which code writes.
 */
export function scanText(s: Scan): string {
  const byCode = new Map<string, number>();
  for (const f of s.flags) byCode.set(f.code, (byCode.get(f.code) ?? 0) + 1);
  return [
    headerLine(s),
    totalsLine(s),
    ...(s.by_bank.length ? [bankTable(s)] : []),
    `Rows: ${s.ours.length} owed to us · ${s.not_ours.length} owed to someone else (no amount claimed) · ${s.not_failed.length} not a failed payment · ${s.flags.filter(f => f.left_out).length} flagged and left out.`,
    ...(byCode.size ? [`Flags: ${[...byCode].map(([code, n]) => `${code} x${n}`).join(', ')}.`] : []),
  ].join('\n\n');
}

/** The laws a scan's rows come under, payments circular first. */
export function lawsCited(s: Scan) {
  const ids = new Set<string>([...s.ours.map(x => x.law), ...s.not_ours.map(() => PAYMENTS_LAW)]);
  return Object.entries(RULE_CARD.laws).filter(([id]) => ids.has(id)).map(([, l]) => l);
}
