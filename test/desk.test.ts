import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { config } from '../src/config.ts';
import { markdownToHtml, page } from '../src/copeybara/html.ts';

config.outboxDir = mkdtempSync(join(tmpdir(), 'outbox-desk-'));
config.reportsDir = mkdtempSync(join(tmpdir(), 'out-desk-'));
process.on('exit', () => { for (const d of [config.outboxDir, config.reportsDir]) rmSync(d, { recursive: true, force: true }); });

test('html: text from a document is escaped before any markup is added', () => {
  const html = markdownToHtml('### Flags <script>alert(1)</script>\n\n| ref | note |\n| --- | --- |\n| A1 | <img src=x onerror=1> **Rs 300** `a&b` |\n\n- one "quoted"\n\nSTOP: bad <b>file</b>');
  assert.ok(!/<script|<img/.test(html), html);
  assert.match(html, /<h3>Flags &lt;script&gt;alert\(1\)&lt;\/script&gt;<\/h3>/);
  assert.match(html, /<td>A1<\/td><td>&lt;img src=x onerror=1&gt; <b>Rs 300<\/b> <code>a&amp;b<\/code><\/td>/);
  assert.match(html, /<ul><li>one &quot;quoted&quot;<\/li><\/ul>/);
  assert.match(html, /<p class="stop">STOP: bad &lt;b&gt;file&lt;\/b&gt;<\/p>/);
  assert.match(page('a <b>', '<p>x</p>', 'c & d'), /<title>a &lt;b&gt; · Copeybara<\/title>[\s\S]*<span>c &amp; d<\/span>/);
});

test('html: amounts are right-aligned and FILED and HELD are marked', () => {
  const html = markdownToHtml('| bank | due | status |\n| --- | --- | --- |\n| SBI | **Rs 1,700** | **HELD**, not filed |\n| HDFC | Rs 300 | **FILED** HRJ-F-0001 |');
  assert.match(html, /<td class="num"><b>Rs 1,700<\/b><\/td><td><b class="held">HELD<\/b>, not filed<\/td>/);
  assert.match(html, /<td class="num">Rs 300<\/td><td><b class="ok">FILED<\/b> HRJ-F-0001<\/td>/);
});

test('desk: an empty desk says so; after a run it lists every filing, ledger entry and report, and writes nothing to the outbox', async () => {
  const { buildDesk } = await import('../scripts/desk.ts');
  const { tools } = await import('../src/mcp/tools.ts');
  const call = async (name: string, args: object) => String(await tools.find(t => t.name === name)!.handler(args));
  assert.match(readFileSync(buildDesk(), 'utf8'), /Nothing has been filed\.[\s\S]*Nothing has been booked\.[\s\S]*No audit has finished yet\./);

  const file = 'data/samples/normal.csv';
  const scanned = await call('scan_failed_payments', { file, as_of: '2026-11-30' });
  let ledger = '';
  for (const m of scanned.matchAll(/^\d\. file_claim (\{.*\})$/gm)) {
    const claim = JSON.parse(m[1]);
    if (claim.bank !== 'SBI') ledger = /post_ledger_entry (\{.*\})/.exec(await call('file_claim', claim))![1]; // the reviewer denies SBI
  }
  await call('post_ledger_entry', JSON.parse(ledger));
  await call('submit_report', { file, as_of: '2026-11-30', banks: [{ bank: 'HDFC', status: 'FILED' }, { bank: 'ICICI', status: 'FILED' }, { bank: 'SBI', status: 'HELD', reason: 'principal dispute <open>' }] });
  const before = readdirSync(config.outboxDir, { recursive: true }).length;

  const index = readFileSync(buildDesk(), 'utf8');
  assert.match(index, /<div>Rs 800<\/div><span>claimed from banks<\/span>[\s\S]*<div>Rs 800<\/div><span>booked as receivable<\/span>[\s\S]*<div>Rs 0<\/div><span>filed, not yet booked<\/span>/);
  assert.match(index, /HRJ-F-0002<\/td><td>ICICI<\/td><td class="num">Rs 500<\/td><td>2026-11-30<\/td><td>N03, N04<\/td>[\s\S]*?<b class="ok">POSTED<\/b> <a href="HRJ-J-0001\.html">/);
  assert.match(index, /<b>Held:<\/b> Rs 1,700/);
  const dir = join(config.reportsDir, 'desk');
  assert.deepEqual(readdirSync(dir).sort(), ['HRJ-F-0001-letter.html', 'HRJ-F-0001-pack.html', 'HRJ-F-0002-letter.html', 'HRJ-F-0002-pack.html', 'HRJ-J-0001.html', 'index.html', 'report-data_samples_normal.csv.html']);
  const report = readFileSync(join(dir, 'report-data_samples_normal.csv.html'), 'utf8');
  assert.match(report, /<b class="held">HELD<\/b>, not filed\. Reviewer said: &quot;principal dispute &lt;open&gt;&quot;/);
  assert.match(readFileSync(join(dir, 'HRJ-F-0002-letter.html'), 'utf8'), /<b>Amount claimed:<\/b> Rs 500/);
  assert.equal(readdirSync(config.outboxDir, { recursive: true }).length, before, 'building the desk only reads the outbox');
});

test('npm run demo: runs the whole flow on tool code alone and leaves the real outbox alone', async () => {
  const { execFileSync } = await import('node:child_process');
  const { existsSync } = await import('node:fs');
  const { ROOT } = await import('../src/config.ts');
  const outbox = join(ROOT, 'outbox');
  const before = existsSync(outbox) ? readdirSync(outbox, { recursive: true }).length : -1;
  const out = execFileSync(process.execPath, ['--import', 'tsx', 'scripts/demo.ts'], { cwd: ROOT, encoding: 'utf8' }).replace(/\x1b\[[0-9;]*m/g, '');
  assert.match(out, /No model and no TrueForge are in this loop/);
  assert.match(out, /reviewer: DENY "principal dispute is open"[\s\S]*\*\*Filed:\*\* Rs 800 · \*\*Held:\*\* Rs 1,700 · \*\*Ledger:\*\* POSTED HRJ-J-0001 for Rs 800/);
  assert.match(out, /REFUSED: AMOUNT_MISMATCH[\s\S]*REFUSED: NOT_OWED_TO_US[\s\S]*REFUSED: LEDGER_MISMATCH.*Nothing was posted\./);
  assert.match(out, /\*\*Filed:\*\* Rs 3,000 · \*\*Held:\*\* Rs 0 · \*\*Ledger:\*\* POSTED HRJ-J-0001, HRJ-J-0002 for Rs 3,000/);
  assert.match(out, /STOP: missing column: direction/);
  assert.ok(existsSync(join(ROOT, 'out/demo/desk/index.html')));
  assert.equal(existsSync(outbox) ? readdirSync(outbox, { recursive: true }).length : -1, before, 'the demo writes only under out/demo/');
});
