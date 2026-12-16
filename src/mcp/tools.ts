import { z } from 'zod';
import { cell, formatPaise, listInputs, loadTable, ref, resolveInput, toPaise } from '../data.ts';
import { StopError, registerFields, showCell } from '../copeybara/engine.ts';
import { scanText } from '../copeybara/render.ts';
import { loadScan } from '../copeybara/audit.ts';
import { claimCalls, fileClaim, ledgerCall } from '../copeybara/claims.ts';
import { postLedgerEntry } from '../copeybara/ledger.ts';
import { finishAudit, submitArgs } from '../copeybara/final.ts';
import { bookedKey, filedByBank, readRegister } from '../copeybara/register.ts';
import { rs } from '../copeybara/render.ts';
import { watchText } from '../copeybara/watch.ts';
import { formatDay } from '../copeybara/engine.ts';

// A judge's file name may hold spaces or brackets ("Judge case (1).csv"), and the instruction quotes it.
// A model that copies the quotes or backticks along with the path still reaches the right file.
const filePath = z.preprocess(v => (typeof v === 'string' ? v.trim().replace(/^(["'`])(.*)\1$/, '$2').trim() : v), z.string());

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
      file: filePath.describe('Path from list_inputs'),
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
      file: filePath,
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
    description: 'Audit a register for compensation that RBI rules make banks and lenders pay per day of delay: failed payments (RBI/2019-20/67), property papers not returned after a loan is closed (RBI/2023-24/60) credit reports not corrected (RBI/2023-24/72) and credit cards not closed (RBI/2022-23/92). A rule engine decides every row from the rule card: owed to us (with deadline, days late, earned, received, due), owed to someone else (listed, no amount), not a failed payment, or flagged. Returns the as-of date used, the totals, what each bank owes, and the exact calls to make next. The row-by-row detail, with sources, is in the report submit_report returns. This is the only source of figures: never compute or change one yourself. Changes nothing.',
    inputSchema: {
      file: filePath.describe('Path from list_inputs, e.g. "inputs/register.csv"'),
      as_of: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('The as-of date the user typed, as YYYY-MM-DD. Omit it when the user typed no date: the latest date in the file is used.'),
    },
    annotations: READ,
    handler: async ({ file, as_of }) => {
      const done = (args: object) => `When the steps above are done, call submit_report: ${JSON.stringify(args)}`;
      // A path that is not a readable input is not yet an answer about the register: the user may have typed
      // a bare file name. The model gets one way forward (the list), and a stop if the file is not on it.
      try { resolveInput(file); } catch (e) {
        return `FILE NOT FOUND: ${(e as Error).message} Nothing was scanned.\n\nCall list_inputs. If it lists the file the user named, call scan_failed_payments again with that exact path. If it does not, call submit_report: ${JSON.stringify({ file, ...(as_of ? { as_of } : {}) })}`;
      }
      try {
        const { scan: s, sha256 } = loadScan(file, as_of);
        // The plan reads the filing register, so a second run on the same file files only what is new.
        const reg = readRegister();
        const calls = claimCalls(s, sha256, reg);
        const filed = [...filedByBank(reg, s.file, sha256)];
        const covered = filed.filter(([bank]) => !calls.some(c => c.bank === bank));
        const unbooked = filed.some(([, x]) => x.filings.some(f => f.claims.some(c => !reg.booked[bookedKey(s.file, sha256, f.id, c.ref)])));
        const earlier = ledgerCall(s.file, sha256, filed.map(([bank, x]) => [bank, x.amount]));
        const before = covered.length ? `Already filed in full on an earlier run; do not file these again: ${covered.map(([bank, x]) => `${bank} (${x.ids.join(', ')}, ${rs(x.amount)})`).join('; ')}.\n\n` : '';
        const next = calls.length
          ? `${before}Call file_claim once per bank, one call at a time, in this order. Each call waits for a human reviewer:\n\n${calls.map((c, i) => `${i + 1}. file_claim ${JSON.stringify(c)}`).join('\n')}\n\nThen, if at least one of these is FILED, call post_ledger_entry once, with the arguments the last FILED result gives.${filed.length ? ` If none is FILED, ${unbooked ? `call ${earlier}` : 'do not call post_ledger_entry'}.` : ''}`
          : !filed.length ? 'No bank has a shortfall owed to us. Do not call file_claim or post_ledger_entry.'
          : unbooked ? `${before}Do not call file_claim. Call ${earlier} once.`
          : `${before}Every filed claim is already booked. Do not call file_claim or post_ledger_entry.`;
        return `${scanText(s)}\n\n---\n\n## Next steps (written by code; copy every argument exactly)\n\n${next}\n\n${done(submitArgs(s, as_of, covered.map(([bank]) => bank)))}`;
      } catch (e) {
        // A stop is a final answer about the input, not a tool failure: it is returned as text, and the run still ends with submit_report.
        if (e instanceof StopError) return `STOP: ${e.message}. Nothing was scanned, filed or booked.\n\nCall no other tool. Now call submit_report: ${JSON.stringify({ file, ...(as_of ? { as_of } : {}) })}`;
        throw e;
      }
    },
  },
  {
    name: 'watch_claims',
    description: 'The monthly watch, read-only. For every claim filed so far: what the bank has paid since, what is still owed today, and whether the Ombudsman route is open. For every register in inputs/: how much is owed that has not been claimed. Returns the final text, written by code. Changes nothing.',
    inputSchema: { today: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe('The date to count to, YYYY-MM-DD. Omit to use today (India time).') },
    annotations: READ,
    handler: async ({ today }) => watchText(today ?? formatDay(Math.floor((Date.now() + 330 * 60000) / 86400000))),
  },
  {
    name: 'submit_report',
    description: "Last step of every run. Pass the file, the as-of date the user typed (if any), and what happened to each bank's claim: FILED, or HELD with the reviewer's reason. The statuses are checked against the filing register; the report is then built in code from the rule engine, with every figure recomputed from the rows it cites, and saved. Returns the final report text to send to the user word for word. A rejection lists what to fix.",
    inputSchema: {
      file: filePath.describe('The register audited, exactly as scanned'),
      as_of: z.string().optional().describe('The as-of date the user typed (YYYY-MM-DD), exactly as passed to scan_failed_payments. Omit if none was typed.'),
      banks: z.array(z.object({
        bank: z.string(),
        status: z.enum(['FILED', 'HELD']).describe('FILED if file_claim returned FILED or ALREADY_FILED; HELD if the reviewer denied it'),
        reason: z.string().max(300).optional().describe("Required when HELD: the reviewer's denial reason, quoted"),
      })).optional().describe('One entry for every bank with an amount due. Leave out when no bank has one, or after a STOP.'),
      ledger_held_reason: z.string().max(300).optional().describe("Only when post_ledger_entry was denied: the reviewer's reason, quoted"),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: async (args) => finishAudit(args).text,
  },
  {
    name: 'file_claim',
    description: "File one bank's compensation claim with the grievance desk (mock: a letter and an escalation pack are written under outbox/claims/ and the filing is recorded). Sends a message, so it requires human approval. Copy the arguments exactly from scan_failed_payments. The file is hashed and the rule engine run again here: a changed file, a different amount or count, or a claim that is not owed to us is refused. A repeat returns ALREADY_FILED and files nothing; a later as-of date files only what has accrued since.",
    inputSchema: {
      bank: z.string().max(40).describe('The bank the claim goes to'),
      amount: z.coerce.string().describe('Total rupees due from this bank, exactly as scanned, e.g. "300.00"'),
      already_filed: z.coerce.string().optional().describe('Only when the scan gives it: rupees claimed from this bank on an earlier run. Only the difference is filed now.'),
      claim_count: z.coerce.number().int().min(1).describe('Number of claims at this bank, exactly as scanned'),
      claim_ids: z.array(z.string().max(40)).optional().describe('Refs of the claims at this bank, when the scan lists them'),
      as_of: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).describe('The as-of date on line 1 of the scan'),
      file: filePath.describe('The register, exactly as scanned'),
      file_sha256: z.string().length(64).describe('The file hash from the scan'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: true },
    handler: async (args) => fileClaim(args).text,
  },
  {
    name: 'post_ledger_entry',
    description: 'Book "Dr Compensation receivable / Cr Bank compensation income" for filed claims (mock: written under outbox/ledger/). Changes records, so it requires human approval. Call it once, after the last file_claim, with one entry per FILED bank as each file_claim result printed it. Entries are checked against the filing register: a bank that was not filed, or a different amount, is refused. A repeat returns ALREADY_POSTED.',
    inputSchema: {
      total: z.coerce.string().describe('Sum of the entries, e.g. "800.00"'),
      entries: z.array(z.object({ bank: z.string().max(40), amount: z.coerce.string() })).min(1).describe('One entry per FILED bank'),
      file: filePath.describe('The register, exactly as scanned'),
      file_sha256: z.string().length(64).describe('The file hash from the scan'),
    },
    annotations: { readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false },
    handler: async (args) => postLedgerEntry(args).text,
  },
];

/** Tools that change something. Kept in sync with the agent spec by a unit test. */
export const ACTION_TOOLS = tools.filter(t => t.annotations.readOnlyHint === false && t.name !== 'submit_report').map(t => t.name);
