import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { formatPaise, loadTable, resolveInput, type Table } from '../data.ts';
import type { Figure, Flag, Report } from '../report.ts';
import { StopError, scan, type Scan } from './engine.ts';

// Glue between the rule engine and the tools: load a register, and turn a scan into the report
// the agent submits. The report's figures each cite their rows, so submit_report can recompute them.

export const sha256 = (file: string) => createHash('sha256').update(readFileSync(resolveInput(file))).digest('hex');

export function loadScan(file: string, asOf?: string | null): { scan: Scan; sha256: string } {
  let table: Table;
  // A file the loader refuses (missing, not a CSV, a nameless column, a shifted row) is a stop like any other:
  // the cause is named and nothing is audited.
  try { table = loadTable(file); } catch (e) { throw new StopError((e as Error).message.replace(/\.$/, '')); }
  return { scan: scan(table, asOf), sha256: sha256(file) };
}

/** The figures a complete report must carry: the four totals, and the amount due from each bank that owes something. */
export function requiredFigures(s: Scan): Figure[] {
  if (!s.ours.length) return [];
  const all = s.ours.map(c => c.cite);
  const fig = (label: string, metric: Figure['metric'], paise: number, sources: string[]): Figure => ({ label, value: formatPaise(paise), op: 'rule', metric, sources });
  return [
    fig('Total due', 'due', s.totals.due, all),
    fig('Total earned', 'earned', s.totals.earned, all),
    fig('Total received', 'received', s.totals.received, all),
    fig('Principal stuck', 'principal_stuck', s.totals.principal_stuck, all),
    ...s.by_bank.filter(b => b.due > 0).map(b => fig(`Due from ${b.bank}`, 'due', b.due, s.ours.filter(c => c.bank === b.bank).map(c => c.cite))),
  ];
}

/** One flag per row the engine could not decide (warning) or whose note it quarantined (info). */
export function requiredFlags(s: Scan): Flag[] {
  return s.flags.map(f => ({ severity: f.left_out ? 'warning' as const : 'info' as const, message: `${f.code}: ${f.reason}`, sources: [f.cite] }));
}

export function draftReport(s: Scan, asOfTyped?: string | null): Report {
  const due = s.by_bank.filter(b => b.due > 0);
  const summary = due.length
    ? `As of ${s.as_of}, compensation of Rs ${formatPaise(s.totals.due)} is owed to us and not received, from ${due.map(b => b.bank).join(', ')}. ${s.not_ours.length} failed payment(s) are owed to someone else and carry no claim; ${s.flags.filter(f => f.left_out).length} row(s) were flagged and left out.`
    : `As of ${s.as_of}, no compensation is owed to us that has not already arrived. ${s.not_ours.length} failed payment(s) are owed to someone else; ${s.flags.filter(f => f.left_out).length} row(s) were flagged and left out.`;
  return { title: `Failed-payment compensation audit: ${s.file}`, summary, ...(asOfTyped ? { as_of: asOfTyped } : {}), figures: requiredFigures(s), flags: requiredFlags(s) };
}
