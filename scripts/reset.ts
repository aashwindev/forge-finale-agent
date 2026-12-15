import { rmSync } from 'node:fs';
import { config } from '../src/config.ts';

// `npm run reset`: empties the mock filing register, ledger and outbox, and the saved reports,
// so the next run starts with nothing filed. Input files, samples and TrueForge's own data are untouched.
for (const dir of [config.outboxDir, config.reportsDir]) rmSync(dir, { recursive: true, force: true });
console.log('Cleared outbox/ (mock filings, letters, ledger) and out/ (saved reports). Nothing is filed or booked.');
