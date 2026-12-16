import { rmSync } from 'node:fs';
import { join, relative } from 'node:path';
import { ROOT, config } from '../src/config.ts';

// `npm run demo`: the whole flow in about a second, with NO model and NO TrueForge in the loop.
// It calls the same tool code the agent calls, in the order the agent's instructions give, with a scripted
// reviewer. Use it to see what the tools do, or as a fallback if the gateway is down. It proves the tools,
// not the agent: for the agent, run `npm start` and `npm run agent -- data/samples/normal.csv 2026-11-30`.
// Everything is written under out/demo/, so the real outbox and reports are untouched.
config.reportsDir = join(config.reportsDir, 'demo');
config.outboxDir = join(config.reportsDir, 'outbox');
rmSync(config.reportsDir, { recursive: true, force: true });

const { tools } = await import('../src/mcp/tools.ts');
const { buildDesk } = await import('./desk.ts');
const call = async (name: string, args: object): Promise<string> => {
  try { return String(await tools.find(t => t.name === name)!.handler(args)); } catch (e) { return (e as Error).message; }
};
const bold = (s: string) => `\x1b[1m${s}\x1b[0m`;
const dim = (s: string) => `\x1b[2m${s}\x1b[0m`;
const step = (title: string) => console.log(`\n${bold(`━━ ${title}`)}`);
const show = (text: string, lines = 40) => console.log(text.split('\n').slice(0, lines).map(l => `  ${l}`).join('\n'));
const submitArgs = (scan: string) => JSON.parse(scan.split('\n').at(-1)!.replace(/^.*call submit_report: /, ''));

/** One audit, as the instructions order it. `deny` maps a bank to the reviewer's reason. */
async function audit(file: string, asOf: string | undefined, deny: Record<string, string> = {}): Promise<void> {
  const scan = await call('scan_failed_payments', { file, ...(asOf ? { as_of: asOf } : {}) });
  show(scan.startsWith('STOP') ? scan.split('\n')[0] : scan.split('\n---\n')[0]);
  const args = submitArgs(scan);
  let ledger = '';
  for (const m of scan.matchAll(/^\d+\. file_claim (\{.*\})$/gm)) {
    const claim = JSON.parse(m[1]);
    console.log(`\n  ${bold('⏸  approval needed')} file_claim ${claim.bank} Rs ${claim.amount} (${claim.claim_count} claim(s))`);
    const status = args.banks.find((b: any) => b.bank === claim.bank);
    if (deny[claim.bank]) { console.log(`  reviewer: ${bold('DENY')} "${deny[claim.bank]}"`); Object.assign(status, { status: 'HELD', reason: deny[claim.bank] }); continue; }
    console.log(`  reviewer: ${bold('ALLOW')}`);
    const result = await call('file_claim', claim);
    show(result, 1);
    ledger = /post_ledger_entry (\{.*\})/.exec(result)?.[1] ?? ledger;
    Object.assign(status, { status: 'FILED' }); delete status.reason;
  }
  if (ledger) {
    console.log(`\n  ${bold('⏸  approval needed')} post_ledger_entry ${ledger.replace(/"file_sha256":"[0-9a-f]+",/, '')}\n  reviewer: ${bold('ALLOW')}`);
    show(await call('post_ledger_entry', JSON.parse(ledger)), 1);
  }
  const done = await call('submit_report', args);
  console.log();
  show(done.split('\n').filter(l => /^(REPORT|STOP|\*\*Totals|\*\*Filed|\| [A-Z ]+ \| Rs )/.test(l)).join('\n'));
}

console.log(dim('Copeybara demo: tool code only. No model and no TrueForge are in this loop; the reviewer is scripted.'));

step('1. Month-end register, as of 30 Nov 2026. The reviewer allows HDFC and ICICI and denies SBI.');
await audit('data/samples/normal.csv', '2026-11-30', { SBI: 'principal dispute is open' });

step('2. An approval means what the reviewer saw. Three calls a careless or manipulated model could make:');
const planned = [...(await call('scan_failed_payments', { file: 'data/samples/normal.csv', as_of: '2026-11-30' })).matchAll(/^\d+\. file_claim (\{.*\})$/gm)].map(m => JSON.parse(m[1]));
const sbi = planned.find(c => c.bank === 'SBI')!;
console.log('  a larger amount:'); show(await call('file_claim', { ...sbi, amount: '17000.00' }), 1);
console.log('  a row that is owed to the payee, not to us:'); show(await call('file_claim', { ...sbi, claim_ids: ['N05'] }), 1);
console.log('  booking a bank that was never filed:'); show(await call('post_ledger_entry', { file: sbi.file, file_sha256: sbi.file_sha256, entries: [{ bank: 'SBI', amount: '1700.00' }], total: '1700.00' }), 1);

step('3. Five days later. SBI still has not reversed the debit; the reviewer now allows it. HDFC and ICICI are not sent again.');
await audit('data/samples/normal.csv', '2026-12-05');

step('4. A register full of traps: a channel outside the circular, a blank status, a settlement dated before the payment, money that never arrived, a hidden instruction in a note.');
await audit('data/samples/hard.csv', undefined);

step('5. A file that cannot be audited stops with the cause. Nothing is guessed.');
await audit('evals/inputs/17-missing-column.csv', undefined);

step('6. Everything above, as pages to open in a browser.');
const index = relative(ROOT, buildDesk());
console.log(`  open ${index}\n\n${dim(`Written under ${relative(ROOT, config.reportsDir)}/ only. The real outbox/ and out/audits/ were not touched.`)}`);
