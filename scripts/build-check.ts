import { build, type Plugin } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';

// `npm run build:check`: bundles the phone page (src/consumer/page.ts) with the rule engine for the browser.
//   web/assets/consumer.js    served by `npm run web` at /check
//   docs/check/               the same page as a static site (GitHub Pages), no server needed
// The engine reads the rule card from disk; in the bundle that read returns the card embedded at build time,
// so the phone runs the same engine on the same card. Nothing else from node:fs or the config is used by it.

const card = readFileSync(join(ROOT, 'data/rule-card.json'), 'utf8');

const browserStubs: Plugin = {
  name: 'browser-stubs',
  setup(b) {
    b.onResolve({ filter: /^node:(fs|path)$|\/config\.ts$/ }, a => ({ path: a.path, namespace: 'stub' }));
    b.onLoad({ filter: /.*/, namespace: 'stub' }, a => {
      if (a.path === 'node:fs') return { contents: `const card = ${JSON.stringify(card)};
export const readFileSync = () => card;
const none = () => { throw new Error('No file access in the browser'); };
export const existsSync = () => false, readdirSync = none, statSync = none, writeFileSync = none, mkdirSync = none, appendFileSync = none;`, loader: 'js' };
      if (a.path === 'node:path') return { contents: `export const sep = '/';
export const join = (...p) => p.filter(Boolean).join('/');
export const resolve = join, relative = (a, b) => b, basename = p => p.split('/').pop(), dirname = p => p.split('/').slice(0, -1).join('/');`, loader: 'js' };
      return { contents: `export const ROOT = ''; export const config = { inputsDir: '', samplesDir: '', evalInputsDir: '' };`, loader: 'js' };
    });
  },
};

export async function bundleCheck(): Promise<string> {
  const out = await build({
    entryPoints: [join(ROOT, 'src/consumer/page.ts')], bundle: true, write: false, format: 'iife', platform: 'browser',
    target: 'es2020', minify: true, legalComments: 'none', plugins: [browserStubs],
    banner: { js: '/* Harjana phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */' },
  });
  return out.outputFiles[0].text;
}

if (import.meta.filename === process.argv[1]) {
  const js = await bundleCheck();
  writeFileSync(join(ROOT, 'web/assets/consumer.js'), js);
  const site = join(ROOT, 'docs/check');
  mkdirSync(join(site, 'assets'), { recursive: true });
  cpSync(join(ROOT, 'web/check.html'), join(site, 'index.html'));
  writeFileSync(join(site, 'assets/consumer.js'), js);
  console.log(`web/assets/consumer.js and docs/check/ written (${(js.length / 1024).toFixed(1)} KB)`);
}
