import { tableFrom } from '../data.ts';
import { RULE_CARD, StopError, formatDay, parseDay, scan, type OursRow } from '../copeybara/engine.ts';
import { rs } from '../copeybara/render.ts';

// The consumer check: one thing that went wrong, in plain words, through the same rule engine as a full audit.
// It builds a one-row register from a few answers and scans it, so every rupee on the phone screen comes from
// the code the agent uses. It runs on the server and, bundled, in the browser (scripts/build-check.ts); it
// never touches the disk or the network.

export type Kind = 'ATM' | 'RECEIVED' | 'SENT' | 'MANDATE' | 'SHOP' | 'PROPERTY' | 'CREDIT' | 'CARD';

export interface CaseInput {
  kind: Kind;
  /** The payment method for RECEIVED, SENT and SHOP: a rule-card channel. */
  method?: string;
  /** Bank, lender or credit bureau. */
  bank: string;
  /** When it failed, when the loan was closed, or when the complaint was filed. */
  date: string;
  /** When it was put right; blank if it still is not. */
  resolved?: string;
  amount?: string;
  /** Compensation already received, in rupees. */
  paid?: string;
  /** Property papers lost or damaged by the lender. */
  lost?: boolean;
  /** The day to count to when it is still not put right. */
  today: string;
}

export interface Verdict {
  outcome: 'OWED' | 'NOTHING_YET' | 'NOT_YOURS' | 'CHECK';
  headline: string;
  lines: string[];
  due: number;
  per_day: number;
  /** Still not put right: the amount grows by per_day each day. */
  open: boolean;
  clause?: string;
  law?: string;
  letter?: string;
  escalate?: { opens: string; last_day: string; url: string };
  /** The one-row register the verdict came from, for an agent run. */
  csv: string;
}

/** The choices a person sees, mapped to rule-card channels. Only channels on the card are offered. */
export const METHODS: Record<'RECEIVED' | 'SENT' | 'SHOP', { channel: string; label: string }[]> = {
  RECEIVED: [
    { channel: 'UPI_P2P', label: 'UPI' }, { channel: 'IMPS', label: 'IMPS' }, { channel: 'NACH_CREDIT', label: 'Salary, pension or refund (NACH)' },
    { channel: 'CARD_TO_CARD', label: 'Card to card' }, { channel: 'WALLET_P2P', label: 'Wallet' }, { channel: 'APBS', label: 'Aadhaar subsidy (APBS)' }, { channel: 'AEPS_TRANSFER', label: 'Aadhaar transfer (AePS)' },
  ],
  SENT: [{ channel: 'UPI_P2P', label: 'UPI' }, { channel: 'IMPS', label: 'IMPS' }, { channel: 'CARD_TO_CARD', label: 'Card to card' }, { channel: 'WALLET_P2P', label: 'Wallet' }],
  SHOP: [{ channel: 'UPI_MERCHANT', label: 'UPI at a shop or site' }, { channel: 'POS', label: 'Card at a shop' }, { channel: 'CARD_ONLINE', label: 'Card online' }, { channel: 'WALLET_MERCHANT', label: 'Wallet at a shop' }],
};

const CMS = 'https://cms.rbi.org.in';
const cell = (v: unknown) => `"${String(v ?? '').replace(/[\r\n"]/g, ' ').trim().slice(0, 60)}"`;
/** Lender names come in many shapes ("ICICI Bank Ltd."); the register allows letters and spaces. */
const cleanBank = (s: string) => s.replace(/[^A-Za-z ]+/g, ' ').replace(/\b(ltd|limited|pvt|private)\b/gi, ' ').replace(/\s+/g, ' ').trim().slice(0, 40);
const nice = (d: string) => { const n = parseDay(d); return n === null ? d : new Date(n * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }); };
const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;

function row(c: CaseInput): { channel: string; direction: 'IN' | 'OUT' } {
  switch (c.kind) {
    case 'ATM': return { channel: 'ATM', direction: 'OUT' };
    case 'MANDATE': return { channel: 'NACH_DEBIT_REVOKED', direction: 'OUT' };
    case 'PROPERTY': return { channel: c.lost ? 'PROPERTY_DOCS_LOST' : 'PROPERTY_DOCS', direction: 'OUT' };
    case 'CREDIT': return { channel: 'CREDIT_REPORT', direction: 'OUT' };
    case 'CARD': return { channel: 'CREDIT_CARD_CLOSURE', direction: 'OUT' };
    case 'RECEIVED': return { channel: c.method ?? '', direction: 'IN' };
    case 'SENT': return { channel: c.method ?? '', direction: 'OUT' };
    case 'SHOP': return { channel: c.method ?? '', direction: 'OUT' };
  }
}

export function caseCsv(c: CaseInput): string {
  const { channel, direction } = row(c);
  const cells = ['CHECK-1', c.date, cleanBank(c.bank) || 'BANK', direction, channel, c.amount || '1', 'FAILED', c.resolved ?? '', c.paid ?? ''];
  return `ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid\n${cells.map(cell).join(',')}\n`;
}

const WHAT: Record<Kind, string> = {
  ATM: 'the ATM debit without cash', RECEIVED: 'the money that was due to you', SENT: 'your payment', MANDATE: 'the auto-debit after you cancelled the mandate',
  SHOP: 'the payment at the shop', PROPERTY: 'returning your property papers', CREDIT: 'correcting your credit report', CARD: 'closing your credit card',
};
const DONE: Record<Kind, string> = {
  ATM: 'Money back', RECEIVED: 'Money arrived', SENT: 'Money back', MANDATE: 'Money back', SHOP: 'Money back', PROPERTY: 'Papers returned', CREDIT: 'Report corrected', CARD: 'Card closed',
};
const START: Record<Kind, string> = {
  ATM: 'Failed', RECEIVED: 'Sender debited', SENT: 'Failed', MANDATE: 'Debited', SHOP: 'Failed', PROPERTY: 'Loan closed', CREDIT: 'Complaint filed', CARD: 'Closure requested',
};

export function checkCase(c: CaseInput): Verdict {
  const csv = caseCsv(c);
  const base = { due: 0, per_day: 0, open: false, csv };
  if (parseDay(c.today) === null) return { ...base, outcome: 'CHECK', headline: 'Pick today\'s date', lines: [] };
  if (parseDay(c.date) === null) return { ...base, outcome: 'CHECK', headline: 'Pick the date it started', lines: [`We need the date ${START[c.kind].toLowerCase()}.`] };
  let s;
  try { s = scan(tableFrom('your case', csv), c.today); } catch (e) {
    if (e instanceof StopError) return { ...base, outcome: 'CHECK', headline: 'One of the dates is after today', lines: ['A date in the future cannot be late yet. Check the dates and try again.'] };
    throw e;
  }
  const o = s.ours[0];
  if (o) return owed(c, o, csv);
  const n = s.not_ours[0];
  if (n) {
    const who = n.owed_to === 'PAYEE' ? 'the person you were paying' : n.owed_to === 'PAYER' ? 'the person who paid you' : 'nobody: the rule gives a deadline but names no one to pay';
    return { ...base, outcome: 'NOT_YOURS', clause: n.clause, headline: 'This one is not owed to you', lines: [
      `For this kind of payment the RBI rule pays ${who}.`,
      n.owed_to === 'PAYEE' ? 'If the money left your account and did not reach them on time, tell them: they can claim it from their bank.' : '',
      `${n.clause}: ${n.basis}`, 'Copeybara never claims money that belongs to someone else.',
    ].filter(Boolean) };
  }
  const f = s.flags.find(x => x.left_out);
  const plain: Record<string, string> = {
    INCOMING_NEVER_CREDITED: 'The money has not arrived yet, so the delay cannot be dated: it may still reach you or go back to the sender. Check again once it lands.',
    BEFORE_RULE_IN_FORCE: `The deadline fell before this RBI rule came into force, so it does not apply. ${f?.reason ?? ''}`,
    SETTLED_BEFORE_TRANSACTION: 'The date it was put right is before the date it started. Check the two dates.',
    BAD_AMOUNT: 'Enter the amount as a number of rupees.',
    BAD_COMPENSATION_PAID: 'Enter compensation already received as a number of rupees, or leave it blank.',
    BAD_BANK: 'Enter the name of the bank or lender.',
    UNKNOWN_CHANNEL: 'Pick how the payment was made.',
  };
  return { ...base, outcome: 'CHECK', headline: f?.code === 'BEFORE_RULE_IN_FORCE' ? 'This rule did not apply yet' : 'Not enough to decide', lines: [plain[f?.code ?? ''] ?? f?.reason ?? 'The engine could not decide this case.'] };
}

function owed(c: CaseInput, o: OursRow, csv: string): Verdict {
  const law = RULE_CARD.laws[o.law];
  const open = o.settled_date === null;
  const end = o.settled_date ?? c.today;
  const lines = [
    `${START[c.kind]} ${nice(o.date)}. The deadline was ${nice(o.deadline)} (${plural(o.deadline_days, 'day')}).`,
    open ? `${DONE[c.kind]}: not yet, so we count to today, ${nice(c.today)}.` : `${DONE[c.kind]} ${nice(end)}.`,
    `${plural(o.days_late, 'day')} late × ${rs(o.per_day)} a day = ${rs(o.earned)}${o.received ? `, less ${rs(o.received)} already paid` : ''}.`,
  ];
  if (o.due === 0) {
    return { outcome: 'NOTHING_YET', headline: o.days_late === 0 ? 'Put right in time: nothing is owed' : 'Already paid in full', lines, due: 0, per_day: o.per_day, open, clause: o.clause, law: law.name, csv };
  }
  const opens = formatDay(parseDay(c.today)! + 30);
  const caveat: Partial<Record<Kind, string>> = {
    PROPERTY: 'The lender owes this where the delay is its fault, and must tell you the reason for any delay (para 6).',
    CREDIT: 'The bank or lender has 21 of the 30 days and the credit bureau the rest; whichever was late pays its share (para 2).',
    CARD: 'This applies once every due on the card is paid: the 7 working days count from then. Weekends and national holidays are skipped.',
  };
  return {
    outcome: 'OWED', headline: `${o.bank} owes you ${rs(o.due)}`, lines: [...lines, open ? `It grows by ${rs(o.per_day)} every day until it is put right.` : '', caveat[c.kind] ?? ''].filter(Boolean),
    due: o.due, per_day: o.per_day, open, clause: o.clause, law: law.name, csv,
    letter: letter(c.kind, c.today, o),
    escalate: { opens, last_day: formatDay(parseDay(opens)! + 90), url: CMS },
  };
}

/** The kind of case a register row is, for the wording of its letter. */
export function kindOf(o: OursRow): Kind {
  if (o.law === 'PROPERTY_DOCS') return 'PROPERTY';
  if (o.law === 'CREDIT_REPORT') return 'CREDIT';
  if (o.law === 'CREDIT_CARD') return 'CARD';
  if (o.channel === 'ATM') return 'ATM';
  if (o.channel === 'NACH_DEBIT_REVOKED') return 'MANDATE';
  return o.direction === 'IN' ? 'RECEIVED' : 'SENT';
}

/** A claim letter a person can send themselves, for one row the engine found owed to them. */
/** `who` signs the letter: the person's name and the account or loan number the claim is on, when they gave them. */
export function letter(kind: Kind, today: string, o: OursRow, who?: { name?: string; account?: string }): string {
  const law = RULE_CARD.laws[o.law];
  const c = { kind, today };
  const open = o.settled_date === null;
  return [
    `To: The Grievance Redressal Officer, ${o.bank}`,
    `Date: ${nice(c.today)}`,
    `Subject: Compensation due under ${law.id.split(',')[0]} (${law.name.toLowerCase()})`,
    '',
    'Dear Sir or Madam,',
    '',
    `On ${nice(o.date)} ${c.kind === 'PROPERTY' ? 'I repaid my loan in full' : c.kind === 'CREDIT' ? 'I filed a complaint asking you to correct my credit information' : c.kind === 'CARD' ? 'I asked you to close my credit card, with no dues outstanding' : `${WHAT[c.kind]} began${o.amount > 100 ? ` (amount ${rs(o.amount)})` : ''}`}. Under ${law.id.split(',')[0]} dated ${nice(law.date)}, "${law.title}", ${o.law === 'FAILED_PAYMENTS' ? `Annex row ${o.annex}` : o.annex}, this had to be put right by ${nice(o.deadline)}.`,
    open ? `As of ${nice(c.today)} it still has not been.` : `It was put right on ${nice(o.settled_date!)}.`,
    `That is ${plural(o.days_late, 'day')} late. At ${rs(o.per_day)} per day the compensation is ${rs(o.earned)}${o.received ? `, of which ${rs(o.received)} has been paid` : ''}. I request that you credit ${rs(o.due)} to my account${open ? `, with ${rs(o.per_day)} for each further day until this is resolved` : ''}, and confirm in writing.`,
    law === RULE_CARD.laws.FAILED_PAYMENTS ? 'The circular requires this compensation to be paid without waiting for a complaint.' : '',
    '',
    `If this is not resolved within 30 days, I will take it to the RBI Ombudsman at ${CMS}.`,
    '',
    'Yours faithfully,',
    who?.name?.trim() || '[Your name]',
    who?.account?.trim() ? `${kind === 'PROPERTY' ? 'Loan' : kind === 'CARD' ? 'Card' : kind === 'CREDIT' ? 'Complaint' : 'Account'} number: ${who.account.trim()}` : '[Account or loan number]',
    '',
    `Figures worked out by Copeybara's rule engine from the dates above. Not legal advice.`,
  ].filter((l, i, xs) => l !== '' || xs[i - 1] !== '').join('\n');
}

/** Public grievance addresses for the person to send their own letter to. Only addresses the banks publish for
 *  complaints; for any other bank the mail opens with no address, to fill from the bank's Grievance Redressal page. */
const GRIEVANCE: [RegExp, string][] = [
  [/\b(SBI|STATE BANK)\b/i, 'gm.customer@sbi.co.in'],
  [/\bICICI\b/i, 'headservicequality@icicibank.com'],
  [/\bAXIS\b/i, 'nodal.officer@axisbank.com'],
];
export function grievanceEmail(bank: string): string { return GRIEVANCE.find(([re]) => re.test(bank))?.[1] ?? ''; }
/** A mail the person sends themselves: to the bank's grievance desk, with the letter as the body. */
export function mailtoFor(bank: string, text: string): string {
  const subject = /^Subject: (.*)$/m.exec(text)?.[1] ?? 'Compensation due under RBI rules';
  return `mailto:${grievanceEmail(bank)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
}
