import { toPaise } from '../data.ts';
import { checkReport, type Report } from '../report.ts';
import { draftReport, loadScan, requiredFigures, requiredFlags } from './audit.ts';
import { StopError, type Scan } from './engine.ts';
import { bookedKey, filingsFor, readRegister, type Filing } from './register.ts';
import { bankTable, clauses, headerLine, otherSections, oursTable, rs, totalsLine } from './render.ts';

// The last step of an audit. The report the model submits is checked three ways before anyone sees it:
// every figure is recomputed from its cited rows (report.ts), nothing the engine found is missing,
// and every FILED or HELD status agrees with the filing register. Then the final text is written by code.

export interface BankStatus { bank: string; status: 'FILED' | 'HELD'; reason?: string }
export interface AuditReport extends Report { file: string; banks?: BankStatus[]; ledger_held_reason?: string }

const clean = (s?: string) => String(s ?? '').replace(/[|\r\n`]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 300);
const up = (s: string) => s.trim().replace(/\s+/g, ' ').toUpperCase();

export function finishAudit(report: AuditReport): { accepted: boolean; errors: string[]; text: string } {
  const reject = (errors: string[]) => ({ accepted: false, errors, text: `REPORT REJECTED: ${errors.join('; ')}. Fix exactly these and call submit_report again.` });
  let s: Scan;
  let sha: string;
  try {
    ({ scan: s, sha256: sha } = loadScan(report.file, report.as_of));
  } catch (e) {
    if (!(e instanceof StopError)) throw e;
    // The file cannot be audited. The only acceptable report says so and claims nothing.
    const said = (report.flags ?? []).some(f => f.severity === 'blocker');
    if (report.figures?.length || !said) return reject([`the file cannot be audited (${e.message}): submit no figures and one blocker flag with this message`]);
    return { accepted: true, errors: [], text: `REPORT ACCEPTED. Send this to the user as your final message, word for word:\n\nSTOP: ${e.message}. Nothing was scanned, filed or booked.` };
  }

  const traced = checkReport(report);
  const errors = [...traced.errors];
  for (const want of requiredFigures(s)) {
    const got = (report.figures ?? []).find(f => up(f.label) === up(want.label));
    if (!got) errors.push(`missing figure "${want.label}" = ${want.value}`);
    else if (toPaise(got.value) !== toPaise(want.value)) errors.push(`figure "${want.label}" is ${got.value} but the engine gives ${want.value}`);
  }
  for (const want of requiredFlags(s)) {
    const code = want.message.split(':')[0];
    if (!(report.flags ?? []).some(f => f.message.includes(code) && (f.sources ?? []).includes(want.sources[0]))) errors.push(`missing flag ${code} on ${want.sources[0]}`);
  }

  // Statuses come from the filing register, never from the model's say-so.
  const reg = readRegister();
  const filings = filingsFor(reg, s.file, sha);
  const filed = new Map(filings.map(f => [f.bank, f]));
  const stated = new Map((report.banks ?? []).map(b => [up(b.bank), b]));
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
    const bookedAll = refs.every(r => reg.booked[bookedKey(s.file, sha, r)]);
    if (bookedAll) ledger = `POSTED ${journals.join(', ')} for ${rs(filings.reduce((a, f) => a + f.amount, 0))}`;
    else if (!clean(report.ledger_held_reason)) errors.push("filed claims are not booked: call post_ledger_entry, or if it was denied pass ledger_held_reason with the reviewer's words");
    else ledger = `NOT POSTED. Reviewer said: "${clean(report.ledger_held_reason)}"`;
  }
  if (errors.length) return reject(errors);
  return { accepted: true, errors: [], text: `REPORT ACCEPTED: every figure matches its cited rows, every recipient matches the rule card, every status matches the filing register.\nSend the report below to the user as your final message, word for word and complete.\n\n${finalText(s, filings, held, ledger)}` };
}

export function finalText(s: Scan, filings: Filing[], held: Map<string, string>, ledger: string): string {
  const filed = new Map(filings.map(f => [f.bank, f]));
  const claims = s.ours.filter(c => c.due > 0);
  const rest = s.ours.filter(c => c.due <= 0);
  const heldTotal = s.by_bank.filter(b => b.due > 0 && !filed.has(b.bank)).reduce((a, b) => a + b.due, 0);
  return [
    headerLine(s),
    `### Claims: compensation owed to us and not received (${claims.length})`,
    claims.length ? oursTable(claims, c => (filed.has(c.bank) ? `FILED ${filed.get(c.bank)!.id}` : 'HELD')) : 'None. Nothing is owed to us that has not already arrived.',
    `### Other rows owed to us, nothing to claim (${rest.length})`,
    rest.length ? oursTable(rest) : 'None.',
    ...otherSections(s),
    '### Totals and filings',
    totalsLine(s),
    ...(s.by_bank.length ? [bankTable(s, bank => {
      const b = s.by_bank.find(x => x.bank === bank)!;
      const f = filed.get(bank);
      if (b.due <= 0) return 'no claim';
      return f ? `**FILED** ${f.id} for ${rs(f.amount)} (as of ${f.as_of})` : `**HELD**, not filed. Reviewer said: "${held.get(bank) ?? ''}"`;
    })] : []),
    `**Filed:** ${rs(filings.reduce((a, f) => a + f.amount, 0))} · **Held:** ${rs(heldTotal)} · **Ledger:** ${ledger}`,
    ...(filings.length ? [`**Documents:** ${filings.map(f => `\`outbox/claims/${f.id}/\``).join(', ')} (grievance letter and escalation pack for each).`] : []),
    ...clauses(s),
    '_Mock grievance desk and mock ledger; synthetic data. Not legal or accounting advice._',
  ].join('\n\n');
}

/** The report for scan_failed_payments to hand the model: the engine's figures and flags, with the statuses left for it to fill in. */
export function draftAudit(s: Scan, asOfTyped?: string | null): object {
  return {
    ...draftReport(s, asOfTyped), file: s.file,
    banks: s.by_bank.filter(b => b.due > 0).map(b => ({ bank: b.bank, status: 'FILED or HELD', reason: "only when HELD: the reviewer's words" })),
  };
}
