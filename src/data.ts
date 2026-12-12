import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { ROOT, config } from './config.ts';

// Input files and provenance. Every row gets a stable reference, `file#row=N`
// (N counts data rows from 1, header excluded), and every figure the agent reports
// must cite the references it came from. Money is held as integer paise, never floats.

export interface Table { file: string; header: string[]; rows: string[][] }

export const MAX_ROWS = 2000;

export function parseCsv(text: string): string[][] {
  const out: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some(v => v.trim() !== '')) out.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some(v => v.trim() !== '')) out.push(row);
  return out;
}

/** Parse an amount like "1,23,456.78", "₹ 500", "(250.00)" or "-12" into paise. Null if not a number. */
export function toPaise(raw: string | number | undefined): number | null {
  if (raw === undefined || raw === null) return null;
  let s = String(raw).trim().replace(/^(INR|Rs\.?|₹)\s*/i, '').replace(/[,\s₹]/g, '');
  let neg = false;
  if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
  if (s.startsWith('-')) { neg = !neg; s = s.slice(1); }
  if (!/^\d+(\.\d{1,2})?$/.test(s)) return null;
  const [whole, frac = ''] = s.split('.');
  const paise = Number(whole) * 100 + Number(frac.padEnd(2, '0'));
  return neg ? -paise : paise;
}

export function formatPaise(p: number): string {
  const sign = p < 0 ? '-' : '';
  const abs = Math.abs(p);
  return `${sign}${Math.floor(abs / 100)}.${String(abs % 100).padStart(2, '0')}`;
}

/** Resolve a repo-relative input path, refusing anything outside inputs/, data/samples/ and evals/inputs/. */
export function resolveInput(file: string): string {
  const abs = resolve(ROOT, file);
  const allowed = [config.inputsDir, config.samplesDir, config.evalInputsDir];
  if (!allowed.some(dir => abs === dir || abs.startsWith(dir + sep))) {
    throw new Error(`${file} is outside inputs/ and data/samples/. Use a path from list_inputs.`);
  }
  if (!existsSync(abs) || !statSync(abs).isFile()) throw new Error(`${file} does not exist. Use a path from list_inputs.`);
  return abs;
}

export function listInputs(): { file: string; bytes: number }[] {
  const files: { file: string; bytes: number }[] = [];
  for (const dir of [config.inputsDir, config.samplesDir]) {
    if (!existsSync(dir)) continue;
    for (const name of readdirSync(dir).sort()) {
      if (name.startsWith('.')) continue;
      const abs = join(dir, name);
      if (statSync(abs).isFile()) files.push({ file: relative(ROOT, abs).split(sep).join('/'), bytes: statSync(abs).size });
    }
  }
  return files;
}

export function loadTable(file: string): Table {
  const abs = resolveInput(file);
  if (!/\.csv$/i.test(abs)) throw new Error(`${file} is not a CSV. Supported input: CSV with a header row.`);
  const [header, ...rows] = parseCsv(readFileSync(abs, 'utf8').replace(/^﻿/, ''));
  if (!header) throw new Error(`${file} is empty.`);
  if (rows.length > MAX_ROWS) throw new Error(`${file} has ${rows.length} rows; the limit is ${MAX_ROWS}.`);
  return { file, header: header.map(h => h.trim()), rows };
}

export const ref = (file: string, row: number) => `${file}#row=${row}`;

export function parseRef(r: string): { file: string; row: number } {
  const m = /^(.+)#row=(\d+)$/.exec(r.trim());
  if (!m) throw new Error(`"${r}" is not a source reference; expected file#row=N`);
  return { file: m[1], row: Number(m[2]) };
}

export function cell(t: Table, row: number, column: string): string {
  const col = t.header.indexOf(column);
  if (col < 0) throw new Error(`${t.file} has no column "${column}" (columns: ${t.header.join(', ')})`);
  const r = t.rows[row - 1];
  if (!r) throw new Error(`${ref(t.file, row)} does not exist (${t.rows.length} rows)`);
  return (r[col] ?? '').trim();
}
