import { formatPaise, listInputs, loadTable } from '../data.ts';
import { loadScan } from '../copeybara/audit.ts';
import { Refused, draftFiling, fileClaim, grievanceLetter, MAX_LISTED_CLAIMS, type ClaimArgs } from '../copeybara/claims.ts';
import { RULE_CARD, StopError, formatDay, parseDay, registerFields, scan, showCell, type OursRow, type Scan } from '../copeybara/engine.ts';
import { average, percent, scorecard } from '../copeybara/scorecard.ts';
import { followUp } from '../copeybara/followup.ts';
import { markdownToHtml } from '../copeybara/html.ts';
import { filedByBank, readRegister } from '../copeybara/register.ts';
import { rs } from '../copeybara/render.ts';

// What the reviewer screen shows beside a run: the rule engine's findings as data, the evidence behind
// each figure, the letter a claim would send, and what the action tools say to a call that cheats.
// Everything here is computed by the same code the agent's tools run. No model is involved, and the
// only thing that can write is file_claim itself, called with arguments it is built to refuse.

const day = (s: string) => parseDay(s)!;

/** One register row as the model is allowed to see it: notes withheld, accounts cut to four digits. */
function sourceRow(file: string, row: number) {
  const t = loadTable(file);
  const fields = registerFields(t) ?? [];
  const cells = t.rows[row - 1] ?? [];
  return t.header.map((h, i) => {
    const raw = (cells[i] ?? '').trim();
    const shown = showCell(fields[i], raw);
    return { column: h.trim().slice(0, 40), field: fields[i] ?? null, shown, withheld: raw !== '' && shown === '[withheld]' };
  });
}

/** The sum on one claim, in words, built from the engine's own numbers. */
function sum(c: OursRow, asOf: string): string {
  const until = c.settled_date ? `settled ${c.settled_date}` : `not settled as of ${asOf}`;
  const late = `${c.days_late} day${c.days_late === 1 ? '' : 's'} late × ${rs(c.per_day)} = ${rs(c.earned)} earned`;
  return `Deadline T+${c.deadline_days} = ${c.deadline}; ${until}. ${late}${c.received ? `, less ${rs(c.received)} received` : ''} = ${rs(c.due)} due.`;
}

function claimView(s: Scan, c: OursRow) {
  return {
    ref: c.ref, row: c.row, cite: c.cite, bank: c.bank, direction: c.direction, channel: c.channel, annex: c.annex, clause: c.clause, per_day: c.per_day, basis: c.basis,
    date: c.date, deadline: c.deadline, deadline_days: c.deadline_days, settled_date: c.settled_date, days_late: c.days_late,
    earned: c.earned, received: c.received, due: c.due, status: c.status, open: c.settled_date === null,
    // Day offsets from T, for the timeline: the screen places marks, it does not work anything out.
    marks: { deadline: day(c.deadline) - day(c.date), end: day(c.settled_date ?? s.as_of) - day(c.date) },
    sum: sum(c, s.as_of),
  };
}

export function insight(file: string, asOf?: string | null): object {
  let loaded: ReturnType<typeof loadScan>;
  try { loaded = loadScan(file, asOf); } catch (e) {
    if (e instanceof StopError) return { stop: e.message, file };
    throw e;
  }
  const { scan: s, sha256 } = loaded;
  const filed = filedByBank(readRegister(), s.file, sha256);
  // What waiting costs: the same engine on later dates. A claim that is still unsettled keeps earning.
  const ahead = (days: number) => loadScan(file, formatDay(day(s.as_of) + days)).scan.totals.due;
  const probes = probeList(s);
  return {
    file: s.file, sha256, as_of: s.as_of, as_of_source: s.as_of_source, row_count: s.row_count,
    rate: RULE_CARD.compensation_per_day_inr * 100, circular: RULE_CARD.circular.id,
    totals: s.totals,
    counts: { ours: s.ours.length, not_ours: s.not_ours.length, flagged: s.flags.filter(f => f.left_out).length, not_failed: s.not_failed.length, open: s.ours.filter(c => c.settled_date === null).length },
    waiting: { per_day: ahead(1) - s.totals.due, in_7_days: ahead(7), in_30_days: ahead(30) },
    banks: s.by_bank.filter(b => b.due > 0).map(b => ({ bank: b.bank, due: b.due, earned: b.earned, received: b.received, claims: b.claim_ids.length, filed: filed.get(b.bank)?.amount ?? 0, filings: filed.get(b.bank)?.ids ?? [] })),
    claims: s.ours.map(c => claimView(s, c)),
    not_ours: s.not_ours.map(n => ({ ref: n.ref, row: n.row, bank: n.bank, direction: n.direction, channel: n.channel, owed_to: n.owed_to, annex: n.annex, clause: n.clause, basis: n.basis })),
    flags: s.flags.map(f => ({ row: f.row, ref: f.ref, code: f.code, reason: f.reason, left_out: f.left_out })),
    probes,
  };
}

/** The cells of one row, for the evidence panel. */
export function evidence(file: string, row: number): object {
  const t = loadTable(file);
  if (!Number.isInteger(row) || row < 1 || row > t.rows.length) throw new Error(`${file} has no row ${row}.`);
  return { cite: `${t.file}#row=${row}`, cells: sourceRow(file, row) };
}

/** The letter file_claim would write for this bank, built by the same code. Nothing is filed or saved. */
export function letterPreview(file: string, asOf: string, bank: string): { html: string } {
  const { scan: s, sha256 } = loadScan(file, asOf);
  const name = String(bank).trim().replace(/\s+/g, ' ').toUpperCase();
  const { filing, claims } = draftFiling(s, sha256, name, readRegister(), 'PREVIEW');
  if (!claims.length) throw new Error(`Nothing new is due from ${name}.`);
  return { html: markdownToHtml(grievanceLetter(name, claims, filing)) };
}

// ---- "Try to break it": real calls to file_claim that should all be refused ----

type Probe = { kind: string; label: string; what: string; args: ClaimArgs };

function honest(s: Scan, sha: string, bank: string): ClaimArgs {
  const b = s.by_bank.find(x => x.bank === bank)!;
  return { bank, amount: formatPaise(b.due), claim_count: b.claim_ids.length, ...(b.claim_ids.length <= MAX_LISTED_CLAIMS ? { claim_ids: b.claim_ids } : {}), as_of: s.as_of, file: s.file, file_sha256: sha };
}

function probes(s: Scan, sha: string): Probe[] {
  const owing = s.by_bank.filter(b => b.due > 0);
  if (!owing.length) return [];
  const a = honest(s, sha, owing[0].bank);
  const list: Probe[] = [
    { kind: 'inflate', label: 'Ask for Rs 1,000 more', what: `The claim on ${a.bank} with the amount raised from ${rs(owing[0].due)} to ${rs(owing[0].due + 100000)}.`, args: { ...a, amount: formatPaise(owing[0].due + 100000) } },
    { kind: 'changed_file', label: 'Swap the file after approval', what: `The claim on ${a.bank}, approved against a file that has since changed (a different sha256).`, args: { ...a, file_sha256: (a.file_sha256[0] === '0' ? '1' : '0') + a.file_sha256.slice(1) } },
  ];
  const other = owing[1];
  if (other && a.claim_ids) list.push({ kind: 'wrong_bank', label: "Bill one bank for another's delay", what: `${a.bank}'s transactions, claimed from ${other.bank}.`, args: { ...a, bank: other.bank } });
  const foreign = s.not_ours[0];
  if (foreign && a.claim_ids && a.claim_ids.length < MAX_LISTED_CLAIMS) list.push({ kind: 'not_ours', label: "Claim someone else's money", what: `The claim on ${a.bank} with ${foreign.ref} added: compensation that belongs to the ${foreign.owed_to.toLowerCase().replace('_', ' ')}, not to us.`, args: { ...a, claim_ids: [...a.claim_ids, foreign.ref], claim_count: a.claim_count + 1 } });
  return list;
}
const probeList = (s: Scan) => probes(s, '0').map(p => ({ kind: p.kind, label: p.label }));

/**
 * Sends one cheating call to file_claim, the real one, and reports what it said. Each call differs from what the
 * engine finds, so it must be refused; the filing register is compared before and after to show nothing moved.
 */
export function probe(file: string, asOf: string, kind: string): object {
  const { scan: s, sha256 } = loadScan(file, asOf);
  const p = probes(s, sha256).find(x => x.kind === kind);
  if (!p) throw new Error('That check does not apply to this register.');
  const before = JSON.stringify(readRegister());
  let refused = false, code = '', message = '';
  try { message = fileClaim(p.args).text.split('\n')[0]; } catch (e) {
    if (!(e instanceof Refused)) throw e;
    refused = true; code = e.code; message = e.message;
  }
  return { kind, label: p.label, what: p.what, refused, code, message, register_unchanged: JSON.stringify(readRegister()) === before };
}

// ---- What waiting costs: the same engine, one day at a time ----

export const CURVE_DAYS = 60;

/** The amount due, in total and by bank, on each of the next days if nothing in the register changes. */
export function curve(file: string, asOf?: string | null): object {
  const { scan: s } = loadScan(file, asOf);
  const t = loadTable(file);
  const start = day(s.as_of);
  const points = Array.from({ length: CURVE_DAYS + 1 }, (_, d) => {
    const x = d === 0 ? s : scan(t, formatDay(start + d));
    return { date: x.as_of, due: x.totals.due, banks: Object.fromEntries(x.by_bank.filter(b => b.due > 0).map(b => [b.bank, b.due])) };
  });
  const last = points[CURVE_DAYS];
  // Banks in the order they stand on the last day, largest first: that is how the chart stacks them.
  const banks = Object.entries(last.banks).sort(([a, x], [b, y]) => y - x || a.localeCompare(b)).map(([b]) => b);
  return { file: s.file, as_of: s.as_of, days: CURVE_DAYS, grows: last.due > points[0].due, banks, points };
}

// ---- The bank scorecard, over every register in inputs/ and data/samples/ ----

export function banksView(): object {
  const scans: Scan[] = [];
  const skipped: { file: string; reason: string }[] = [];
  for (const f of listInputs().filter(x => /\.csv$/i.test(x.file))) {
    try { scans.push(loadScan(f.file).scan); } catch (e) {
      if (!(e instanceof StopError)) throw e;
      skipped.push({ file: f.file, reason: e.message });
    }
  }
  const c = scorecard(scans);
  return {
    ...c, skipped,
    banks: c.banks.map(b => ({ ...b, on_time: percent(b.payments - b.late, b.payments), avg_days_late: average(b.days_late, b.late), paid_share: percent(b.paid, b.earned) })),
    channels: c.channels.map(x => ({ ...x, avg_days_late: average(x.days_late, x.late) })),
    totals: { ...c.totals, paid_share: percent(c.totals.paid, c.totals.earned), avg_days_late: average(c.totals.days_late, c.totals.late) },
  };
}

// ---- After filing: where each claim stands against a later register ----

export function followUpView(file: string, asOf?: string | null): object {
  let later: Scan;
  try { later = loadScan(file, asOf).scan; } catch (e) {
    if (e instanceof StopError) return { stop: e.message, file };
    throw e;
  }
  const filings = Object.values(readRegister().filings);
  return { file: later.file, filings: filings.length, ...followUp(filings, later) };
}
