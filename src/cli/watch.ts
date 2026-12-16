import { ForgeClient } from '../forge.ts';
import { watchText } from '../copeybara/watch.ts';

// `npm run watch`: start the monthly watch now through its TrueForge schedule (the run shows under the schedule in the
// TrueForge UI). `npm run watch -- --local` prints what the watch tool returns, with no model and no TrueForge.
if (process.argv.includes('--local')) {
  const today = process.argv.find(a => /^\d{4}-\d{2}-\d{2}$/.test(a));
  console.log(watchText(today ?? new Date(Date.now() + 330 * 60000).toISOString().slice(0, 10)));
} else {
  const run = await new ForgeClient().runWatchNow();
  console.log(`Monthly watch started in TrueForge: ${JSON.stringify(run?.data ?? run).slice(0, 300)}`);
}
