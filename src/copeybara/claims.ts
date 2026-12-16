import { appendFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, config } from '../config.ts';
import { formatPaise, toPaise } from '../data.ts';
import { loadScan } from './audit.ts';
import { PAYMENTS_LAW, RULE_CARD, formatDay, parseDay, type OursRow, type Scan } from './engine.ts';
import { filedByBank, filingKey, readRegister, writeRegister, type Filing, type Register } from './register.ts';
import { rs, table } from './render.ts';

// file_claim: files one bank's compensation claim with the mock grievance desk.
// A human has approved the call by the time this runs, so the approval must mean exactly what the
// reviewer saw. The file is hashed again and the engine run again here; if the file, the claims or
// the amount differ from what the engine now says, nothing is filed.

export class Refused extends Error {
  constructor(public code: string, message: string, nothing = 'filed') { super(`REFUSED: ${code}. ${message} Nothing was ${nothing}.`); }
}

export interface ClaimArgs { file: string; file_sha256: string; as_of: string; bank: string; claim_count: number; claim_ids?: string[]; amount: string; already_filed?: string }

/** The post_ledger_entry call for a set of filed banks: one entry per bank, and their total. */
export const ledgerCall = (file: string, sha: string, banks: [string, number][]) =>
  `post_ledger_entry ${JSON.stringify({ file, file_sha256: sha, entries: banks.map(([bank, amount]) => ({ bank, amount: formatPaise(amount) })), total: formatPaise(banks.reduce((a, [, x]) => a + x, 0)) })}`;

/** A claim lists its refs for the reviewer when there are few. A long one states the count; the letter lists every row. */
export const MAX_LISTED_CLAIMS = 10;

const normBank = (s: string) => String(s ?? '').trim().replace(/\s+/g, ' ').toUpperCase();
const sameSet = (a: string[], b: string[]) => a.length === b.length && [...a].sort().join('\u0000') === [...b].sort().join('\u0000');

/**
 * The exact file_claim calls a scan supports: one per bank with an amount due that the register does not already cover.
 * A bank filed on an earlier as-of date gets a call only if more has accrued since; `already_filed` then tells the
 * reviewer how much of `amount` was claimed before, and only the difference is filed.
 */
export function claimCalls(s: Scan, sha: string, reg: Register = readRegister()): ClaimArgs[] {
  const filed = filedByBank(reg, s.file, sha);
  return s.by_bank.filter(b => b.due > (filed.get(b.bank)?.amount ?? 0)).map(b => ({
    bank: b.bank, amount: formatPaise(b.due),
    ...(filed.has(b.bank) ? { already_filed: formatPaise(filed.get(b.bank)!.amount) } : {}),
    claim_count: b.claim_ids.length,
    ...(b.claim_ids.length <= MAX_LISTED_CLAIMS ? { claim_ids: b.claim_ids } : {}),
    as_of: s.as_of, file: s.file, file_sha256: sha,
  }));
}

/**
 * The filing a claim for this bank would record, and the rows it covers. A later as-of date claims only what has
 * accrued since the earlier filings, row by row. file_claim records it; the reviewer screen shows its letter first.
 */
export function draftFiling(s: Scan, sha: string, bank: string, reg: Register, id: string): { filing: Filing; claims: OursRow[] } {
  const row = s.by_bank.find(b => b.bank === bank);
  if (!row) throw new Refused('NOTHING_DUE', `No shortfall is owed to us at ${bank}.`);
  const before = filedByBank(reg, s.file, sha).get(bank);
  const claimed = before?.amount ?? 0;
  const earlier = new Map<string, number>();
  for (const f of before?.filings ?? []) for (const c of f.claims) earlier.set(c.ref, (earlier.get(c.ref) ?? 0) + c.due);
  const claims = s.ours.filter(c => c.bank === bank && c.due > (earlier.get(c.ref) ?? 0));
  const filing: Filing = {
    id, file: s.file, file_sha256: sha, as_of: s.as_of, bank, amount: row.due - claimed,
    claims: claims.map(c => ({ ref: c.ref, row: c.row, due: c.due - (earlier.get(c.ref) ?? 0), received: c.received })), recorded_at: new Date().toISOString(),
    ...(before ? { supplements: before.ids } : {}),
  };
  return { filing, claims };
}

export function fileClaim(a: ClaimArgs): { status: 'FILED' | 'ALREADY_FILED'; filing: Filing; text: string } {
  if (!a.as_of) throw new Refused('AS_OF_REQUIRED', 'file_claim binds the as-of date: pass the date on line 1 of the scan.');
  const { scan: s, sha256: sha } = loadScan(a.file, a.as_of);
  if (sha !== a.file_sha256) throw new Refused('INPUT_CHANGED', `The file's sha256 is now ${sha}, not ${a.file_sha256}: it changed after the scan.`);
  const bank = normBank(a.bank);
  for (const id of a.claim_ids ?? []) {
    const foreign = s.not_ours.find(n => n.ref === id);
    if (foreign) throw new Refused('NOT_OWED_TO_US', `${id} is owed to ${foreign.owed_to} (${foreign.clause}), not to us.`);
    const mine = s.ours.find(c => c.ref === id);
    if (!mine) throw new Refused('UNKNOWN_CLAIM_ID', `${id} is not a row owed to us in this file.`);
    if (mine.bank !== bank) throw new Refused('WRONG_BANK', `${id} belongs to ${mine.bank}, not ${bank}.`);
  }
  const row = s.by_bank.find(b => b.bank === bank);
  if (!row || row.due <= 0) throw new Refused('NOTHING_DUE', `No shortfall is owed to us at ${bank}.`);
  // The file hash, the as-of date, the bank, the amount and the count fix the claims exactly; listed refs are checked as well.
  if (Number(a.claim_count) !== row.claim_ids.length) throw new Refused('CLAIM_COUNT_MISMATCH', `The engine finds ${row.claim_ids.length} claim(s) for ${bank}, not ${a.claim_count}.`);
  if (a.claim_ids && !sameSet(a.claim_ids, row.claim_ids)) throw new Refused('CLAIM_IDS_MISMATCH', `The engine's claims for ${bank} are [${row.claim_ids.slice(0, MAX_LISTED_CLAIMS).join(', ')}${row.claim_ids.length > MAX_LISTED_CLAIMS ? ', …' : ''}].`);
  if (toPaise(a.amount) !== row.due) throw new Refused('AMOUNT_MISMATCH', `Amount ${a.amount} differs from the engine's ${formatPaise(row.due)} for ${bank}.`);

  const reg = readRegister();
  const key = filingKey(s.file, sha, bank);
  const before = filedByBank(reg, s.file, sha).get(bank);
  const claimed = before?.amount ?? 0;
  // Every result carries the whole ledger call for what the register holds so far, so the model copies one line and never adds anything up.
  const entry = (total: number) => {
    const banks = new Map([...filedByBank(reg, s.file, sha)].map(([b, x]) => [b, x.amount]));
    banks.set(bank, total);
    return `After the last file_claim, call: ${ledgerCall(s.file, sha, [...banks].sort(([x], [y]) => x.localeCompare(y)))}`;
  };
  // A repeat is answered from the register and files nothing, so a retry or a replayed approval is harmless.
  if (before && row.due <= claimed) {
    const last = before.filings.at(-1)!;
    return { status: 'ALREADY_FILED', filing: last, text: `ALREADY_FILED: ${bank} was filed as ${before.ids.join(', ')} for ${rs(claimed)} (as of ${last.as_of}). Nothing was filed again.\n${entry(claimed)}` };
  }
  if (a.already_filed !== undefined && toPaise(a.already_filed) !== claimed) throw new Refused('ALREADY_FILED_MISMATCH', `The register shows ${formatPaise(claimed)} already filed for ${bank}, not ${a.already_filed}. Scan again.`);

  reg.seq.filing += 1;
  const { filing, claims } = draftFiling(s, sha, bank, reg, `HRJ-F-${String(reg.seq.filing).padStart(4, '0')}`);
  const dir = join(config.outboxDir, 'claims', filing.id);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'grievance_letter.md'), grievanceLetter(bank, claims, filing));
  writeFileSync(join(dir, 'escalation_pack.md'), escalationPack(bank, claims, filing));
  // "Sending" is an append to a local file. No network, no real recipient.
  appendFileSync(join(config.outboxDir, 'messages.jsonl'), JSON.stringify({ id: filing.id, at: filing.recorded_at, to: `${bank} grievance desk (mock)`, amount: formatPaise(filing.amount), claims: filing.claims.map(c => c.ref) }) + '\n');
  reg.filings[before ? `${key}|${filing.id}` : key] = filing;
  writeRegister(reg);
  const rel = relative(ROOT, dir);
  return { status: 'FILED', filing, text: `FILED: ${filing.id}. ${bank}, ${rs(filing.amount)} for ${filing.claims.length <= MAX_LISTED_CLAIMS ? filing.claims.map(c => c.ref).join(', ') : `${filing.claims.length} claims`}, as of ${filing.as_of}.${before ? ` Supplements ${before.ids.join(', ')}: ${rs(claimed)} was claimed before, and only what accrued since is claimed now.` : ''} Sent to the mock grievance desk.\nLetter: ${rel}/grievance_letter.md\nEscalation pack: ${rel}/escalation_pack.md\n${entry(claimed + filing.amount)}` };
}

export function grievanceLetter(bank: string, claims: OursRow[], f: Filing): string {
  const accounts = [...new Set(claims.map(c => c.account_last4).filter(Boolean))];
  const stuck = claims.reduce((a, c) => a + c.principal_stuck, 0);
  const basis = new Map(claims.map(c => [c.clause, c.basis]));
  const laws = lawsOf(claims);
  const onlyPayments = laws.length === 1 && laws[0] === RULE_CARD.laws[PAYMENTS_LAW];
  return [
    `# Claim for compensation: ${onlyPayments ? 'delayed resolution of failed transactions' : laws.map(l => l.name.toLowerCase()).join('; ')}`,
    `**Filing ${f.id}** · mock grievance desk (synthetic data; nothing is sent to a real bank)`,
    `**To:** The Grievance Redressal Officer, ${bank}`,
    `**Date:** ${f.as_of}${accounts.length ? ` · **Account(s) ending:** ${accounts.join(', ')}` : ''}`,
    `**Amount claimed:** ${rs(f.amount)}`,
    f.supplements?.length ? `This supplements filing ${f.supplements.join(', ')}. The transactions below are still due ${rs(claims.reduce((a, c) => a + c.due, 0))} in all as of ${f.as_of}; ${rs(claims.reduce((a, c) => a + c.due, 0) - f.amount)} of that was claimed before, and ${rs(f.amount)} has accrued since and is claimed now.` : '',
    ...laws.map(l => `Under ${l.id} dated ${l.date}, "${l.title}": ${l.rule_text}${l.now_in ? ` (${l.now_in}.)` : ''}`),
    `The ${onlyPayments ? 'transactions' : 'matters'} below were resolved after the deadline, or are still open, and the compensation has not been credited in full:`,
    table(['ref', 'direction', 'channel', 'clause', 'T', 'deadline', 'R (settled)', 'days late', 'per day', 'earned', 'received', 'due', 'source row'],
      claims.map(c => [c.ref, c.direction, c.channel, c.clause, c.date, c.deadline, c.settled_date ?? `not settled as of ${f.as_of}`, c.days_late, rs(c.per_day), rs(c.earned), rs(c.received), rs(c.due), c.cite])),
    '**Why this is owed to us**',
    [...basis].map(([clause, b]) => `- ${clause}: ${b}`).join('\n'),
    claims.some(c => c.direction === 'IN') ? "For incoming (IN) transactions, T is the date the payer was debited, taken from the payer's debit advice; your records settle it." : '',
    stuck > 0 ? `Principal of ${rs(stuck)} is still not reversed as of ${f.as_of}; compensation continues at Rs ${RULE_CARD.compensation_per_day_inr} per day until it is.` : '',
    claims.some(c => c.law !== PAYMENTS_LAW && c.settled_date === null) ? `The matters marked "not settled" are still open as of ${f.as_of}; compensation continues per day until they are resolved.` : '',
    `Please credit ${rs(f.amount)} to the account and confirm in writing.`,
    `_Figures computed by the rule engine from ${f.file} (sha256 ${f.file_sha256}), as of ${f.as_of}. Not legal advice._`,
  ].filter(Boolean).join('\n\n') + '\n';
}

/** What to take to the RBI Ombudsman if the bank does not resolve the claim. Dates are computed from the filing date. */
export function escalationPack(bank: string, claims: OursRow[], f: Filing): string {
  const opens = formatDay(parseDay(f.as_of)! + 30);
  return [
    `# Ombudsman escalation pack: ${bank}`,
    `Prepared with filing ${f.id}. Use only if the bank does not resolve the claim. The dates below are computed by code from the filing date; confirm the scheme's current timelines before relying on them.`,
    table(['field', 'value'], [
      ['Regulated entity complained against', bank],
      ['Date of complaint to the bank', f.as_of],
      ['Bank reference', f.id],
      ['Nature of complaint', `Compensation not credited under ${lawsOf(claims).map(l => `${l.id.split(',')[0]} (${l.name.toLowerCase()})`).join('; ')}`],
      ['Amount claimed', rs(f.amount)],
      ['Transactions', claims.map(c => c.ref).join(', ')],
      ['Ombudsman route opens (filing date + 30 days)', opens],
      ['Last day to file (90 days after that)', formatDay(parseDay(opens)! + 90)],
    ]),
    "Attach: the grievance letter, the payer's debit advice for each IN transaction, and the account statement lines for each reference.",
    '_Not legal advice. Synthetic data._',
  ].join('\n\n') + '\n';
}

/** The laws a set of claims comes under, in rule-card order. */
const lawsOf = (claims: OursRow[]) => Object.entries(RULE_CARD.laws).filter(([id]) => claims.some(c => c.law === id)).map(([, l]) => l);
