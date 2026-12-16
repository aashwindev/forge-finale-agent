import { parseCsv, toPaise, formatPaise } from '../data.ts';
import { parseDay } from '../copeybara/engine.ts';

// A raw bank statement in, a payment register out. This is what "connect your bank" means today: the statement every
// bank lets you download (an Account Aggregator feed carries the same fields). It finds each debit that was later
// reversed, so the delay can be dated, and hands the pairs to the rule engine. It decides nothing about who is owed or
// how much: that stays with the engine and the rule card. Pure and browser-safe; nothing is read or sent.

export interface StatementLine { line: number; date: string; narration: string; ref: string; debit: number; credit: number }
export interface Pair { debit: StatementLine; reversal: StatementLine; channel: string; compensation: number; ref: string }
/** Other things worth a look that the rule card does not pay by the day: Copey says what it saw and what to do. */
export interface Note { kind: 'DUPLICATE' | 'CHARGE'; line: number; date: string; amount: number; text: string }
export interface Imported { notes: Note[]; lines: number; /** The last date the statement covers: the day to count an open case to. */ last_date: string | null; pairs: Pair[]; unmatched_reversals: StatementLine[]; skipped: { line: number; reason: string }[]; csv: string }

const COLS: Record<string, string[]> = {
  date: ['date', 'txn date', 'transaction date', 'tran date', 'value date', 'value dt', 'posting date'],
  narration: ['narration', 'description', 'particulars', 'remarks', 'transaction remarks', 'transaction details', 'details'],
  ref: ['chq./ref.no.', 'chq/ref no', 'chq / ref no.', 'chq / ref no', 'ref no', 'reference', 'ref no./cheque no.', 'cheque no', 'cheque number', 'chqno', 'utr', 'chq no'],
  debit: ['withdrawal (dr)', 'withdrawal amount (inr)', 'withdrawal amt.', 'withdrawal', 'withdrawals', 'debit', 'debit amount', 'dr', 'withdrawal amount (inr)', 'withdrawal amt'],
  credit: ['deposit (cr)', 'deposit amount (inr)', 'deposit amt.', 'deposit', 'deposits', 'credit', 'credit amount', 'cr', 'deposit amount (inr)', 'deposit amt'],
};
const REVERSAL = /\b(REV|REVERSAL|REVERSED|RVSL|RETURN|RET|REFUND|RFND|CHARGEBACK)\b/i;
const FAILED = /\b(FAILED|FAIL|DECLINED|UNSUCCESSFUL|NOT DISPENSED|CASH NOT DISPENSED|TXN FAILED)\b/i;
const CHARGE = /\b(MIN(IMUM)?\.? ?BAL(ANCE)?|NON[- ]?MAINT|AMB|SMS (ALERT )?CHG|SMS CHARGES?|ATM (TXN |WDL )?(CHG|CHARGES?|FEE)|DEBIT CARD (ANNUAL )?FEE|CHGS?)\b/i;
const COMPENSATION = /\b(COMPENSATION|COMP|TAT|PENALTY)\b/i;
const norm = (h: string) => h.trim().toLowerCase().replace(/\s+/g, ' ').replace(/\s+\)/g, ')');

/** Statement dates come as 01/12/2026, 01-12-26, 01 Dec 2026 or 2026-12-01; day comes first in India. */
export function statementDate(s: string): string | null {
  const t = s.trim();
  if (parseDay(t) !== null) return t;
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  let m = /^(\d{1,2})[\/\-. ](\d{1,2})[\/\-. ](\d{2}|\d{4})$/.exec(t);
  let d: number, mo: number, y: number;
  if (m) { d = +m[1]; mo = +m[2]; y = +m[3]; }
  else if ((m = /^(\d{1,2})[\-\s]([A-Za-z]{3})[A-Za-z]*[\-\s,]+(\d{2}|\d{4})$/.exec(t))) { d = +m[1]; mo = months.indexOf(m[2].toLowerCase()) + 1; y = +m[3]; if (!mo) return null; }
  else return null;
  if (y < 100) y += 2000;
  const iso = `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  return parseDay(iso) === null ? null : iso;
}

/** How the money moved, from the narration. Only rule-card channels; anything else stays unknown and is flagged, never guessed. */
export function channelOf(narration: string): string {
  const n = narration.toUpperCase();
  if (/\b(ATW|ATM|NWD|EAW|CASH WDL)\b/.test(n) || /ATM\s*W/.test(n)) return 'ATM';
  if (/\bIMPS\b/.test(n)) return 'IMPS';
  if (/\bUPI\b/.test(n)) return /\b(MERCHANT|PAY TO MERCHANT|POS|@(PAYTM|YBL|OKAXIS|RAZORPAY|PAYU)\b.*\b(STORE|SHOP|MART|LTD|PVT)\b)/.test(n) ? 'UPI_MERCHANT' : 'UPI_P2P';
  if (/\bPOS\b/.test(n)) return 'POS';
  if (/\b(ACH|NACH|ECS)\b/.test(n)) return 'NACH';
  return 'UNKNOWN';
}

/** The longest run of 6 or more digits: a UPI RRN, an IMPS reference or an ATM trace number. */
const refIn = (s: string) => (s.match(/\d{6,}/g) ?? []).sort((a, b) => b.length - a.length)[0] ?? '';

export function importStatement(text: string, bank: string): Imported {
  const rows = parseCsv(text.replace(/^﻿/, ''));
  // Statements carry a few lines of account details above the table: the header is the first row naming a date and a narration.
  const hi = rows.findIndex(r => r.some(c => COLS.date.includes(norm(c))) && r.some(c => COLS.narration.includes(norm(c))));
  if (hi < 0) throw new Error('No transaction table found: the statement needs a date column and a narration or description column.');
  const head = rows[hi].map(norm);
  const col = (k: string) => head.findIndex(h => COLS[k].includes(h));
  const [ci, ni, ri, di, cri] = ['date', 'narration', 'ref', 'debit', 'credit'].map(col);
  if (di < 0 || cri < 0) throw new Error('The statement needs separate withdrawal (debit) and deposit (credit) columns.');
  const lines: StatementLine[] = [];
  const skipped: Imported['skipped'] = [];
  rows.slice(hi + 1).forEach((r, i) => {
    const line = hi + i + 2;
    const date = statementDate(r[ci] ?? '');
    const amt = (k: number) => { const v = (r[k] ?? '').trim(); return v === '' ? 0 : toPaise(v); };
    const debit = amt(di), credit = amt(cri);
    if (!date) { if (r.some(c => c.trim())) skipped.push({ line, reason: 'no transaction date' }); return; }
    if (debit === null || credit === null) { skipped.push({ line, reason: 'amount is not a number' }); return; }
    lines.push({ line, date, narration: (r[ni] ?? '').trim(), ref: (ri >= 0 ? r[ri] ?? '' : '').trim(), debit, credit });
  });

  // Pair each reversal with the debit it undoes: same reference number if both carry one, else the same amount,
  // on or before the reversal, the nearest one first. A debit is used once.
  const used = new Set<number>();
  const pairs: Pair[] = [];
  const unmatched: StatementLine[] = [];
  const comp = lines.filter(l => l.credit > 0 && COMPENSATION.test(l.narration) && !REVERSAL.test(l.narration));
  for (const rev of lines.filter(l => l.credit > 0 && REVERSAL.test(l.narration))) {
    const key = refIn(`${rev.ref} ${rev.narration}`);
    const candidates = lines.filter(d => d.debit === rev.credit && !used.has(d.line) && parseDay(d.date)! <= parseDay(rev.date)! && !REVERSAL.test(d.narration));
    const byRef = key ? candidates.filter(d => refIn(`${d.ref} ${d.narration}`) === key) : [];
    const debit = (byRef.length ? byRef : key && candidates.some(d => refIn(`${d.ref} ${d.narration}`)) ? [] : candidates)
      .sort((a, b) => parseDay(b.date)! - parseDay(a.date)!)[0];
    if (!debit) { unmatched.push(rev); continue; }
    used.add(debit.line);
    const ref = refIn(`${debit.ref} ${debit.narration}`) || `L${debit.line}`;
    const paid = comp.filter(c => ref && refIn(`${c.ref} ${c.narration}`) === ref).reduce((a, c) => a + c.credit, 0);
    pairs.push({ debit, reversal: rev, channel: channelOf(debit.narration), compensation: paid, ref });
  }
  // A payment that failed and has not come back at all: the delay is still running, so it is an open case to today.
  const open = lines.filter(d => d.debit > 0 && !used.has(d.line) && FAILED.test(d.narration) && !REVERSAL.test(d.narration));
  // The same amount to the same place on the same day, twice: worth asking about (not a claim the rule card pays).
  const notes: Note[] = [];
  const seen = new Map<string, StatementLine>();
  for (const d of lines.filter(l => l.debit > 0 && !FAILED.test(l.narration))) {
    const k = `${d.date}|${d.debit}|${d.narration.replace(/\d{6,}/g, '').replace(/\s+/g, ' ').trim().toUpperCase()}`;
    const first = seen.get(k);
    if (first) notes.push({ kind: 'DUPLICATE', line: d.line, date: d.date, amount: d.debit, text: `Charged twice on ${d.date}: ₹${formatPaise(d.debit)} for "${d.narration}" (lines ${first.line} and ${d.line}). If you paid once, ask the bank to reverse the second.` });
    else seen.set(k, d);
    if (CHARGE.test(d.narration) && !COMPENSATION.test(d.narration)) notes.push({ kind: 'CHARGE', line: d.line, date: d.date, amount: d.debit, text: `A bank charge on ${d.date}: ₹${formatPaise(d.debit)} for "${d.narration}". On a basic savings account (BSBD) no minimum-balance charge is allowed, and banks must warn you before a minimum-balance charge. Ask for it back if either applies.` });
  }
  pairs.sort((a, b) => a.debit.line - b.debit.line);
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const csv = 'ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid\n' + pairs.map(p =>
    [`S${p.ref}`.slice(0, 40), p.debit.date, bank.replace(/[^A-Za-z ]+/g, ' ').trim() || 'BANK', 'OUT', p.channel, formatPaise(p.debit.debit), 'FAILED', p.reversal.date, p.compensation ? formatPaise(p.compensation) : ''].map(cell).join(',')).join('\n') + (open.length ? '\n' : '') + open.map(d =>
    [`S${refIn(`${d.ref} ${d.narration}`) || `L${d.line}`}`.slice(0, 40), d.date, bank.replace(/[^A-Za-z ]+/g, ' ').trim() || 'BANK', 'OUT', channelOf(d.narration), formatPaise(d.debit), 'FAILED', '', ''].map(cell).join(',')).join('\n') + '\n';
  const last = lines.map(l => l.date).sort().at(-1) ?? null;
  return { notes, lines: lines.length, last_date: last, pairs, unmatched_reversals: unmatched, skipped, csv };
}

