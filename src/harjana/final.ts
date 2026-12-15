import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, config } from '../config.ts';
import { checkReport, type Report } from '../report.ts';
import { draftReport, loadScan } from './audit.ts';
import { StopError, type Scan } from './engine.ts';
import { bookedKey, filingsFor, readRegister, type Filing } from './register.ts';
import { bankTable, clauses, headerLine, otherSections, oursTable, rs, totalsLine } from './render.ts';

// The last step of an audit. The model says only what happened to each bank's claim (FILED, or HELD with the
// reviewer's reason); that is checked against the filing register. The report itself, every figure with the rows
// it cites, is built here from the engine and put through the report check, and the final text is written by code.

export interface BankStatus { bank: string; status: 'FILED' | 'HELD'; reason?: string }
export interface AuditArgs { file: string; as_of?: string; banks?: BankStatus[]; ledger_held_reason?: string }
export interface Finished {
  accepted: boolean; errors: string[];
  /** What the tool returns to the model. */
  text: string;
  /** The checked report, with every figure citing its rows. Saved under out/audits/. */
  report?: Report;
  /** The lines the final message to the user must carry. */
  relay?: string[];
}

const clean = (s?: string) => String(s ?? '').replace(/[|\r\n`]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
const up = (s: string) => s.trim().replace(/\s+/g, ' ').toUpperCase();
/** One saved report per audited file, so a run can be found by the file it was given. */
export const auditPath = (file: string, ext: 'json' | 'md') => join(config.reportsDir, 'audits', `${file.replace(/[^A-Za-z0-9._-]+/g, '_')}.${ext}`);

function save(file: string, report: Report, text: string): void {
  mkdirSync(join(config.reportsDir, 'audits'), { recursive: true });
  writeFileSync(auditPath(file, 'json'), JSON.stringify(report, null, 2));
  writeFileSync(auditPath(file, 'md'), text + '\n');
}

export function finishAudit(a: AuditArgs): Finished {
  const reject = (errors: string[]): Finished => ({ accepted: false, errors, text: `REPORT REJECTED: ${errors.join('; ')}. Fix exactly these and call submit_report again.` });
  let s: Scan;
  let sha: string;
  try {
    ({ scan: s, sha256: sha } = loadScan(a.file, a.as_of));
  } catch (e) {
    if (!(e instanceof StopError)) throw e;
    // The file cannot be audited. The report says so and claims nothing.
    const stop = `STOP: ${e.message}. Nothing was scanned, filed or booked.`;
    const report: Report = { title: 'Audit stopped', summary: `The file could not be audited: ${e.message}.`, ...(a.as_of ? { as_of: a.as_of } : {}), figures: [], flags: [{ severity: 'blocker', message: `STOP: ${e.message}`, sources: [] }] };
    save(a.file, report, stop);
    return { accepted: true, errors: [], report, relay: [stop], text: `REPORT ACCEPTED. Send this to the user as your final message, word for word:\n\n${stop}` };
  }

  // Statuses come from the filing register, never from the model's say-so.
  const errors: string[] = [];
  const reg = readRegister();
  const filings = filingsFor(reg, s.file, sha);
  const filed = new Map(filings.map(f => [f.bank, f]));
  const stated = new Map((a.banks ?? []).map(b => [up(b.bank), b]));
  const held = new Map<string, string>();
  for (const b of s.by_bank.filter(x => x.due > 0)) {
    const st = stated.get(b.bank);
    if (!st) errors.push(`bank ${b.bank} has ${rs(b.due)} due and is missing from "banks": list it FILED, or HELD with the reviewer's reason`);
    else if (st.status === 'FILED' && !filed.has(b.bank)) errors.push(`bank ${b.bank} is reported FILED but the filing register has no filing for it`);
    else if (st.status === 'HELD' && filed.has(b.bank)) errors.push(`bank ${b.bank} is reported HELD but the filing register shows ${filed.get(b.bank)!.id}`);
    else if (st.status === 'HELD' && !clean(st.reason)) errors.push(`bank ${b.bank} is HELD without a reason: quote the reviewer's words`);
    else if (st.status === 'HELD') held.set(b.bank, clean(st.reason));
    else if (st.status !== 'FILED') errors.push(`bank ${b.bank} status must be FILED or HELD`);
  }
  for (const name of stated.keys()) if (!s.by_bank.some(b => b.bank === name && b.due > 0)) errors.push(`bank ${name} has nothing due in this file and cannot be ${stated.get(name)!.status}`);

  let ledger = 'nothing to book';
  if (filings.length) {
    const refs = filings.flatMap(f => f.claims.map(c => c.ref));
    const journals = [...new Set(refs.map(r => reg.booked[bookedKey(s.file, sha, r)]).filter(Boolean))];
    if (refs.every(r => reg.booked[bookedKey(s.file, sha, r)])) ledger = `POSTED ${journals.join(', ')} for ${rs(filings.reduce((x, f) => x + f.amount, 0))}`;
    else if (!clean(a.ledger_held_reason)) errors.push("filed claims are not booked: call post_ledger_entry, or if it was denied pass ledger_held_reason with the reviewer's words");
    else ledger = `NOT POSTED. Reviewer said: "${clean(a.ledger_held_reason)}"`;
  }
  if (errors.length) return reject(errors);

  // The report is built here from the engine, then put through the same check as any report:
  // every figure recomputed from the rows it cites. A figure that failed would be a bug, and is refused, not shown.
  const report = draftReport(s, a.as_of);
  const traced = checkReport(report);
  if (!traced.ok) return reject(traced.errors);
  const full = finalText(s, filings, held, ledger);
  save(s.file, report, full);
  const shown = finalText(s, filings, held, ledger, MESSAGE_ROWS, relative(ROOT, auditPath(s.file, 'md')));
  return { accepted: true, errors: [], report, relay: [headerLine(s), totalsLine(s)], text: `REPORT ACCEPTED: every figure matches its cited rows, every recipient matches the rule card, every status matches the filing register.\nSend the report below to the user as your final message, word for word and complete.\n\n${shown}` };
}

/** The lines of a saved report that the final message must carry: the as-of line and the totals, or the stop. */
export function relayLines(file: string): string[] {
  const text = readFileSync(auditPath(file, 'md'), 'utf8');
  if (text.startsWith('STOP')) return [text.trim()];
  return text.split('\n').filter(l => l.startsWith('**AS OF ') || l.startsWith('**Totals:**'));
}

/** Rows shown per table in the message the model relays. The saved report always has every row. */
export const MESSAGE_ROWS = 30;

export function finalText(s: Scan, filings: Filing[], held: Map<string, string>, ledger: string, maxRows = Infinity, fullReport = ''): string {
  const filed = new Map(filings.map(f => [f.bank, f]));
  const claims = s.ours.filter(c => c.due > 0);
  const rest = s.ours.filter(c => c.due <= 0);
  const heldTotal = s.by_bank.filter(b => b.due > 0 && !filed.has(b.bank)).reduce((x, b) => x + b.due, 0);
  // A long register is shown in part, with the count left over and where the rest is.
  const cut = <T>(xs: T[]) => xs.slice(0, maxRows);
  const more = (n: number) => (n > maxRows ? [`_${n - maxRows} more row(s) are in the full report: \`${fullReport}\`. Every row is counted in the totals._`] : []);
  // Claims keep the file's row order; only when the table is cut short do the largest amounts come first.
  const biggest = claims.length > maxRows ? [...claims].sort((x, y) => y.due - x.due || x.row - y.row) : claims;
  const shown: Scan = { ...s, not_ours: cut(s.not_ours), not_failed: cut(s.not_failed), flags: cut(s.flags) };
  const [notOursHead, notOursBody, notFailedHead, notFailedBody, flagsHead, flagsBody] = otherSections(shown);
  return [
    headerLine(s),
    `### Claims: compensation owed to us and not received (${claims.length})`,
    claims.length ? oursTable(cut(biggest), c => (filed.has(c.bank) ? `FILED ${filed.get(c.bank)!.id}` : 'HELD')) : 'None. Nothing is owed to us that has not already arrived.',
    ...more(claims.length),
    `### Other rows owed to us, nothing to claim (${rest.length})`,
    rest.length ? oursTable(cut(rest)) : 'None.',
    ...more(rest.length),
    notOursHead.replace(`(${shown.not_ours.length})`, `(${s.not_ours.length})`), notOursBody, ...more(s.not_ours.length),
    notFailedHead.replace(`(${shown.not_failed.length})`, `(${s.not_failed.length})`), notFailedBody, ...more(s.not_failed.length),
    `### Flags (${s.flags.length}; ${s.flags.filter(f => f.left_out).length} rows left out)`, flagsBody, ...more(s.flags.length),
    '### Totals and filings',
    totalsLine(s),
    ...(s.by_bank.length ? [bankTable(s, bank => {
      const b = s.by_bank.find(x => x.bank === bank)!;
      const f = filed.get(bank);
      if (b.due <= 0) return 'no claim';
      return f ? `**FILED** ${f.id} for ${rs(f.amount)} (as of ${f.as_of})` : `**HELD**, not filed. Reviewer said: "${held.get(bank) ?? ''}"`;
    })] : []),
    `**Filed:** ${rs(filings.reduce((x, f) => x + f.amount, 0))} · **Held:** ${rs(heldTotal)} · **Ledger:** ${ledger}`,
    ...(filings.length ? [`**Documents:** ${filings.map(f => `\`outbox/claims/${f.id}/\``).join(', ')} (grievance letter and escalation pack for each).`] : []),
    ...clauses(s),
    '_Mock grievance desk and mock ledger; synthetic data. Not legal or accounting advice._',
  ].join('\n\n');
}

/** The submit_report arguments a scan leads to: the file, the typed as-of date, and each bank's status for the model to fill in. */
export function submitArgs(s: Scan, asOfTyped?: string | null): object {
  return {
    file: s.file, ...(asOfTyped ? { as_of: asOfTyped } : {}),
    banks: s.by_bank.filter(b => b.due > 0).map(b => ({ bank: b.bank, status: 'FILED or HELD', reason: "only when HELD: the reviewer's words" })),
  };
}
