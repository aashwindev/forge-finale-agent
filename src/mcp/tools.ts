import { z } from 'zod';
import { cell, formatPaise, listInputs, loadTable, ref, toPaise } from '../data.ts';
import { checkReport, saveReport, type Report } from '../report.ts';
import { StopError, registerFields, showCell } from '../harjana/engine.ts';
import { scanText } from '../harjana/render.ts';
import { loadScan } from '../harjana/audit.ts';
import { claimCalls, fileClaim } from '../harjana/claims.ts';
import { postLedgerEntry } from '../harjana/ledger.ts';
import { draftAudit, finishAudit } from '../harjana/final.ts';

// The agent's tools. TrueForge decides when to call them; anything that sends a
// message or changes a record is listed in the agent's require_approval_for_tools,
// so TrueForge pauses for a human before the handler below ever runs.
// Actions go to a mock outbox (outbox/): no real money or messages move.

export interface ToolSpec {
  name: string;
  description: string;
  inputSchema: z.ZodRawShape;
  annotations: { readOnlyHint?: boolean; destructiveHint?: boolean; idempotentHint?: boolean; openWorldHint?: boolean };
  handler(args: any): Promise<unknown>;
}

const READ = { readOnlyHint: true, openWorldHint: false };
const sourcesSchema = z.array(z.string()).describe('Source references, e.g. ["data/samples/a.csv#row=3"]');

export const tools: ToolSpec[] = [
  {
    name: 'list_inputs',
    description: 'List the input files available to read (inputs/ and data/samples/).',
    inputSchema: {},
    annotations: READ,
    handler: async () => ({ files: listInputs() }),
  },
  {
    name: 'read_table',
    description: 'Read rows of a CSV input. Each row comes with its source reference (file#row=N). In a payment register the note column is withheld, accounts are masked, and any cell that is not plain data shows as [withheld]. Not needed for an audit: scan_failed_payments decides every row.',
    inputSchema: {
      file: z.string().describe('Path from list_inputs'),
      offset: z.number().int().min(0).optional().describe('Rows to skip (default 0)'),
      limit: z.number().int().min(1).max(500).optional().describe('Rows to return (default 200, max 500)'),
    },
    annotations: READ,
    handler: async ({ file, offset = 0, limit = 200 }) => {
      const t = loadTable(file);
      const fields = registerFields(t);
      const rows = t.rows.slice(offset, offset + limit).map((r, i) => ({
        ref: ref(file, offset + i + 1),
        ...Object.fromEntries(t.header.map((h, c) => [h, fields ? showCell(fields[c], r[c] ?? '') : (r[c] ?? '').trim()])),
      }));
      return { file, columns: t.header, total_rows: t.rows.length, offset, rows, more: offset + rows.length < t.rows.length };
    },
  },
  {
    name: 'sum_column',
    description: 'Add up an amount column in code (exact, in paise). Optionally only rows where another column equals a value, or only the listed rows. Returns the total and the rows it used.',
    inputSchema: {
      file: z.string(),
      column: z.string().describe('Amount column to add up'),
      where_column: z.string().optional(),
      where_equals: z.string().optional(),
      rows: z.array(z.number().int().min(1)).optional().describe('Only these row numbers'),
    },
    annotations: READ,
    handler: async ({ file, column, where_column, where_equals, rows }) => {
      const t = loadTable(file);
      const fields = registerFields(t);
      const picked = ((rows as number[] | undefined) ?? t.rows.map((_, i) => i + 1)).filter((n: number) => where_column === undefined || cell(t, n, where_column) === where_equals);
      let total = 0;
      const skipped: { ref: string; value: string }[] = [];
      const used: string[] = [];
      for (const n of picked) {
        const p = toPaise(cell(t, n, column));
        // A cell that is not a number is echoed only in the shape its field allows, never as free text.
        if (p === null) skipped.push({ ref: ref(file, n), value: fields ? showCell(fields[t.header.indexOf(column)], cell(t, n, column)) : cell(t, n, column) });
        else { total += p; used.push(ref(file, n)); }
      }
      return { column, total: formatPaise(total), count: used.length, sources: used, skipped_not_numeric: skipped };
    },
  },
  {
    name: 'scan_failed_payments',
    description: 'Audit a payment register for compensation banks owe on failed payments (RBI turnaround-time circular). A rule engine decides every row from the rule card: owed to us (with deadline, days late, earned, received, due), owed to someone else (listed, no amount), not a failed payment, or flagged. Returns every decision with its source row, and the report to pass to submit_report. This is the only source of figures: never compute or change one yourself. Changes nothing.',
    inputSchema: {
      file: z.string().describe('Path from list_inputs, e.g. "inputs/register.csv"'),
      as_of: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('The as-of date the user typed, as YYYY-MM-DD. Omit it when the user typed no date: the latest date in the file is used.'),
    },
    annotations: READ,
    handler: async ({ file, as_of }) => {
      try {
        const { scan: s, sha256 } = loadScan(file, as_of);
        const calls = claimCalls(s, sha256);
        const next = calls.length
          ? `Call file_claim once per bank, one call at a time, in this order. Each call waits for a human reviewer:\n\n${calls.map((c, i) => `${i + 1}. file_claim ${JSON.stringify(c)}`).join('\n')}`
          : 'No bank has a shortfall owed to us. Do not call file_claim or post_ledger_entry.';
        return `${scanText(s)}\n\n---\n\n## Next steps (written by code; copy every argument exactly)\n\n${next}\n\n## Report to pass to submit_report (written by code; copy it exactly)\n\n${JSON.stringify(draftAudit(s, as_of))}`;
      } catch (e) {
        // A stop is a final answer about the input, not a tool failure: it is returned as text to relay word for word.
        if (e instanceof StopError) return `STOP: ${e.message}. Nothing was scanned, filed or booked.\n\nReport to pass to submit_report: ${JSON.stringify({ file, ...(as_of ? { as_of } : {}), title: 'Audit stopped', summary: `The file could not be audited: ${e.message}.`, figures: [], flags: [{ severity: 'blocker', message: `STOP: ${e.message}`, sources: [] }] })}`;
        throw e;
      }
    },
  },
  {
    name: 'submit_report',
    description: 'Submit the final result, last step of every run. Every figure is checked against the inputs in code: op "rule" is recomputed by the rule engine from the cited rows, "value" must equal the cited cell, "sum" the sum of the column over the cited rows, "count" the number of cited rows. For an audit, pass the report from scan_failed_payments with each bank marked FILED or HELD: nothing the engine found may be missing, and every status must agree with the filing register. A rejection lists what to fix. On success it returns the final report text to send to the user word for word.',
    inputSchema: {
      title: z.string(),
      summary: z.string().describe('Two or three plain sentences for the person who will approve this'),
      as_of: z.string().optional().describe('The as-of date the user typed (YYYY-MM-DD), exactly as passed to scan_failed_payments. Omit if none was typed.'),
      figures: z.array(z.object({
        label: z.string(),
        value: z.string(),
        op: z.enum(['value', 'sum', 'count', 'rule']),
        column: z.string().optional(),
        metric: z.enum(['earned', 'received', 'due', 'principal_stuck']).optional().describe('For op "rule": the rule engine amount this figure is'),
        sources: sourcesSchema,
      })),
      file: z.string().optional().describe('The register audited, exactly as scanned'),
      banks: z.array(z.object({
        bank: z.string(),
        status: z.enum(['FILED', 'HELD']).describe('FILED if file_claim returned FILED or ALREADY_FILED; HELD if the reviewer denied it'),
        reason: z.string().max(300).optional().describe("Required when HELD: the reviewer's denial reason, quoted"),
      })).optional().describe('One entry for every bank with an amount due'),
      ledger_held_reason: z.string().max(300).optional().describe("Only when post_ledger_entry was denied: the reviewer's reason, quoted"),
      flags: z.array(z.object({
        severity: z.enum(['info', 'warning', 'blocker']),
        message: z.string(),
        sources: sourcesSchema,
      })).describe('Problems in the input (missing fields, duplicates, suspicious entries). Empty if none.'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: async (report: Report & { file?: string }) => {
      if (report.file) {
        const done = finishAudit({ ...report, file: report.file });
        if (done.accepted) saveReport(report);
        return done.text;
      }
      const check = checkReport(report);
      if (!check.ok) return { accepted: false, errors: check.errors };
      return { accepted: true, saved_to: saveReport(report) };
    },
  },
  {
    name: 'file_claim',
    description: "File one bank's compensation claim with the grievance desk (mock: a letter and an escalation pack are written under outbox/claims/ and the filing is recorded). Sends a message, so it requires human approval. Copy the arguments exactly from scan_failed_payments. The file is hashed and the rule engine run again here: a changed file, a different amount, or a claim that is not owed to us is refused. A repeat returns ALREADY_FILED and files nothing.",
    inputSchema: {
      bank: z.string().max(40).describe('The bank the claim goes to'),
      amount: z.string().describe('Total rupees due from this bank, exactly as scanned, e.g. "300.00"'),
      claim_ids: z.array(z.string().max(40)).min(1).describe('Refs of the claims at this bank, exactly as scanned'),
      as_of: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The as-of date on line 1 of the scan'),
      file: z.string().describe('The register, exactly as scanned'),
      file_sha256: z.string().length(64).describe('The file hash from the scan'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    handler: async (args) => fileClaim(args).text,
  },
  {
    name: 'post_ledger_entry',
    description: 'Book "Dr Compensation receivable / Cr Bank compensation income" for filed claims (mock: written under outbox/ledger/). Changes records, so it requires human approval. Call it once, after the last file_claim, with one entry per FILED bank as each file_claim result printed it. Entries are checked against the filing register: a bank that was not filed, or a different amount, is refused. A repeat returns ALREADY_POSTED.',
    inputSchema: {
      total: z.string().describe('Sum of the entries, e.g. "800.00"'),
      entries: z.array(z.object({ bank: z.string().max(40), amount: z.string() })).min(1).describe('One entry per FILED bank'),
      file: z.string().describe('The register, exactly as scanned'),
      file_sha256: z.string().length(64).describe('The file hash from the scan'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: async (args) => postLedgerEntry(args).text,
  },
];

/** Tools that change something. Kept in sync with the agent spec by a unit test. */
export const ACTION_TOOLS = tools.filter(t => t.annotations.readOnlyHint === false && t.name !== 'submit_report').map(t => t.name);
