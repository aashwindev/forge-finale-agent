import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { config } from '../config.ts';

// The mock systems of record: the grievance-desk filing register and the ledger.
// One JSON file under outbox/, written atomically. Only approved action tools write it.
// Nothing here leaves the machine: no real bank is contacted and no real books change.

export interface Filing {
  id: string; file: string; file_sha256: string; as_of: string; bank: string; amount: number;
  /** `received` is what the bank had already paid on that payment when this was filed; filings from before it was recorded lack it. */
  claims: { ref: string; row: number; due: number; received?: number }[]; recorded_at: string;
  /** Earlier filings for the same bank and file that this one adds to: only what has accrued since is claimed. */
  supplements?: string[];
}
export interface Journal { id: string; file: string; file_sha256: string; as_of: string; total: number; lines: { bank: string; ref: string; amount: number; filing_id: string }[]; recorded_at: string }
export interface Register { seq: { filing: number; journal: number }; filings: Record<string, Filing>; booked: Record<string, string>; journals: Journal[] }

const path = () => join(config.outboxDir, 'register.json');

export function readRegister(): Register {
  const empty: Register = { seq: { filing: 0, journal: 0 }, filings: {}, booked: {}, journals: [] };
  return existsSync(path()) ? { ...empty, ...JSON.parse(readFileSync(path(), 'utf8')) } : empty;
}

export function writeRegister(r: Register): void {
  mkdirSync(config.outboxDir, { recursive: true });
  const tmp = `${path()}.${process.pid}.tmp`;
  writeFileSync(tmp, JSON.stringify(r, null, 2));
  renameSync(tmp, path());
}

/** A filing is for one bank in one exact file: same path, same bytes. */
export const filingKey = (file: string, sha: string, bank: string) => `${file}|${sha}|${bank}`;
/** A claim line is booked once per filing, so a supplementary filing books only its own amount. */
export const bookedKey = (file: string, sha: string, filingId: string, ref: string) => `${file}|${sha}|${filingId}/${ref}`;
export const filingsFor = (r: Register, file: string, sha: string) =>
  Object.values(r.filings).filter(f => f.file === file && f.file_sha256 === sha).sort((a, b) => a.bank.localeCompare(b.bank) || a.id.localeCompare(b.id));

/** What the register shows per bank for one file: the filings and the total already claimed. */
export function filedByBank(r: Register, file: string, sha: string): Map<string, { ids: string[]; amount: number; filings: Filing[] }> {
  const m = new Map<string, { ids: string[]; amount: number; filings: Filing[] }>();
  for (const f of filingsFor(r, file, sha)) {
    const x = m.get(f.bank) ?? { ids: [], amount: 0, filings: [] };
    x.ids.push(f.id); x.amount += f.amount; x.filings.push(f);
    m.set(f.bank, x);
  }
  return m;
}
