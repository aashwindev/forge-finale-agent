import type { Scan } from './engine.ts';
import type { Filing } from './register.ts';
import { rs } from './render.ts';

// The report card the TrueForge chat draws with Generative UI (OpenUI): totals, due by bank, each claim with its
// source row and filing status, and the flags. Written here in code from the same scan and filings as the text
// report, so the model relays it like the rest of the report and never writes a figure. OpenUI syntax: one
// `name = Expression` per line, positional arguments, every name reachable from `root`.

const q = (s: string) => JSON.stringify(s);
const list = (xs: string[]) => `[${xs.join(', ')}]`;

export function reportCard(s: Scan, filings: Filing[], held: Map<string, string>, maxRows: number): string {
  const claims = s.ours.filter(c => c.due > 0).sort((a, b) => b.due - a.due || a.row - b.row).slice(0, maxRows);
  const filedOf = (bank: string, ref: string) => filings.filter(f => f.bank === bank && f.claims.some(c => c.ref === ref)).map(f => f.id);
  const filedTotal = filings.reduce((x, f) => x + f.amount, 0);
  const banks = s.by_bank.filter(b => b.due > 0);
  const leftOut = s.flags.filter(f => f.left_out);
  const kpi = (name: string, label: string, value: string) => `${name} = Card([TextContent(${q(label)}, "small"), TextContent(${q(value)}, "large-heavy")])`;

  const lines = [
    `root = Stack([head, kpis${banks.length ? ', chart' : ''}${claims.length ? ', claims' : ''}, flags], "column", "m")`,
    `head = CardHeader(${q(`Compensation owed to us · as of ${s.as_of}`)}, ${q(`${s.file} · ${s.row_count} rows · every figure from the rule engine, cited to its row`)})`,
    'kpis = Stack([k1, k2, k3, k4], "row", "m", "stretch", "start", true)',
    kpi('k1', 'Due to us', rs(s.totals.due)),
    kpi('k2', 'Filed with your approval', rs(filedTotal)),
    kpi('k3', 'Owed to someone else, not claimed', String(s.not_ours.length)),
    kpi('k4', 'Rows flagged, left out', String(leftOut.length)),
  ];
  if (banks.length) {
    lines.push(`chart = Card([CardHeader("Due by bank", "rupees"), BarChart(${list(banks.map(b => q(b.bank)))}, [Series("Due", ${list(banks.map(b => String(b.due / 100)))})])])`);
  }
  if (claims.length) {
    const status = claims.map(c => { const ids = filedOf(c.bank, c.ref); return ids.length ? `Tag(${q(`FILED ${ids.join(', ')}`)}, null, "sm", "success")` : `Tag("HELD", null, "sm", "warning")`; });
    lines.push(`claims = Card([CardHeader(${q(`Claims (${s.ours.filter(c => c.due > 0).length})`)}, "largest first"), table])`);
    lines.push(`table = Table([${[
      `Col("Ref", ${list(claims.map(c => q(c.ref)))})`,
      `Col("Bank", ${list(claims.map(c => q(c.bank)))})`,
      `Col("Rule", ${list(claims.map(c => q(c.clause)))})`,
      `Col("Days late", ${list(claims.map(c => String(c.days_late)))}, "number")`,
      `Col("Due", ${list(claims.map(c => q(rs(c.due))))})`,
      `Col("Source", ${list(claims.map(c => q(c.cite)))})`,
      `Col("Status", ${list(status)})`,
    ].join(', ')}])`);
  }
  const heldBanks = [...held.keys()];
  lines.push(leftOut.length
    ? `flags = Callout("warning", ${q(`${leftOut.length} row(s) flagged and left out`)}, ${q(leftOut.slice(0, 8).map(f => `${f.ref ?? `row ${f.row}`}: ${f.code}`).join(' · '))})`
    : heldBanks.length
      ? `flags = Callout("info", ${q(`Held by the reviewer: ${heldBanks.join(', ')}`)}, "Not filed and not booked. Nothing was retried.")`
      : `flags = Callout("success", "No row flagged", "Every row was decided by the rule card.")`);
  return '```openui\n' + lines.join('\n') + '\n```';
}
