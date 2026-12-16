import { build, type Plugin } from 'esbuild';
import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../src/config.ts';

// `npm run build:check`: bundles the phone page (src/consumer/page.ts) with the rule engine for the browser.
//   web/assets/consumer.js    served by `npm run web` at /check
//   docs/check/               the same page as a static site (GitHub Pages), no server needed
//   web/assets/me.js, docs/me/  the dashboard (src/consumer/me.ts), the same way
//   docs/index.html, docs/assets/  the landing page and brand images, so docs/ is the whole hosted site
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

export async function bundleCheck(entry = 'page'): Promise<string> {
  const out = await build({
    entryPoints: [join(ROOT, `src/consumer/${entry}.ts`)], bundle: true, loader: { '.csv': 'text', '.txt': 'text' }, write: false, format: 'iife', platform: 'browser',
    target: 'es2020', minify: true, legalComments: 'none', plugins: [browserStubs],
    banner: { js: '/* Copeybara phone check: built by `npm run build:check` from src/consumer/page.ts and data/rule-card.json. Do not edit. */' },
  });
  return out.outputFiles[0].text;
}

if (import.meta.filename === process.argv[1]) {
  for (const [entry, page, asset, dir] of [['page', 'check.html', 'consumer.js', 'check'], ['me', 'me.html', 'me.js', 'me']]) {
    const js = await bundleCheck(entry);
    writeFileSync(join(ROOT, 'web/assets', asset), js);
    const site = join(ROOT, 'docs', dir);
    mkdirSync(join(site, 'assets'), { recursive: true });
    // Absolute on the hosted copy, so the page works at /check as well as /check/.
    writeFileSync(join(site, 'index.html'), readFileSync(join(ROOT, 'web', page), 'utf8').replace(`src="assets/${asset}"`, `src="/${dir}/assets/${asset}"`));
    writeFileSync(join(site, 'assets', asset), js);
    console.log(`web/assets/${asset} and docs/${dir}/ written (${(js.length / 1024).toFixed(1)} KB)`);
  }
  // The hosted site (Vercel, from docs/): the landing page, its stylesheet and the brand images.
  mkdirSync(join(ROOT, 'docs/assets'), { recursive: true });
  cpSync(join(ROOT, 'web/landing.html'), join(ROOT, 'docs/index.html'));
  for (const f of ['site.css', 'landing.js', 'fx.js', 'copey-song.mp3']) cpSync(join(ROOT, 'web/assets', f), join(ROOT, 'docs/assets', f));
  cpSync(join(ROOT, 'web/assets/brand'), join(ROOT, 'docs/assets/brand'), { recursive: true });
  console.log('docs/index.html and docs/assets/ written');
}
