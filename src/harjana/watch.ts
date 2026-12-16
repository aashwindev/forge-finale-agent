import { listInputs } from '../data.ts';
import { loadScan } from './audit.ts';
import { claimCalls } from './claims.ts';
import { StopError } from './engine.ts';
import { followUp, type FollowCase } from './followup.ts';
import { readRegister } from './register.ts';
import { rs, table } from './render.ts';

// The monthly watch: what a scheduled, read-only agent reports on the 1st of each month. Two questions, answered by code:
//   1. Every claim filed so far: has the bank paid, how much is still owed today, and is the Ombudsman route open?
//   2. Every register in inputs/: how much does the law say is owed that nobody has claimed yet?
// It reads the filing register and the inputs and changes nothing. Filing stays with a person, in an audit run.

const STAGE: Record<FollowCase['stage'], string> = {
  ESCALATE: 'Ombudsman route open', WAITING: 'Bank still inside its 30 days', LAPSED: 'Ombudsman window passed', CLOSED: 'Paid in full',
};

export function watchText(today: string): string {
  const reg = readRegister();
  const filings = Object.values(reg.filings);
  const out: string[] = [`**MONTHLY WATCH, ${today}** (read-only: nothing was filed, booked or sent)`];

  // 1. Filed claims, each read again from its own register as of today: an unsettled payment or unreturned paper keeps accruing.
  const cases: FollowCase[] = [];
  const skipped: string[] = [];
  for (const file of [...new Set(filings.map(f => f.file))].sort()) {
    try { cases.push(...followUp(filings.filter(f => f.file === file), loadScan(file, today).scan).cases); }
    catch (e) { if (e instanceof StopError || /not found|outside/i.test((e as Error).message)) skipped.push(file); else throw e; }
  }
  out.push(`### Claims filed (${cases.length})`);
  out.push(cases.length ? table(['bank', 'file', 'filings', 'filed on', 'claimed', 'paid since', 'owed today', 'stage', 'next date'],
    cases.map(c => [c.bank, c.file, c.filings.join(', '), c.filed_on, rs(c.claimed), rs(c.paid_since), `**${rs(c.due_now)}**`, STAGE[c.stage],
      c.stage === 'WAITING' ? `route opens ${c.opens}` : c.stage === 'ESCALATE' ? `file by ${c.last_day} (escalation pack under outbox/claims/${c.filings[0]}/)` : ''])) : 'No claims have been filed yet.');
  if (skipped.length) out.push(`Not re-read (file changed, missing or dated after today): ${skipped.join(', ')}.`);

  // 2. Money found but not claimed: each register in inputs/, at its own latest date, against what is already filed.
  const unclaimed: (string | number)[][] = [];
  for (const { file } of listInputs().filter(f => f.file.startsWith('inputs/') && /\.csv$/i.test(f.file))) {
    try {
      const { scan, sha256 } = loadScan(file);
      const calls = claimCalls(scan, sha256, reg);
      if (calls.length) unclaimed.push([file, scan.as_of, calls.map(c => c.bank).join(', '), `**${rs(calls.reduce((a, c) => a + Math.round(Number(c.amount) * 100) - Math.round(Number(c.already_filed ?? 0) * 100), 0))}**`]);
    } catch (e) { if (!(e instanceof StopError)) throw e; }
  }
  out.push(`### Owed but not yet claimed (${unclaimed.length} register${unclaimed.length === 1 ? '' : 's'})`);
  out.push(unclaimed.length ? table(['register', 'as of', 'banks', 'unclaimed'], unclaimed) + '\n\nRun an audit on each to file these; every claim waits for a person to approve it.' : 'Nothing unclaimed in inputs/.');

  const owed = cases.reduce((a, c) => a + c.due_now, 0);
  out.push(`**Summary:** ${rs(owed)} still owed on filed claims; ${cases.filter(c => c.stage === 'ESCALATE').length} case(s) ready for the Ombudsman; ${unclaimed.length} register(s) with money not yet claimed.`);
  return out.join('\n\n');
}
