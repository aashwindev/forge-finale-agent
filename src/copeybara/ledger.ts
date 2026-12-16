import { mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { config } from '../config.ts';
import { formatPaise, toPaise } from '../data.ts';
import { sha256 } from './audit.ts';
import { Refused } from './claims.ts';
import { bookedKey, filedByBank, filingsFor, readRegister, writeRegister, type Journal } from './register.ts';
import { rs, table } from './render.ts';

// post_ledger_entry: books "compensation receivable" for claims that were actually filed.
// The entries the model passes are compared with the filing register; a bank that was denied,
// or an amount that is not the filed amount, cannot be booked.

export interface LedgerArgs { file: string; file_sha256: string; entries: { bank: string; amount: string }[]; total: string }

export function postLedgerEntry(a: LedgerArgs): { status: 'POSTED' | 'ALREADY_POSTED'; journal?: Journal; text: string } {
  const sha = sha256(a.file);
  if (sha !== a.file_sha256) throw new Refused('INPUT_CHANGED', `The file's sha256 is now ${sha}, not ${a.file_sha256}.`, 'posted');
  const reg = readRegister();
  const filings = filingsFor(reg, a.file, sha);
  if (!filings.length) throw new Refused('NOTHING_FILED', 'The filing register has no filed claim for this file. Only filed claims can be booked.', 'posted');
  // One entry per bank: everything filed for it, a supplementary filing included.
  const banks = [...filedByBank(reg, a.file, sha)].map(([bank, x]) => ({ bank, amount: x.amount }));
  const want = banks.map(b => ({ bank: b.bank, amount: formatPaise(b.amount) }));
  const wantTotal = filings.reduce((x, f) => x + f.amount, 0);
  const expected = JSON.stringify({ entries: want, total: formatPaise(wantTotal) });
  const key = (bank: string, paise: number | null) => `${bank.trim().replace(/\s+/g, ' ').toUpperCase()}=${paise}`;
  const given = (a.entries ?? []).map(e => key(e.bank, toPaise(e.amount))).sort().join('|');
  if (given !== banks.map(b => key(b.bank, b.amount)).sort().join('|')) throw new Refused('LEDGER_MISMATCH', `Entries must be exactly the filed claims in the register: ${expected}.`, 'posted');
  if (toPaise(a.total) !== wantTotal) throw new Refused('LEDGER_MISMATCH', `Total ${a.total} differs from the register: ${expected}.`, 'posted');

  const lines: Journal['lines'] = [];
  const earlier: string[] = [];
  for (const f of filings) for (const c of f.claims) {
    if (reg.booked[bookedKey(a.file, sha, f.id, c.ref)]) earlier.push(`${f.id}/${c.ref}`);
    else lines.push({ bank: f.bank, ref: c.ref, amount: c.due, filing_id: f.id });
  }
  // Each claim is booked once. A repeat, or a second call after one more bank is filed, books only what is new.
  if (!lines.length) return { status: 'ALREADY_POSTED', text: `ALREADY_POSTED: every filed claim is already booked (${[...new Set(Object.entries(reg.booked).filter(([k]) => k.startsWith(`${a.file}|${sha}|`)).map(([, j]) => j))].join(', ')}). Nothing was posted again.` };

  reg.seq.journal += 1;
  const journal: Journal = { id: `HRJ-J-${String(reg.seq.journal).padStart(4, '0')}`, file: a.file, file_sha256: sha, as_of: filings.map(f => f.as_of).sort().at(-1)!, total: lines.reduce((x, l) => x + l.amount, 0), lines, recorded_at: new Date().toISOString() };
  for (const l of lines) reg.booked[bookedKey(a.file, sha, l.filing_id, l.ref)] = journal.id;
  reg.journals.push(journal);
  mkdirSync(join(config.outboxDir, 'ledger'), { recursive: true });
  writeFileSync(join(config.outboxDir, 'ledger', `${journal.id}.md`), ledgerEntry(journal));
  appendFileSync(join(config.outboxDir, 'ledger.jsonl'), JSON.stringify({ id: journal.id, at: journal.recorded_at, total: formatPaise(journal.total), lines: journal.lines.map(l => ({ ...l, amount: formatPaise(l.amount) })) }) + '\n');
  writeRegister(reg);
  return { status: 'POSTED', journal, text: `POSTED: ${journal.id}. Dr Compensation receivable / Cr Bank compensation income, ${rs(journal.total)} across ${lines.length} claim line(s)${lines.length <= 10 ? `: ${lines.map(l => `${l.ref} ${rs(l.amount)}`).join(', ')}` : ''}.${earlier.length ? ` Booked earlier and skipped: ${earlier.join(', ')}.` : ''} Mock ledger, no real books changed.` };
}

export function ledgerEntry(j: Journal): string {
  return [
    `# Ledger entry ${j.id}`,
    `Mock ledger · booked as of ${j.as_of} · ${j.file} (sha256 ${j.file_sha256})`,
    table(['line', 'account', 'debit', 'credit', 'claim', 'filing'], j.lines.flatMap((l, i) => [
      [`${i + 1}a`, `Dr Compensation receivable (${l.bank})`, rs(l.amount), '', l.ref, l.filing_id],
      [`${i + 1}b`, 'Cr Bank compensation income', '', rs(l.amount), l.ref, l.filing_id],
    ])),
    `**Total:** ${rs(j.total)}`,
    '_Not accounting advice. Synthetic data._',
  ].join('\n\n') + '\n';
}
