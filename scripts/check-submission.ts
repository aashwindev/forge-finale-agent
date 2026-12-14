import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';

// Pre-freeze check against the brief's submission rules. Run: npm run check
// Fails until the task-specific parts are filled in, on purpose.

const problems: string[] = [];
/** Things to do at the freeze itself; listed, but they do not fail the check. */
const atFreeze: string[] = [];
const read = (p: string) => readFileSync(join(ROOT, p), 'utf8');

// README: setup in 10 commands or fewer (commands inside the first two bash blocks of the Setup section).
const readme = read('README.md');
const setup = readme.split('## Setup')[1]?.split('\n## ')[0] ?? '';
const commands = [...setup.matchAll(/```bash\n([\s\S]*?)```/g)].flatMap(m => m[1].split('\n')).map(l => l.replace(/#.*/, '').trim()).filter(Boolean);
if (!setup) problems.push('README has no "## Setup" section');
else if (commands.length > 10) problems.push(`README setup has ${commands.length} commands; the limit is 10`);
if (/\bTBD\b/.test(readme)) problems.push('README still has TBD sections');
if (!/## Input card/.test(readme)) problems.push('README has no input card');

// .env.example present, with no real key.
if (!existsSync(join(ROOT, '.env.example'))) problems.push('.env.example missing');
else if (/^(TFY_API_KEY|\w*KEY\w*)=\S{8,}/m.test(read('.env.example'))) problems.push('.env.example contains what looks like a real key');

// Samples and cases.
const samples = readdirSync(join(ROOT, 'data/samples')).filter(f => !f.startsWith('.') && !f.startsWith('example_'));
if (samples.length < 3) problems.push(`data/samples has ${samples.length} real sample inputs; need 3`);
const cases = readdirSync(join(ROOT, 'evals/cases')).filter(f => f.endsWith('.json') && !f.startsWith('example-'));
if (cases.length < 10) problems.push(`evals/cases has ${cases.length} real cases; need at least 10`);
const kinds = cases.map(f => JSON.parse(read(`evals/cases/${f}`)).kind);
if (cases.length && !kinds.includes('hard')) problems.push('no hard cases in evals/cases');
for (const f of cases) {
  const e = JSON.parse(read(`evals/cases/${f}`)).expected ?? {};
  if (!e.figures?.length && !e.flags_include?.length) problems.push(`evals/cases/${f} has no expected answer (figures or flags_include)`);
}

// The two PDFs: a one-page brief and at most six slides.
const pages = (p: string) => (readFileSync(join(ROOT, p), 'latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
for (const [file, max, what] of [['docs/brief.pdf', 1, 'one-page brief'], ['docs/slides.pdf', 6, 'slides']] as const) {
  if (!existsSync(join(ROOT, file))) { problems.push(`${file} missing (the ${what}, as a PDF)`); continue; }
  const n = pages(file);
  if (n === 0) atFreeze.push(`could not count the pages of ${file}; confirm by eye that it is ${max} page(s) or fewer`);
  else if (n > max) problems.push(`${file} has ${n} pages; the limit is ${max}`);
}
if (!/## Models/.test(readme)) problems.push('README has no "## Models" section (every model must be listed)');

// Rubric: the five sections the brief requires, filled in.
const rubric = read('docs/RUBRIC.md');
for (const h of ['Input format', 'How to make a new case', 'How to work out the right answer', 'What counts as correct', 'Hard and unusual cases']) {
  const body = rubric.split(`## ${h}`)[1]?.split('\n## ')[0];
  if (body === undefined) problems.push(`RUBRIC.md missing "${h}"`);
  else if (/\bTBD\b/.test(body)) problems.push(`RUBRIC.md "${h}" is still TBD`);
}

// Agent instructions filled in.
if (read('agent/instructions.md').includes('TASK-SPECIFIC INSTRUCTIONS GO HERE')) problems.push('agent/instructions.md still has the placeholder task section');

// No secrets in tracked files.
try {
  const hits = execSync(`git -C "${ROOT}" grep -nIE "(sk-[A-Za-z0-9_-]{20,}|eyJ[A-Za-z0-9_-]{30,}\\.|BEGIN (RSA|OPENSSH) PRIVATE KEY)" -- . ':!package-lock.json'`, { encoding: 'utf8' }).trim();
  if (hits) problems.push(`possible secrets in tracked files:\n${hits}`);
} catch { /* git grep exits 1 when nothing matches */ }
try {
  if (execSync(`git -C "${ROOT}" ls-files .env`, { encoding: 'utf8' }).trim()) problems.push('.env is tracked by git');
} catch { /* not a git repo */ }

// The tag judges look at must be the commit we mean, and it must be on GitHub.
const git = (cmd: string) => { try { return execSync(`git -C "${ROOT}" ${cmd}`, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
if (git('status --porcelain --untracked-files=no')) atFreeze.push('commit or discard the uncommitted changes');
const head = git('rev-parse HEAD');
const tag = git('rev-parse -q --verify "refs/tags/finale^{commit}"');
if (!tag) atFreeze.push('git tag finale && git push origin main finale');
else if (tag !== head) atFreeze.push('the finale tag is not on the latest commit: git tag -f finale && git push -f origin finale');
if (head && git('rev-parse -q --verify origin/main') !== head) atFreeze.push('push main: origin/main is not at the latest commit');

if (problems.length) {
  console.log(`✗ ${problems.length} problem(s) before submission:\n- ${problems.join('\n- ')}`);
  if (atFreeze.length) console.log(`\nStill to do at the freeze:\n- ${atFreeze.join('\n- ')}`);
  process.exit(1);
}
console.log('✓ Submission checks pass.');
if (atFreeze.length) console.log(`Still to do at the freeze:\n- ${atFreeze.join('\n- ')}`);
