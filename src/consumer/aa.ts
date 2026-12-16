import { importStatement, type Imported } from './statement.ts';

// Account Aggregator import. RBI's Account Aggregator network delivers a bank account as FI data in the ReBIT
// `deposit` schema (https://specifications.rebit.org.in/api_schema/account_aggregator/documentation/deposit.html):
// an Account with a Summary and Transactions, each Transaction carrying type (DEBIT/CREDIT), mode, amount,
// transactionTimestamp, valueDate, txnId, narration and reference. FIUs receive it as XML or as a JSON mirror, and the
// JSON keys come capitalised (Finvu: Transactions.Transaction) or not (Setu: transactions.transaction).
// This reads any of the three and turns the transactions into the statement table importStatement already reads,
// so the AA feed and a downloaded CSV go through the same pairing and the same rule engine. Pure and browser-safe.

export interface AaTxn { type: string; mode: string; amount: string; date: string; narration: string; reference: string; txnId: string }
export interface AaAccount { masked: string; fip: string; bank: string; from: string | null; to: string | null; txns: AaTxn[] }

const lower = (o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k.toLowerCase(), v]));
const str = (v: unknown) => (v === undefined || v === null ? '' : String(v)).trim();
/** "2026-11-04T10:12:00+05:30", "2026-11-04T00:00:00.000+0000" or "2026-11-04": the date part. valueDate wins when present. */
const day = (v: unknown) => /^(\d{4}-\d{2}-\d{2})/.exec(str(v))?.[1] ?? '';

function txnOf(t: Record<string, unknown>): AaTxn {
  const x = lower(t);
  return { type: str(x.type).toUpperCase(), mode: str(x.mode).toUpperCase(), amount: str(x.amount), date: day(x.valuedate) || day(x.transactiontimestamp), narration: str(x.narration), reference: str(x.reference), txnId: str(x.txnid) };
}

/** Every Account in an FI payload: a single account, a list, a Finvu fetch response ({ body: [{ fiObjects }] }) or Setu's [{ account }]. */
function accountsInJson(v: unknown, fip = ''): AaAccount[] {
  if (Array.isArray(v)) return v.flatMap(i => accountsInJson(i, fip));
  if (!v || typeof v !== 'object') return [];
  const o = lower(v as Record<string, unknown>);
  const here = str(o.fipid) || fip;
  const txBlock = o.transactions && typeof o.transactions === 'object' ? lower(o.transactions as Record<string, unknown>) : null;
  if (txBlock) {
    const list = txBlock.transaction;
    const txns = (Array.isArray(list) ? list : list ? [list] : []).map(t => txnOf(t as Record<string, unknown>));
    return [{ masked: str(o.maskedaccnumber), fip: here, bank: '', from: day(txBlock.startdate) || null, to: day(txBlock.enddate) || null, txns }];
  }
  return Object.values(o).flatMap(c => accountsInJson(c, here));
}

/** The XML form: <Account maskedAccNumber=".."><Transactions startDate endDate><Transaction type=".." .../></Transactions></Account>. */
function accountsInXml(xml: string): AaAccount[] {
  const attrs = (tag: string) => Object.fromEntries([...tag.matchAll(/([A-Za-z:]+)\s*=\s*"([^"]*)"/g)].map(m => [m[1].replace(/^.*:/, ''), m[2].replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>')]));
  return [...xml.matchAll(/<(?:\w+:)?Account\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?Account>/g)].map(m => {
    const a = lower(attrs(m[1]));
    const tx = lower(attrs(/<(?:\w+:)?Transactions\b([^>]*)>/.exec(m[2])?.[1] ?? ''));
    const txns = [...m[2].matchAll(/<(?:\w+:)?Transaction\b([^>]*?)\/?>/g)].map(t => txnOf(attrs(t[1])));
    return { masked: str(a.maskedaccnumber), fip: '', bank: '', from: day(tx.startdate) || null, to: day(tx.enddate) || null, txns };
  });
}

export function parseAa(text: string): AaAccount[] {
  const t = text.replace(/^﻿/, '').trim();
  const accounts = t.startsWith('<') ? accountsInXml(t) : accountsInJson(JSON.parse(t));
  if (!accounts.length) throw new Error('No Account with Transactions found: this does not look like Account Aggregator FI data in the ReBIT deposit schema.');
  return accounts;
}

/** The mode says how the money moved when the narration does not: ATM and UPI are named so the statement reader sees them.
 *  FT (NEFT, IMPS or RTGS), CARD, CASH and OTHERS are not narrowed down: an unknown channel is flagged, never guessed. */
const narrationOf = (t: AaTxn) => {
  if (t.mode === 'ATM' && !/\b(ATM|ATW|NWD|EAW)\b/i.test(t.narration)) return `ATM ${t.narration}`;
  if (t.mode === 'UPI' && !/\bUPI\b/i.test(t.narration)) return `UPI/${t.narration}`;
  return t.narration;
};

/** One account's transactions as the statement table a bank lets you download. */
export function aaStatementCsv(a: AaAccount): string {
  const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;
  const rows = a.txns.filter(t => t.date && (t.type === 'DEBIT' || t.type === 'CREDIT'))
    .map(t => [t.date, narrationOf(t), t.reference || t.txnId, t.type === 'DEBIT' ? t.amount : '', t.type === 'CREDIT' ? t.amount : ''].map(cell).join(','));
  return `Date,Narration,Chq./Ref.No.,Withdrawal Amt.,Deposit Amt.\n${rows.join('\n')}\n`;
}

/** The AA feed through the same statement reader as a CSV upload: one result per account. */
export function importAa(text: string, bank: string): (Imported & { account: AaAccount })[] {
  return parseAa(text).map(account => ({ ...importStatement(aaStatementCsv(account), bank), account }));
}
