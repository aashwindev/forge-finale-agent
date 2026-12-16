import { importStatement, statementDate, type Imported } from './statement.ts';

// Bank alert emails in, the same statement pairing out. Each alert that says money was debited or credited becomes
// one statement line (date, narration, reference, amount); everything else (statements ready, offers) is skipped and
// counted. The pairing, the channel and every rupee stay with importStatement and the rule engine. Pure, browser-safe.

export interface MailRead extends Imported { emails: number; alerts: number; ignored: number; bank: string | null }

const AMOUNT = /(?:INR|Rs\.?|₹)\s*([\d,]+(?:\.\d{1,2})?)/i;
const DATE = /\b(\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4}|\d{1,2}[ -](?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[ -,]+\d{2,4})\b/i;
const BANKS = ['State Bank of India', 'SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak', 'Bank of Baroda', 'Punjab National Bank', 'Yes Bank', 'IDFC First', 'Canara Bank', 'Union Bank'];

/** Split pasted or exported mail into messages: `---` lines, or a new `From:` header. */
export function splitMail(text: string): string[] {
  return text.replace(/\r/g, '').split(/^\s*-{3,}\s*$|(?=^From:)/m).map(s => s.trim()).filter(Boolean);
}

function channelWords(t: string): string {
  if (/\bATM\b|cash withdrawal/i.test(t)) return 'ATM WDL';
  if (/\bIMPS\b/i.test(t)) return 'IMPS';
  if (/\bUPI\b/i.test(t)) return /merchant|store|shop|\bpay to\b/i.test(t) ? 'UPI MERCHANT' : 'UPI';
  if (/\b(NACH|ACH|ECS)\b|auto-?debit|mandate/i.test(t)) return 'ACH D-';
  if (/\bPOS\b|card (?:payment|purchase)/i.test(t)) return 'POS';
  return 'TXN';
}

export function readMail(text: string, bank?: string): MailRead {
  const msgs = splitMail(text);
  const rows: string[] = [];
  let detected: string | null = null;
  for (const m of msgs) {
    detected ??= BANKS.find(b => new RegExp(`\\b${b}\\b`, 'i').test(m)) ?? null;
    const body = m.split('\n').filter(l => !/^(From|To|Subject|Date):/i.test(l)).join(' ');
    const debit = /\bdebited\b|\bwithdrawn\b|\bspent\b/i.test(body), credit = /\bcredited\b|\brefund(?:ed)?\b|\breversed\b/i.test(body);
    const amt = AMOUNT.exec(body)?.[1], date = DATE.exec(body)?.[1];
    const iso = date ? statementDate(date.replace(/,/g, ' ').replace(/\s+/g, ' ')) : null;
    if (!amt || !iso || debit === credit) continue;
    const ref = (body.match(/\d{9,}/g) ?? []).sort((a, b) => b.length - a.length)[0] ?? '';
    const back = credit && /revers|refund|returned|credited back|failed/i.test(body);
    const words = `${back ? 'REV ' : ''}${channelWords(body)} ${ref}`.trim();
    const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
    rows.push([iso, words, ref, debit ? amt : '', credit ? amt : ''].map(cell).join(','));
  }
  const name = bank?.trim() || detected || 'My bank';
  const r = importStatement(`Date,Narration,Ref No,Withdrawal Amt.,Deposit Amt.\n${rows.join('\n')}\n`, name);
  return { ...r, emails: msgs.length, alerts: rows.length, ignored: msgs.length - rows.length, bank: detected };
}
