// Turns the Markdown this project writes (reports, letters, ledger entries) into a page a person can open
// in a browser. It handles only what those documents use: headings, tables, lists, bold, code and italics.
// Everything is escaped first, so a cell from an input file can never become markup.

export const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const inline = (s: string) => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, (_, t: string) => `<b${/^(FILED|POSTED)/.test(t) ? ' class="ok"' : /^(HELD|PART FILED|NOT POSTED)/.test(t) ? ' class="held"' : ''}>${t}</b>`)
  .replace(/(^|[\s(])_([^_]+)_(?=$|[\s).,;])/g, '$1<i>$2</i>');

const cells = (line: string) => line.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());

export function markdownToHtml(md: string): string {
  const out: string[] = [];
  const lines = md.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i];
    if (!l.trim()) continue;
    const h = /^(#{1,4}) (.*)$/.exec(l);
    if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); continue; }
    if (l.startsWith('|') && /^\|[\s:|-]+\|$/.test(lines[i + 1] ?? '')) {
      const head = cells(l);
      const body: string[][] = [];
      for (i += 2; i < lines.length && lines[i].startsWith('|'); i++) body.push(cells(lines[i]));
      i--;
      const num = (c: string) => /^(\*\*)?Rs [\d,.-]+(\*\*)?$|^\d+$/.test(c);
      out.push(`<div class="scroll"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map(r => `<tr>${r.map(c => `<td${num(c) ? ' class="num"' : c.length > 44 ? ' class="long"' : ''}>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
      continue;
    }
    if (l.startsWith('- ')) {
      const items: string[] = [];
      for (; i < lines.length && lines[i].startsWith('- '); i++) items.push(`<li>${inline(lines[i].slice(2))}</li>`);
      i--;
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    out.push(`<p${/^(STOP|REFUSED)/.test(l) ? ' class="stop"' : ''}>${inline(l)}</p>`);
  }
  return out.join('\n');
}

const CSS = `:root{--ink:#12281E;--mute:#476455;--line:#DAE7DB;--bg:#F4F8F3;--card:#fff;--brand:#15553A;--ok:#15553A;--held:#865119}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:14px/1.5 -apple-system,"Segoe UI",Helvetica,Arial,sans-serif}
header{background:linear-gradient(160deg,#173d2a,#0b1a12);color:#fff;padding:14px 28px;display:flex;gap:16px;align-items:baseline;flex-wrap:wrap}header b{font-size:18px}header a{color:#c4fa4f;text-decoration:none}header span{color:#a8c9b2;font-size:13px}
main{max-width:1280px;margin:0 auto;padding:22px 28px 60px}h1{font-size:24px;margin:6px 0 14px;color:var(--brand)}h2,h3{font-size:15px;margin:26px 0 8px;color:var(--brand);text-transform:uppercase;letter-spacing:.6px}h4{margin:18px 0 6px}
.scroll{overflow-x:auto;background:var(--card);border:1px solid var(--line);border-radius:16px}table{border-collapse:collapse;width:100%;font-size:13px}th,td{padding:7px 10px;text-align:left;border-bottom:1px solid var(--line);vertical-align:top;white-space:nowrap}td.long{white-space:normal;min-width:260px}th{background:#eef3f5;font-weight:600;white-space:nowrap}tr:last-child td{border-bottom:0}td.num{text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
code{background:#E4F3DF;border-radius:4px;padding:1px 5px;font:12px ui-monospace,Menlo,monospace}p{margin:8px 0}ul{margin:8px 0;padding-left:20px}i{color:var(--mute)}a{color:#15553A}
b.ok{color:var(--ok)}b.held{color:var(--held)}p.stop{background:#fdf1ec;border:1px solid #f0c9b8;border-radius:8px;padding:12px 14px;color:#7a2e10;font-weight:600}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin:8px 0 6px}.tile{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px 14px}.tile div{font-size:22px;font-weight:700;color:var(--brand);font-variant-numeric:tabular-nums}.tile span{color:var(--mute);font-size:12px}
.empty{background:var(--card);border:1px dashed var(--line);border-radius:8px;padding:16px;color:var(--mute)}footer{color:var(--mute);font-size:12px;margin-top:34px}`;

/** A whole page. `body` is trusted HTML built by this module; `title` and `crumb` are escaped here. */
export function page(title: string, body: string, crumb = ''): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} · Copeybara</title><style>${CSS}</style></head><body>
<header><b>Copeybara</b><a href="index.html">Claims desk</a>${crumb ? `<span>${esc(crumb)}</span>` : ''}</header>
<main>${body}<footer>Mock grievance desk and mock ledger; synthetic data. Every figure is computed by the rule engine from the rows it cites. Not legal or accounting advice.</footer></main></body></html>`;
}
