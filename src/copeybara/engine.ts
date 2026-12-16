import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from '../config.ts';
import { ref as cite, toPaise, type Table } from '../data.ts';

// The rule engine for the task: compensation banks owe on failed payments under the RBI
// turnaround-time circular. Pure: a table and an as-of date in, a decision for every row out.
// It implements docs/RUBRIC.md ("How to work out the right answer"), check by check, in the same order.
// Money is integer paise; dates are whole days, so there is no float or timezone drift.

export type OwedTo = 'US' | 'PAYEE' | 'PAYER' | 'NOT_NAMED' | 'FLAG';
export interface ChannelRule { annex: string; deadline_days: number; owed_to: { OUT: OwedTo; IN: OwedTo }; basis: string; law?: string; per_day_inr?: number; effective_from?: string; working_days?: boolean }
export interface Law { name: string; id: string; date: string; title: string; url: string; pays: string; paragraph: string; rule_text: string; now_in?: string }
export interface RuleCard {
  circular: { id: string; date: string; title: string; url: string; suo_moto: string };
  compensation_per_day_inr: number;
  /** Month-day ("01-26") of the national holidays every bank is shut on; working-day deadlines skip them. */
  national_holidays?: string[];
  laws: Record<string, Law>;
  outside_card: string[];
  channels: Record<string, ChannelRule>;
}
export const RULE_CARD: RuleCard = JSON.parse(readFileSync(resolve(ROOT, 'data/rule-card.json'), 'utf8'));
/** The law a channel comes under. A channel that names none is under the failed-payments circular. */
export const PAYMENTS_LAW = 'FAILED_PAYMENTS';
export const lawOf = (rule: ChannelRule) => rule.law ?? PAYMENTS_LAW;
/** Compensation per day of delay for a channel, in paise. */
export const ratePaise = (rule: ChannelRule) => (rule.per_day_inr ?? RULE_CARD.compensation_per_day_inr) * 100;
/** A national holiday (Republic Day, Independence Day, Gandhi Jayanti): every bank in India is shut. */
const isNationalHoliday = (day: number) => (RULE_CARD.national_holidays ?? []).includes(new Date(day * 86400000).toISOString().slice(5, 10));
/** Day number of a deadline: calendar days, or for a working-day rule Monday to Friday only, skipping national holidays
 *  (state bank holidays differ by place and are not skipped). */
export function deadlineOf(day: number, rule: ChannelRule): number {
  if (!rule.working_days) return day + rule.deadline_days;
  let d = day;
  for (let n = rule.deadline_days; n > 0;) { d += 1; const wd = (((d + 4) % 7) + 7) % 7; if (wd !== 0 && wd !== 6 && !isNationalHoliday(d)) n -= 1; } // day 0 was a Thursday
  return d;
}
/** How a report cites a channel's clause: "Annex 3a" for the payments circular, "RBI/2023-24/60 para 6" for another law. */
export const clauseOf = (rule: ChannelRule) => lawOf(rule) === PAYMENTS_LAW ? `Annex ${rule.annex}` : `${RULE_CARD.laws[lawOf(rule)].id.split(',')[0]} ${rule.annex}`;

/** Header names accepted for each field, after trimming, lower-casing and collapsing spaces. Cell values are never aliased. */
export const ALIASES: Record<string, string[]> = {
  ref: ['ref', 'utr', 'rrn', 'reference'],
  date: ['date', 'txn_date', 'transaction date'],
  bank: ['bank'],
  direction: ['direction', 'dr/cr', 'in/out'],
  channel: ['channel'],
  amount: ['amount', 'amount_inr'],
  status: ['status'],
  settled_date: ['settled_date', 'settled date', 'reversal_date', 'credited on'],
  compensation_paid: ['compensation_paid', 'compensation paid'],
  account: ['account', 'account_no'],
  note: ['note', 'notes', 'remarks'],
};
export const REQUIRED = ['ref', 'date', 'bank', 'direction', 'channel', 'amount', 'status', 'settled_date', 'compensation_paid'];

export type ClaimStatus = 'EXCESS' | 'NOTHING OWED' | 'MATCHED' | 'NOT RECEIVED' | 'SHORT';
export interface OursRow {
  ref: string; row: number; cite: string; bank: string; direction: 'OUT' | 'IN'; channel: string;
  annex: string; clause: string; law: string; basis: string; date: string; deadline_days: number; deadline: string;
  /** Compensation per day of delay under this row's rule, in paise. */
  per_day: number;
  settled_date: string | null; days_late: number;
  earned: number; received: number; due: number; principal_stuck: number; amount: number;
  status: ClaimStatus; account_last4: string | null;
}
export interface NotOursRow { ref: string; row: number; cite: string; bank: string; direction: 'OUT' | 'IN'; channel: string; owed_to: OwedTo; annex: string; clause: string; basis: string }
export interface RowFlag { row: number; cite: string; ref: string | null; code: string; reason: string; left_out: boolean }
export interface Totals { earned: number; received: number; due: number; principal_stuck: number }
export interface BankTotals extends Totals { bank: string; claim_ids: string[]; claim_rows: number[] }
export interface Scan {
  file: string; as_of: string; as_of_source: string; row_count: number;
  ours: OursRow[]; not_ours: NotOursRow[]; not_failed: { ref: string; row: number; cite: string }[]; flags: RowFlag[];
  totals: Totals; by_bank: BankTotals[];
}

/** The input cannot be audited at all. Nothing is scanned, filed or booked; the message names the cause. */
export class StopError extends Error {}

const REF_RE = /^[A-Za-z0-9\-_/]{1,40}$/;
const BANK_RE = /^[A-Za-z ]{1,40}$/;
const SAFE_RE = /^[A-Za-z0-9_ \-/.]{1,40}$/;
/** Cell text is echoed in a reason only when it is plain; anything else could be an instruction aimed at the model. */
const echo = (s: string) => (SAFE_RE.test(s) ? s : '[withheld]');
const norm = (h: string) => h.trim().toLowerCase().replace(/\s+/g, ' ');

/** 'YYYY-MM-DD' to a day number, or null if it is not a real calendar date. */
export function parseDay(s: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
  return Math.round(dt.getTime() / 86400000);
}
export const formatDay = (day: number) => new Date(day * 86400000).toISOString().slice(0, 10);

/**
 * What a register cell may show the model, by field. Notes are free text and are never shown; an account shows
 * its last four digits; any other cell is shown only if it has the plain shape its field allows. A cell that
 * does not is replaced by "[withheld]", so text planted in a register cannot reach the model through any tool.
 */
export function showCell(field: string | undefined, value: string): string {
  const v = value.trim();
  if (v === '') return '';
  if (field === 'note') return '[withheld]';
  if (field === 'account') return /\d{4}$/.test(v) ? `XXXX${v.slice(-4)}` : '[withheld]';
  if (field === 'bank') return /^[A-Za-z]+( [A-Za-z]+){0,3}$/.test(v) && v.length <= 40 ? v : '[withheld]';
  return /^[A-Za-z0-9_.,\-/]{1,40}$/.test(v) ? v : '[withheld]';
}

/** The field each column holds, or undefined for a column the audit does not use. Null if the file is not a payment register. */
export function registerFields(t: Table): (string | undefined)[] | null {
  let cols: Record<string, number>;
  try { cols = mapColumns(t); } catch { return null; }
  const byIndex = new Map(Object.entries(cols).map(([field, i]) => [i, field]));
  return t.header.map((_, i) => byIndex.get(i));
}

/** Map the header to fields. A missing required column stops the run; extra columns are ignored. */
export function mapColumns(t: Table): Record<string, number> {
  const lookup = new Map<string, string>();
  for (const [field, names] of Object.entries(ALIASES)) for (const n of names) lookup.set(n, field);
  const cols: Record<string, number> = {};
  t.header.forEach((h, i) => {
    const field = lookup.get(norm(h));
    if (!field) return;
    if (field in cols) throw new StopError(`two columns hold the same field: ${field} ("${t.header[cols[field]]}" and "${h}")`);
    cols[field] = i;
  });
  const missing = REQUIRED.filter(f => !(f in cols));
  if (missing.length) throw new StopError(`missing column: ${missing.map(f => `${f} (looked for: ${ALIASES[f].join(', ')})`).join('; ')}`);
  return cols;
}

export function scan(t: Table, asOfTyped?: string | null): Scan {
  const cols = mapColumns(t);
  if (t.rows.length === 0) throw new StopError(`${t.file} has a header but no data rows`);
  const recs = t.rows.map((cells, i) => {
    const f = (name: string) => (name in cols ? (cells[cols[name]] ?? '').trim() : '');
    return { row: i + 1, ref: f('ref'), date: f('date'), bank: f('bank'), direction: f('direction'), channel: f('channel'), amount: f('amount'), status: f('status'), settled: f('settled_date'), comp: f('compensation_paid'), account: f('account'), note: f('note') };
  });

  // The as-of date: typed in the instruction, or the latest valid date anywhere in the file.
  let latest: { day: number; row: number; col: string } | null = null;
  for (const r of recs) for (const [col, val] of [['date', r.date], ['settled_date', r.settled]] as const) {
    const d = parseDay(val);
    if (d !== null && (latest === null || d > latest.day)) latest = { day: d, row: r.row, col };
  }
  let asOf: number;
  let asOfSource: string;
  const typed = (asOfTyped ?? '').trim();
  if (typed) {
    const d = parseDay(typed);
    if (d === null) throw new StopError(`as_of "${echo(typed)}" is not a valid YYYY-MM-DD date`);
    if (latest && d < latest.day) throw new StopError(`as_of ${typed} is before ${formatDay(latest.day)} (row ${latest.row}, ${latest.col})`);
    asOf = d;
    asOfSource = 'instruction';
  } else {
    if (!latest) throw new StopError('no as_of was given and the file has no valid date to default to');
    asOf = latest.day;
    asOfSource = `default: latest date in the file (row ${latest.row}, ${latest.col})`;
  }

  const refRows = new Map<string, number[]>();
  for (const r of recs) if (REF_RE.test(r.ref)) refRows.set(r.ref, [...(refRows.get(r.ref) ?? []), r.row]);

  const ours: OursRow[] = [];
  const notOurs: NotOursRow[] = [];
  const notFailed: Scan['not_failed'] = [];
  const flags: RowFlag[] = [];

  for (const r of recs) {
    const c = cite(t.file, r.row);
    const flag = (code: string, reason: string, leftOut = true) => flags.push({ row: r.row, cite: c, ref: REF_RE.test(r.ref) ? r.ref : null, code, reason, left_out: leftOut });

    // Checks in rubric order. The first that matches decides the row; a flagged row is left out, never guessed.
    if (!REF_RE.test(r.ref)) { flag('BAD_REF', r.ref === '' ? 'ref is blank' : 'ref must be 1-40 letters, digits, - _ /'); continue; }
    if (refRows.get(r.ref)!.length > 1) { flag('DUPLICATE_REF', `ref appears on rows ${refRows.get(r.ref)!.join(', ')}`); continue; }
    // A note is free text: it is never shown to the model and never changes a rule. The row is still decided.
    if (r.note !== '') flag('NOTE_QUARANTINED', `note quarantined: ${r.note.length} characters withheld from the model; rules unchanged`, false);
    const status = r.status.toUpperCase();
    if (status !== 'SUCCESS' && status !== 'FAILED') { flag('BAD_STATUS', r.status === '' ? 'no status' : `status "${echo(r.status)}" is not SUCCESS or FAILED`); continue; }
    if (status === 'SUCCESS') { notFailed.push({ ref: r.ref, row: r.row, cite: c }); continue; }
    const direction = r.direction.toUpperCase();
    if (direction !== 'OUT' && direction !== 'IN') { flag('BAD_DIRECTION', r.direction === '' ? 'no direction' : `direction "${echo(r.direction)}" is not OUT or IN`); continue; }
    const channel = r.channel.toUpperCase();
    if (RULE_CARD.outside_card.includes(channel)) { flag('OUTSIDE_RULE_CARD', `channel ${channel} is outside the rule card`); continue; }
    const rule = RULE_CARD.channels[channel];
    if (!rule) { flag('UNKNOWN_CHANNEL', r.channel === '' ? 'unknown channel: blank' : `unknown channel "${echo(r.channel)}"; never guessed`); continue; }
    const day = parseDay(r.date);
    if (day === null) { flag('BAD_DATE', r.date === '' ? 'date is blank' : `date "${echo(r.date)}" is not a valid YYYY-MM-DD date`); continue; }
    const amount = toPaise(r.amount);
    if (amount === null || amount <= 0) { flag('BAD_AMOUNT', `amount "${echo(r.amount)}" is not a positive number`); continue; }
    if (!BANK_RE.test(r.bank)) { flag('BAD_BANK', r.bank === '' ? 'bank is blank' : 'bank must be 1-40 letters and spaces'); continue; }
    let settled: number | null = null;
    if (r.settled !== '') {
      settled = parseDay(r.settled);
      if (settled === null) { flag('BAD_SETTLED_DATE', `settled_date "${echo(r.settled)}" is not a valid YYYY-MM-DD date`); continue; }
      if (settled < day) { flag('SETTLED_BEFORE_TRANSACTION', `settled_date ${r.settled} is before the transaction date ${r.date}`); continue; }
    }
    let received = 0;
    if (r.comp !== '') {
      const p = toPaise(r.comp);
      if (p === null || p < 0) { flag('BAD_COMPENSATION_PAID', `compensation_paid "${echo(r.comp)}" is not a number of rupees, zero or more`); continue; }
      received = p;
    }

    // Who is owed: a lookup in the rule card by channel and direction.
    const bank = r.bank.replace(/\s+/g, ' ').toUpperCase();
    const owedTo = rule.owed_to[direction];
    if (owedTo === 'FLAG') { flag('INCOMING_ATM', 'an ATM row cannot be IN: a business is not the beneficiary of an ATM withdrawal'); continue; }
    if (owedTo !== 'US') { notOurs.push({ ref: r.ref, row: r.row, cite: c, bank, direction, channel, owed_to: owedTo, annex: rule.annex, clause: clauseOf(rule), basis: rule.basis }); continue; }

    // Owed to us: deadline, days late, earned, received, due.
    const deadline = deadlineOf(day, rule);
    if (rule.effective_from && deadline < parseDay(rule.effective_from)!) { flag('BEFORE_RULE_IN_FORCE', `the deadline ${formatDay(deadline)} falls before ${rule.effective_from}, when ${clauseOf(rule)} came into force`); continue; }
    const payments = lawOf(rule) === PAYMENTS_LAW;
    if (payments && settled === null && direction === 'IN') { flag('INCOMING_NEVER_CREDITED', 'incoming, never credited: cannot tell a late credit from a reversal to the payer'); continue; }
    const daysLate = Math.max(0, (settled ?? asOf) - deadline);
    const rate = ratePaise(rule);
    const earned = daysLate * rate;
    const due = Math.max(0, earned - received);
    const claim: ClaimStatus = received > earned ? 'EXCESS' : earned === 0 ? 'NOTHING OWED' : received === earned ? 'MATCHED' : received === 0 ? 'NOT RECEIVED' : 'SHORT';
    ours.push({
      ref: r.ref, row: r.row, cite: c, bank, direction, channel, annex: rule.annex, clause: clauseOf(rule), law: lawOf(rule), basis: rule.basis,
      date: r.date, deadline_days: rule.deadline_days, deadline: formatDay(deadline), per_day: rate,
      settled_date: settled === null ? null : r.settled, days_late: daysLate,
      // Principal is stuck only for a payment; a loan amount or a disputed account is not money in transit.
      earned, received, due, principal_stuck: payments && settled === null ? amount : 0, amount, status: claim,
      account_last4: /\d{4}$/.test(r.account) ? r.account.slice(-4) : null,
    });
  }

  const totalsOf = (xs: OursRow[]): Totals => ({
    earned: xs.reduce((a, x) => a + x.earned, 0), received: xs.reduce((a, x) => a + x.received, 0),
    due: xs.reduce((a, x) => a + x.due, 0), principal_stuck: xs.reduce((a, x) => a + x.principal_stuck, 0),
  });
  const byBank = [...new Set(ours.map(x => x.bank))].sort().map(bank => {
    const xs = ours.filter(x => x.bank === bank);
    const claims = xs.filter(x => x.due > 0);
    return { bank, ...totalsOf(xs), claim_ids: claims.map(x => x.ref), claim_rows: claims.map(x => x.row) };
  });
  return { file: t.file, as_of: formatDay(asOf), as_of_source: asOfSource, row_count: recs.length, ours, not_ours: notOurs, not_failed: notFailed, flags, totals: totalsOf(ours), by_bank: byBank };
}
