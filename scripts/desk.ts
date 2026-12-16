import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, config } from '../src/config.ts';
import { formatDay, parseDay } from '../src/copeybara/engine.ts';
import { esc, markdownToHtml, page } from '../src/copeybara/html.ts';
import { bookedKey, readRegister } from '../src/copeybara/register.ts';
import { rs } from '../src/copeybara/render.ts';

// `npm run desk`: writes out/desk/, a small read-only site over what the agent has done so far:
// every filing with its letter and escalation pack, every ledger entry, and every saved audit report.
// It only reads the mock outbox and the saved reports; it files and books nothing.
export function buildDesk(): string {
  const dir = join(config.reportsDir, 'desk');
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const reg = readRegister();
  const filings = Object.values(reg.filings).sort((a, b) => a.id.localeCompare(b.id));
  const put = (name: string, title: string, md: string, crumb: string) => writeFileSync(join(dir, name), page(title, markdownToHtml(md), crumb));
  const read = (...p: string[]) => { const f = join(...p); return existsSync(f) ? readFileSync(f, 'utf8') : ''; };

  for (const f of filings) {
    const letter = read(config.outboxDir, 'claims', f.id, 'grievance_letter.md');
    const pack = read(config.outboxDir, 'claims', f.id, 'escalation_pack.md');
    if (letter) put(`${f.id}-letter.html`, `${f.id} letter`, letter, `${f.id} · ${f.bank} · grievance letter`);
    if (pack) put(`${f.id}-pack.html`, `${f.id} escalation pack`, pack, `${f.id} · ${f.bank} · escalation pack`);
  }
  for (const j of reg.journals) put(`${j.id}.html`, j.id, read(config.outboxDir, 'ledger', `${j.id}.md`), `${j.id} · ledger entry`);
  const auditsDir = join(config.reportsDir, 'audits');
  const audits = existsSync(auditsDir) ? readdirSync(auditsDir).filter(f => f.endsWith('.md')).sort() : [];
  const reports = audits.map(f => {
    const md = readFileSync(join(auditsDir, f), 'utf8');
    const name = `report-${f.replace(/\.md$/, '')}.html`;
    const file = /file `([^`]+)`/.exec(md)?.[1] ?? f.replace(/\.md$/, '');
    put(name, `Audit of ${file}`, `# Audit report\n\n${md}`, file);
    return { name, file, asOf: /\*\*AS OF ([\d-]+)\*\*/.exec(md)?.[1] ?? '', outcome: md.startsWith('STOP') ? md.split('\n')[0] : (/\*\*Filed:\*\*.*$/m.exec(md)?.[0] ?? '') };
  });

  const booked = (f: (typeof filings)[number]) => f.claims.every(c => reg.booked[bookedKey(f.file, f.file_sha256, f.id, c.ref)]);
  const journalOf = (f: (typeof filings)[number]) => [...new Set(f.claims.map(c => reg.booked[bookedKey(f.file, f.file_sha256, f.id, c.ref)]).filter(Boolean))];
  const total = filings.reduce((a, f) => a + f.amount, 0);
  const bookedTotal = reg.journals.reduce((a, j) => a + j.total, 0);
  const tile = (value: string, label: string) => `<div class="tile"><div>${esc(value)}</div><span>${esc(label)}</span></div>`;
  const table = (head: string[], rows: string[][]) => `<div class="scroll"><table><thead><tr>${head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td${/^Rs /.test(c) ? ' class="num"' : c.length > 120 ? ' class="long"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const body = [
    '<h1>Claims desk</h1>',
    `<div class="tiles">${tile(rs(total), 'claimed from banks')}${tile(String(filings.length), 'filings')}${tile(String(new Set(filings.map(f => f.bank)).size), 'banks')}${tile(rs(bookedTotal), 'booked as receivable')}${tile(rs(total - bookedTotal), 'filed, not yet booked')}${tile(String(reports.length), 'audit reports')}</div>`,
    '<h2>Filings</h2>',
    filings.length ? table(['filing', 'bank', 'claimed', 'as of', 'claims', 'register', 'ledger', 'ombudsman route opens', 'documents'], filings.map(f => [
      esc(f.id) + (f.supplements?.length ? ` <i>supplements ${esc(f.supplements.join(', '))}</i>` : ''), esc(f.bank), esc(rs(f.amount)), esc(f.as_of),
      esc(f.claims.length <= 6 ? f.claims.map(c => c.ref).join(', ') : `${f.claims.length} claims`), `<code>${esc(f.file)}</code>`,
      booked(f) ? `<b class="ok">POSTED</b> ${journalOf(f).map(j => `<a href="${esc(j)}.html">${esc(j)}</a>`).join(', ')}` : '<b class="held">NOT POSTED</b>',
      esc(formatDay(parseDay(f.as_of)! + 30)),
      `<a href="${esc(f.id)}-letter.html">letter</a> · <a href="${esc(f.id)}-pack.html">escalation pack</a>`,
    ])) : '<div class="empty">Nothing has been filed. Run an audit and approve a claim: <code>npm run agent -- data/samples/normal.csv 2026-11-30</code></div>',
    '<h2>Ledger</h2>',
    reg.journals.length ? table(['entry', 'booked as of', 'total', 'lines', 'register'], reg.journals.map(j => [`<a href="${esc(j.id)}.html">${esc(j.id)}</a>`, esc(j.as_of), esc(rs(j.total)), String(j.lines.length), `<code>${esc(j.file)}</code>`])) : '<div class="empty">Nothing has been booked.</div>',
    '<h2>Audit reports</h2>',
    reports.length ? table(['register', 'as of', 'outcome', 'report'], reports.map(r => [`<code>${esc(r.file)}</code>`, esc(r.asOf), markdownToHtml(r.outcome).replace(/^<p[^>]*>|<\/p>$/g, ''), `<a href="${esc(r.name)}">open</a>`])) : '<div class="empty">No audit has finished yet.</div>',
  ].join('\n');
  writeFileSync(join(dir, 'index.html'), page('Claims desk', body));
  return join(dir, 'index.html');
}

if (import.meta.filename === process.argv[1]) {
  const index = buildDesk();
  console.log(`Claims desk written: ${relative(ROOT, index)}\nOpen it in a browser:  open ${relative(ROOT, index)}`);
}
