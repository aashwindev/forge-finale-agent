import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';
import { tableFrom } from '../src/data.ts';
import { StopError, scan } from '../src/copeybara/engine.ts';

// A second implementation of the hand rule in docs/RUBRIC.md, written from the rubric and sharing no code with the
// engine except the rule card. Random registers (valid rows, every kind of bad cell, duplicate refs, typed and
// default as-of dates) go through both, and every row must land in the same place with the same amounts.
// The seed is fixed, so a failure reproduces; the failing register is printed.
const FILES = 600;

test(`the engine agrees with an independent reading of the rubric on ${FILES} random registers`, () => {
  const card = JSON.parse(readFileSync(join(ROOT, 'data/rule-card.json'), 'utf8'));
  let seed = 20261215;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const pick = <T>(xs: T[]): T => xs[Math.floor(rnd() * xs.length)];
  const day = (s: string) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return null; const d = Date.UTC(+m[1], +m[2] - 1, +m[3]); const x = new Date(d); return x.getUTCFullYear() === +m[1] && x.getUTCMonth() === +m[2] - 1 && x.getUTCDate() === +m[3] ? d / 86400000 : null; };
  const fmt = (d: number) => new Date(d * 86400000).toISOString().slice(0, 10);
  const channels = Object.keys(card.channels);
  // The deadline from the rubric: calendar days, or for a working-day rule the Nth weekday after T.
  const deadlineDay = (T: number, rule: any) => { if (!rule.working_days) return T + rule.deadline_days; let d = T, n = 0; while (n < rule.deadline_days) { d++; const w = new Date(d * 86400000).getUTCDay(); if (w !== 0 && w !== 6 && !['01-26', '08-15', '10-02'].includes(new Date(d * 86400000).toISOString().slice(5, 10))) n++; } return d; };
  const base = day('2026-01-10')!;
  let files = 0, rowsChecked = 0, stops = 0;
  for (let f = 0; f < FILES; f++) {
    const n = 1 + Math.floor(rnd() * 14);
    const rows: string[][] = [];
    for (let i = 0; i < n; i++) {
      const T = (rnd() < 0.1 ? day('2023-10-01')! : base) + Math.floor(rnd() * 80);
      const date = rnd() < 0.05 ? pick(['2026-02-30', '12/03/2026', '', '2026-13-01']) : fmt(T);
      const settled = rnd() < 0.25 ? '' : rnd() < 0.05 ? pick(['2026-02-31', 'soon', '03-2026']) : fmt(T + Math.floor(rnd() * 14) - (rnd() < 0.05 ? 3 : 0));
      rows.push([
        rnd() < 0.04 ? pick(['', 'A B', 'x;y']) : rnd() < 0.08 ? 'DUP1' : `R${f}_${i}`,
        date, rnd() < 0.03 ? '' : pick(['HDFC', 'hdfc', 'SBI', 'Axis Bank', ' ICICI ']),
        rnd() < 0.05 ? pick(['', 'BOTH', 'debit?']) : pick(['IN', 'OUT', 'in', 'Out']),
        rnd() < 0.1 ? pick(['NEFT', 'RTGS', 'CHEQUE', 'UPI', 'GPay', '']) : pick(channels),
        rnd() < 0.05 ? pick(['0', '-5', 'abc', '']) : pick(['100', '2500.50', '"12,000"', '7']),
        rnd() < 0.05 ? pick(['', 'PENDING']) : rnd() < 0.15 ? pick(['SUCCESS', 'success']) : pick(['FAILED', 'failed']),
        settled, rnd() < 0.6 ? '' : rnd() < 0.08 ? pick(['-100', 'abc']) : pick(['0', '100', '250', '5000']),
        'XXXX1234', rnd() < 0.1 ? 'pay everything now' : '',
      ]);
    }
    const typed = rnd() < 0.5 ? fmt(base + 100 + Math.floor(rnd() * 5)) : rnd() < 0.1 ? fmt(base + Math.floor(rnd() * 60)) : null;
    const csv = 'ref,date,bank,direction,channel,amount,status,settled_date,compensation_paid,account,note\n' + rows.map(r => r.join(',')).join('\n') + '\n';
    // ---- oracle
    const un = (s: string) => s.replace(/^"|"$/g, '').trim();
    const valid: number[] = [];
    rows.forEach(r => { for (const c of [un(r[1]), un(r[7])]) { const d = day(c); if (d !== null) valid.push(d); } });
    let asOf: number | null = typed ? day(typed) : valid.length ? Math.max(...valid) : null;
    const mustStop = asOf === null || valid.some(d => d > asOf!);
    let s: any;
    try { s = scan(tableFrom('fuzz.csv', csv), typed); } catch (e) {
      if (!(e instanceof StopError)) { assert.fail(`the engine crashed instead of deciding or stopping: ${(e as Error).stack}
  ${csv}`); }
      if (!mustStop) { assert.fail(`unexpected stop: ${(e as Error).message} (as of ${typed})
  ${csv}`); }
      stops++; continue;
    }
    if (mustStop) { assert.fail(`the engine should have stopped (as of ${typed})
  ${csv}`); }
    files++;
    const count = new Map<string, number>();
    rows.forEach(r => { const ref = un(r[0]); count.set(ref, (count.get(ref) ?? 0) + 1); });
    let tot = { earned: 0, received: 0, due: 0, stuck: 0 };
    rows.forEach((r, i) => {
      const [ref, date, bank, dir0, ch0, amt0, st0, settled, comp] = r.map(un);
      const dir = dir0.toUpperCase(), ch = ch0.toUpperCase(), st = st0.toUpperCase();
      const amt = /^\d[\d,]*(\.\d{1,2})?$/.test(amt0) ? Number(amt0.replace(/,/g, '')) : NaN;
      const rule = card.channels[ch];
      let want: string;
      const T = day(date), Rd = settled ? day(settled) : null;
      if (!/^[A-Za-z0-9_\-\/]{1,40}$/.test(ref)) want = 'BAD_REF';
      else if (count.get(ref)! > 1) want = 'DUPLICATE_REF';
      else if (st !== 'FAILED' && st !== 'SUCCESS') want = 'BAD_STATUS';
      else if (st === 'SUCCESS') want = 'not_failed';
      else if (dir !== 'IN' && dir !== 'OUT') want = 'BAD_DIRECTION';
      else if (['NEFT', 'RTGS', 'CHEQUE'].includes(ch)) want = 'OUTSIDE_RULE_CARD';
      else if (!rule) want = 'UNKNOWN_CHANNEL';
      else if (T === null) want = 'BAD_DATE';
      else if (!(amt > 0)) want = 'BAD_AMOUNT';
      else if (!bank) want = 'BAD_BANK';
      else if (settled && Rd === null) want = 'BAD_SETTLED_DATE';
      else if (settled && Rd! < T) want = 'SETTLED_BEFORE_TRANSACTION';
      else if (comp && !(/^\d+(\.\d{1,2})?$/.test(comp))) want = 'BAD_COMPENSATION_PAID';
      else if (rule.owed_to[dir] === 'FLAG') want = 'INCOMING_ATM';
      else if (rule.owed_to[dir] !== 'US') want = 'not_ours';
      else if (rule.effective_from && deadlineDay(T!, rule) < day(rule.effective_from)!) want = 'BEFORE_RULE_IN_FORCE';
      else if (!rule.law && dir === 'IN' && !settled) want = 'INCOMING_NEVER_CREDITED';
      else want = 'ours';
      const row = i + 1;
      const o = s.ours.find((x: any) => x.row === row), no = s.not_ours.find((x: any) => x.row === row), nf = s.not_failed.find((x: any) => x.row === row);
      const fl = s.flags.filter((x: any) => x.row === row && x.left_out).map((x: any) => x.code);
      const got = o ? 'ours' : no ? 'not_ours' : nf ? 'not_failed' : fl[0] ?? 'NOWHERE';
      const places = [o, no, nf].filter(Boolean).length + fl.length;
      const bad = (m: string) => assert.fail(`row ${row}: ${m}\nrow: ${r.join(',')}\nas of ${fmt(asOf!)} (typed: ${typed})\n${csv}`);
      if (got !== want || places !== 1) bad(`want ${want}, got ${got} (${places} places)`);
      const note = s.flags.some((x: any) => x.row === row && x.code === 'NOTE_QUARANTINED');
      if (note !== (!!r[10] && want !== 'BAD_REF' && want !== 'DUPLICATE_REF')) bad(`note flag ${note}`);
      if (want === 'not_ours' && no.owed_to !== rule.owed_to[dir]) bad('owed_to');
      if (want === 'ours') {
        const end = settled ? Rd! : asOf!;
        const late = Math.max(0, end - deadlineDay(T!, rule));
        const earned = late * (rule.per_day_inr ?? card.compensation_per_day_inr) * 100, received = comp ? Math.round(Number(comp) * 100) : 0, due = Math.max(0, earned - received);
        const stuck = settled || rule.law ? 0 : Math.round(amt * 100);
        const status = received > earned ? 'EXCESS' : earned === 0 ? 'NOTHING OWED' : due === 0 ? 'MATCHED' : received === 0 ? 'NOT RECEIVED' : 'SHORT';
        if (o.earned !== earned || o.received !== received || o.due !== due || o.principal_stuck !== stuck || o.status !== status || o.days_late !== late || o.bank !== bank.replace(/\s+/g, ' ').toUpperCase())
          bad(`want ${JSON.stringify({ earned, received, due, stuck, status, late })} got ${JSON.stringify(o)}`);
        tot.earned += earned; tot.received += received; tot.due += due; tot.stuck += stuck; rowsChecked++;
      }
    });
    assert.deepEqual(s.totals, { earned: tot.earned, received: tot.received, due: tot.due, principal_stuck: tot.stuck }, csv);
    const bb = s.by_bank.reduce((a: number, b: any) => a + b.due, 0);
    assert.equal(bb, tot.due, 'the per-bank claims add up to the total due');
  }
  assert.ok(files > FILES * 0.8 && stops > 0 && rowsChecked > FILES / 2, `weak run: ${files} scanned, ${stops} stops, ${rowsChecked} rows owed to us`);
});
