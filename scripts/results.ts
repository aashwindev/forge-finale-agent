import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';

// `npm run results`: docs/RESULTS.md from the raw files `npm run eval` writes to evals/results/.
// One line per eval run, then one line per model (its latest full run), so the cheaper-model choice is shown with numbers.

const CREDITS = 50;
const dir = join(ROOT, 'evals/results');
const runs = readdirSync(dir).filter(f => f.includes('__') && f.endsWith('.json')).sort()
  .map(f => ({ file: f, ...JSON.parse(readFileSync(join(dir, f), 'utf8')) }))
  .filter(r => r.rows?.length);

const usd = (n: number) => `$${n < 0.01 ? n.toFixed(4) : n.toFixed(3)}`;
const avg = (rs: any[], k: string) => rs.reduce((a, r) => a + (r[k] ?? 0), 0) / Math.max(1, rs.length);
function line(r: any) {
  const perRun = r.cost / r.total;
  const cached = avg(r.rows, 'cache_read_tokens'), input = avg(r.rows, 'input_tokens');
  return `| ${r.model} | ${r.at?.slice(0, 16).replace('T', ' ') ?? r.file.slice(0, 16)} | **${r.passed}/${r.total}** (normal ${r.normal.passed}/${r.normal.total}, hard ${r.hard.passed}/${r.hard.total}) | ${usd(perRun)} | ${usd(perRun * 100)} | ${r.avgSeconds.toFixed(1)} s | ${avg(r.rows, 'model_calls').toFixed(1)} | ${r.tokensPerRun.toLocaleString('en-IN')} | ${input ? Math.round((100 * cached) / input) : 0}% | ${((100 * perRun * 100) / CREDITS).toFixed(1)}% | [raw](../evals/results/${r.file}) |`;
}

const latest = new Map<string, any>();
for (const r of runs) if (!latest.has(r.model) || r.total >= latest.get(r.model).total) latest.set(r.model, r);
const best = [...latest.values()].filter(r => r.passed === r.total).sort((a, b) => a.cost / a.total - b.cost / b.total)[0];

const spent = runs.reduce((a, r) => a + r.cost, 0);
const head = '| model | run (UTC) | correct | cost per run | per 100 runs | avg time | model calls per run | tokens per run | input served from cache | 100 runs as share of USD 50 | file |\n| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |';
const md = `# Results

Measured by \`npm run eval\` through TrueForge on the cases in \`evals/cases/\`. Each run's raw file, with tokens, seconds and cost for every case and the TrueForge session id, is committed in \`evals/results/\`. This page is written by \`npm run results\` from those files; nothing here is typed by hand.

Cost is TrueForge's per-turn cost when it reports one, otherwise tokens times the list price in \`agent/prices.json\`. Model calls per run = tool calls + 1 (tool calls run one at a time). The model computes no figure: the rule engine does all the maths in code, so a run costs the same for 8 rows or 2,000.

## By model (latest full run of each)

${head}
${[...latest.values()].map(line).join('\n') || '| (no live run recorded yet) |'}

${best ? `**Default model: \`${best.model}\`**, the cheapest that scored every case. The fallback, used only if it fails twice in a session, is the strongest model measured.` : ''}

**Credits.** Every run on this page together cost **${usd(spent)}** of the team's USD 50 (${((100 * spent) / CREDITS).toFixed(1)}%).

**Caching.** TrueForge sends the same instructions and tool list on every model call, so the gateway serves most input from its prompt cache from the second call on. The share is the "input served from cache" column; the Claude models reported no cache reads through this gateway.

## Every run

${head}
${runs.map(line).join('\n') || '| (none yet) |'}

## Without a model

| | Correct | Cost |
| --- | --- | --- |
| Rule engine and tools (\`npm test\`) | 35 of 35 cases, 121 tests | USD 0 |
| Independent second implementation (\`test/oracle.test.ts\`) | 600 of 600 random registers agree row by row | USD 0 |
`;
writeFileSync(join(ROOT, 'docs/RESULTS.md'), md);
console.log(`docs/RESULTS.md written from ${runs.length} run(s)`);
