import { RULE_CARD, type OursRow, type Scan } from './engine.ts';

// How each bank behaves, measured on the payments the circular says are ours. Pure: scans in, a scorecard out.
// The circular requires compensation "suo moto", without a claim; the share a bank paid without being asked
// is the number that shows whether it does. Counts and paise are integers; a rate is whole percent, rounded down.

export interface BankScore {
  bank: string;
  payments: number;          // failed payments owed to us
  late: number;              // resolved after the deadline, or still unresolved past it
  open: number;              // still unresolved
  days_late: number;         // total over the late ones
  worst: { ref: string; file: string; days_late: number } | null;
  earned: number; received: number; due: number;
  /** What the bank paid towards what it owed: a payment above the amount earned counts only up to it. */
  paid: number;
  /** Late payments on which the bank paid everything it owed without being asked. */
  paid_in_full: number;
}
export interface ChannelScore { bank: string; channel: string; late: number; days_late: number }
export interface Scorecard {
  registers: { file: string; as_of: string; rows: number; payments: number; earned: number; received: number; due: number }[];
  banks: BankScore[];
  channels: ChannelScore[];
  totals: { payments: number; late: number; open: number; days_late: number; earned: number; received: number; due: number; paid: number; paid_in_full: number };
  rate: number;
}

/** Whole percent, rounded down; null when there is nothing to take a share of. */
export const percent = (part: number, whole: number): number | null => (whole > 0 ? Math.floor((part * 100) / whole) : null);
/** Tenths, rounded half up, as text: 17 over 4 -> "4.3". Null when there is nothing to average. */
export const average = (sum: number, count: number): string | null => {
  if (count <= 0) return null;
  const tenths = Math.floor((sum * 20 + count) / (count * 2));
  return `${Math.floor(tenths / 10)}.${tenths % 10}`;
};

export function scorecard(scans: Scan[]): Scorecard {
  const banks = new Map<string, BankScore>();
  const channels = new Map<string, ChannelScore>();
  const registers: Scorecard['registers'] = [];
  const add = (file: string, c: OursRow) => {
    let b = banks.get(c.bank);
    if (!b) banks.set(c.bank, b = { bank: c.bank, payments: 0, late: 0, open: 0, days_late: 0, worst: null, earned: 0, received: 0, due: 0, paid: 0, paid_in_full: 0 });
    b.payments += 1;
    b.earned += c.earned; b.received += c.received; b.due += c.due;
    b.paid += Math.min(c.received, c.earned);
    if (c.settled_date === null) b.open += 1;
    if (c.days_late > 0) {
      b.late += 1; b.days_late += c.days_late;
      if (c.due <= 0) b.paid_in_full += 1;
      if (!b.worst || c.days_late > b.worst.days_late) b.worst = { ref: c.ref, file, days_late: c.days_late };
      const key = `${c.bank}\u0000${c.channel}`;
      let ch = channels.get(key);
      if (!ch) channels.set(key, ch = { bank: c.bank, channel: c.channel, late: 0, days_late: 0 });
      ch.late += 1; ch.days_late += c.days_late;
    }
  };
  for (const s of scans) {
    for (const c of s.ours) add(s.file, c);
    registers.push({ file: s.file, as_of: s.as_of, rows: s.row_count, payments: s.ours.length, earned: s.totals.earned, received: s.totals.received, due: s.totals.due });
  }
  const list = [...banks.values()].sort((a, b) => b.due - a.due || b.days_late - a.days_late || a.bank.localeCompare(b.bank));
  const sum = (f: (b: BankScore) => number) => list.reduce((a, b) => a + f(b), 0);
  return {
    registers, banks: list,
    channels: [...channels.values()].sort((a, b) => a.bank.localeCompare(b.bank) || a.channel.localeCompare(b.channel)),
    totals: { payments: sum(b => b.payments), late: sum(b => b.late), open: sum(b => b.open), days_late: sum(b => b.days_late), earned: sum(b => b.earned), received: sum(b => b.received), due: sum(b => b.due), paid: sum(b => b.paid), paid_in_full: sum(b => b.paid_in_full) },
    rate: RULE_CARD.compensation_per_day_inr * 100,
  };
}
