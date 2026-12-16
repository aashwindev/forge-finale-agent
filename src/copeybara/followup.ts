import { formatDay, parseDay, type Scan } from './engine.ts';
import type { Filing } from './register.ts';

// After a claim is filed: has the bank paid? A later register (the same payments, read again on a later day)
// is compared with what was filed, payment by payment. Pure: filings and a scan in, the state of each case out.
// Nothing here files, books or sends anything; it tells a person where each claim stands and what is open to them.

export const OMBUDSMAN_OPENS_AFTER_DAYS = 30;
export const OMBUDSMAN_WINDOW_DAYS = 90;

export type LineOutcome = 'RECOVERED' | 'PART_PAID' | 'OUTSTANDING' | 'NOT_IN_REGISTER';
export interface FollowLine {
  ref: string; claimed: number;
  /** Paid by the bank on this payment since the filing; null when the filing predates that record or the row is gone. */
  paid_since: number | null;
  due_now: number | null; outcome: LineOutcome;
}
export type Stage = 'CLOSED' | 'WAITING' | 'ESCALATE' | 'LAPSED';
export interface FollowCase {
  bank: string; file: string; filings: string[]; filed_on: string;
  claimed: number; paid_since: number; due_now: number;
  lines: FollowLine[];
  stage: Stage;
  /** The first day the Ombudsman route is open, and the last day to use it. */
  opens: string; last_day: string;
  /** Days from the as-of date to the day that matters next: until the route opens (WAITING) or until it closes (ESCALATE). */
  days_left: number | null;
}
export interface FollowUp { as_of: string; cases: FollowCase[]; unrelated: string[]; totals: { claimed: number; paid_since: number; due_now: number; closed: number; to_escalate: number } }

/**
 * Filings for one bank on one register are one case: a later filing only adds what accrued since the first.
 * The clock runs from the first filing. A case is related to the later register if it holds any of the case's
 * payments for that bank; filings with none are named in `unrelated` and left out.
 */
export function followUp(filings: Filing[], later: Scan): FollowUp {
  const today = parseDay(later.as_of)!;
  const groups = new Map<string, Filing[]>();
  for (const f of [...filings].sort((a, b) => a.id.localeCompare(b.id))) {
    const key = `${f.file}\u0000${f.file_sha256}\u0000${f.bank}`;
    groups.set(key, [...(groups.get(key) ?? []), f]);
  }
  const cases: FollowCase[] = [];
  const unrelated: string[] = [];
  for (const group of groups.values()) {
    const bank = group[0].bank;
    const claimed = new Map<string, number>();
    const receivedThen = new Map<string, number | undefined>();
    for (const f of group) for (const c of f.claims) {
      claimed.set(c.ref, (claimed.get(c.ref) ?? 0) + c.due);
      receivedThen.set(c.ref, c.received); // the latest filing that names the payment is the baseline
    }
    const rows = new Map(later.ours.filter(o => o.bank === bank).map(o => [o.ref, o]));
    if (![...claimed.keys()].some(ref => rows.has(ref))) { unrelated.push(...group.map(f => f.id)); continue; }
    const lines: FollowLine[] = [...claimed].map(([ref, amount]) => {
      const now = rows.get(ref);
      if (!now) return { ref, claimed: amount, paid_since: null, due_now: null, outcome: 'NOT_IN_REGISTER' };
      const then = receivedThen.get(ref);
      const paid = then === undefined ? null : Math.max(0, now.received - then);
      return { ref, claimed: amount, paid_since: paid, due_now: now.due, outcome: now.due <= 0 ? 'RECOVERED' : paid ? 'PART_PAID' : 'OUTSTANDING' };
    });
    const filedOn = group[0].as_of;
    const opens = parseDay(filedOn)! + OMBUDSMAN_OPENS_AFTER_DAYS;
    const last = opens + OMBUDSMAN_WINDOW_DAYS;
    const closed = lines.every(l => l.outcome === 'RECOVERED');
    const stage: Stage = closed ? 'CLOSED' : today < opens ? 'WAITING' : today <= last ? 'ESCALATE' : 'LAPSED';
    cases.push({
      bank, file: group[0].file, filings: group.map(f => f.id), filed_on: filedOn,
      claimed: lines.reduce((a, l) => a + l.claimed, 0), paid_since: lines.reduce((a, l) => a + (l.paid_since ?? 0), 0), due_now: lines.reduce((a, l) => a + (l.due_now ?? 0), 0),
      lines, stage, opens: formatDay(opens), last_day: formatDay(last),
      days_left: stage === 'WAITING' ? opens - today : stage === 'ESCALATE' ? last - today : null,
    });
  }
  const order: Record<Stage, number> = { ESCALATE: 0, WAITING: 1, LAPSED: 2, CLOSED: 3 };
  cases.sort((a, b) => order[a.stage] - order[b.stage] || b.due_now - a.due_now || a.bank.localeCompare(b.bank));
  const sum = (f: (c: FollowCase) => number) => cases.reduce((a, c) => a + f(c), 0);
  return { as_of: later.as_of, cases, unrelated, totals: { claimed: sum(c => c.claimed), paid_since: sum(c => c.paid_since), due_now: sum(c => c.due_now), closed: cases.filter(c => c.stage === 'CLOSED').length, to_escalate: cases.filter(c => c.stage === 'ESCALATE').length } };
}
