import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { config } from './config.ts';
import { cell, formatPaise, loadTable, parseRef, toPaise, type Table } from './data.ts';

// The agent's final output. submit_report checks every figure against the inputs
// in code before accepting it, so a number that cannot be traced never reaches the user.

export interface Figure {
  label: string;
  /** Amount as written, e.g. "1250.00"; for op "count", an integer. */
  value: string;
  /** value: equals one cell · sum: sum of the column over the cited rows · count: number of cited rows. */
  op: 'value' | 'sum' | 'count';
  /** Column holding the amount (required for value and sum). */
  column?: string;
  sources: string[];
}

export interface Flag { severity: 'info' | 'warning' | 'blocker'; message: string; sources: string[] }

export interface Report { title: string; summary: string; figures: Figure[]; flags: Flag[] }

export interface Checked { ok: boolean; errors: string[] }

export function checkReport(report: Report): Checked {
  const errors: string[] = [];
  const tables = new Map<string, Table>();
  const table = (file: string) => {
    if (!tables.has(file)) tables.set(file, loadTable(file));
    return tables.get(file)!;
  };
  const cellAt = (r: string, column: string) => {
    const { file, row } = parseRef(r);
    return cell(table(file), row, column);
  };
  const refExists = (r: string) => {
    const { file, row } = parseRef(r);
    if (!table(file).rows[row - 1]) throw new Error(`${r} does not exist`);
  };

  for (const f of report.figures ?? []) {
    const where = `Figure "${f.label}"`;
    try {
      if (!f.sources?.length) throw new Error('cites no source rows');
      if (new Set(f.sources).size !== f.sources.length) throw new Error('cites the same row twice');
      f.sources.forEach(refExists);
      if (f.op === 'count') {
        if (Number(f.value) !== f.sources.length) throw new Error(`says ${f.value} but cites ${f.sources.length} rows`);
        continue;
      }
      if (!f.column) throw new Error(`needs "column" for op ${f.op}`);
      const claimed = toPaise(f.value);
      if (claimed === null) throw new Error(`value "${f.value}" is not an amount`);
      const amounts = f.sources.map(r => {
        const p = toPaise(cellAt(r, f.column!));
        if (p === null) throw new Error(`${r} column "${f.column}" is not an amount`);
        return p;
      });
      if (f.op === 'value' && amounts.length !== 1) throw new Error('op value must cite exactly one row');
      const actual = amounts.reduce((a, b) => a + b, 0);
      if (actual !== claimed) throw new Error(`says ${formatPaise(claimed)} but the cited rows give ${formatPaise(actual)}`);
    } catch (e) {
      errors.push(`${where} ${(e as Error).message}`);
    }
  }
  for (const fl of report.flags ?? []) {
    try { (fl.sources ?? []).forEach(refExists); } catch (e) { errors.push(`Flag "${fl.message}": ${(e as Error).message}`); }
  }
  return { ok: errors.length === 0, errors };
}

export function renderMarkdown(r: Report): string {
  const lines = [`# ${r.title}`, '', r.summary, '', '| Figure | Value | Sources |', '|---|---:|---|'];
  for (const f of r.figures) lines.push(`| ${f.label} | ${f.value} | ${f.sources.join(', ')} |`);
  if (r.flags.length) {
    lines.push('', '## Flags', '');
    for (const fl of r.flags) lines.push(`- **${fl.severity}**: ${fl.message}${fl.sources.length ? ` (${fl.sources.join(', ')})` : ''}`);
  }
  return lines.join('\n') + '\n';
}

export function saveReport(r: Report): string {
  mkdirSync(config.reportsDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const base = join(config.reportsDir, `report-${stamp}`);
  writeFileSync(`${base}.json`, JSON.stringify(r, null, 2));
  writeFileSync(`${base}.md`, renderMarkdown(r));
  writeFileSync(join(config.reportsDir, 'latest.json'), JSON.stringify(r, null, 2));
  return `${base}.md`;
}
