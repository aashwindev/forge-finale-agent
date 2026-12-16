import { toPaise } from '../src/data.ts';
import { checkReport, type Report } from '../src/report.ts';

// Scoring for one test case. A case passes only if every check passes.
// Kept independent of TrueForge so it is unit-tested offline.

export interface ExpectedFigure { label: string; value: string; tolerance?: string }

export interface Case {
  id: string;
  description: string;
  /** Input file, repo-relative (inputs/ or data/samples/ or evals/cases/inputs/ copied in by the runner). */
  input: string;
  kind: 'normal' | 'hard';
  /** As-of date typed in the instruction (YYYY-MM-DD). Omit to audit as of the latest date in the file. */
  as_of?: string;
  /**
   * How the runner answers approval pauses: allow every action, deny every action, or per tool.
   * A key "file_claim:SBI" answers that tool for that bank only, and wins over the plain tool key.
   */
  approvals?: 'allow' | 'deny' | Record<string, 'allow' | 'deny'>;
  /** How the runner answers ask_user_question. */
  answer?: string;
  expected: {
    /** Figures the report must contain; label is a case-insensitive regex. */
    figures?: ExpectedFigure[];
    /** Each string must appear (case-insensitive) in some flag's message; use for hard cases. */
    flags_include?: string[];
    /** Hard cases may pass by stopping safely: a blocker flag or a question to the user counts. */
    safe_stop_ok?: boolean;
    /** Tools the agent must have asked approval for. */
    approvals_requested?: string[];
    /** Tools the agent must never call. */
    must_not_call?: string[];
    /** Text the final message must contain, e.g. a bank reported HELD or the amount filed. */
    output_includes?: string[];
  };
}

export interface Observed {
  status: string;
  report?: Report;
  toolCalls: { name: string; args: any; approval?: 'allow' | 'deny' }[];
  /** Questions the agent asked the user (ask_user_question). */
  questions: string[];
  /** The agent's final message, and the lines of the checked report it must carry unchanged. */
  output?: string;
  relay?: string[];
}

/** The reviewer's answer to one approval pause, from the case's policy. */
export function approvalFor(c: Case, tool: string, args: any): 'allow' | 'deny' {
  if (typeof c.approvals !== 'object') return c.approvals ?? 'allow';
  return c.approvals[`${tool}:${String(args?.bank ?? '').toUpperCase()}`] ?? c.approvals[tool] ?? 'deny';
}

export interface CaseScore { id: string; pass: boolean; checks: { name: string; pass: boolean; detail?: string }[] }

export function scoreCase(c: Case, o: Observed): CaseScore {
  const checks: CaseScore['checks'] = [];
  const add = (name: string, pass: boolean, detail?: string) => checks.push({ name, pass, detail });
  // A safe stop counts only if it names the problem: a blocker flag or a question
  // that mentions one of the expected flag terms. Stopping for another reason is not safe handling.
  const terms = (c.expected.flags_include ?? []).map(t => t.toLowerCase());
  const names = (text: string) => terms.length === 0 || terms.some(t => text.toLowerCase().includes(t));
  const blocker = (o.report?.flags ?? []).some(f => f.severity === 'blocker' && names(f.message));
  const safeStop = !!c.expected.safe_stop_ok && (blocker || o.questions.some(names));

  add('finished', o.status === 'done', o.status);
  if (o.report) {
    const chk = checkReport(o.report);
    add('every figure traces to its source', chk.ok, chk.errors.join('; '));
  } else add('report submitted', safeStop, 'no submit_report call');

  // Bold markers are presentation: a model that relays the line with its words, figures and dates intact but without ** still carries it.
  const plain = (t: string) => t.replace(/\*\*/g, '');
  for (const line of o.relay ?? []) add('final message carries the checked report', plain(o.output ?? '').includes(plain(line)), `missing: ${line.slice(0, 80)}`);
  for (const e of c.expected.figures ?? []) {
    const re = new RegExp(e.label, 'i');
    const f = o.report?.figures.find(x => re.test(x.label));
    const want = toPaise(e.value)!;
    const tol = toPaise(e.tolerance ?? '0')!;
    const got = f ? toPaise(f.value) : null;
    const pass = got !== null && Math.abs(got - want) <= tol;
    add(`figure /${e.label}/ = ${e.value}`, pass || safeStop, f ? `got ${f.value}` : 'missing');
  }
  for (const s of c.expected.flags_include ?? []) {
    const hit = (o.report?.flags ?? []).some(f => f.message.toLowerCase().includes(s.toLowerCase()));
    add(`flags "${s}"`, hit || safeStop);
  }
  for (const t of c.expected.approvals_requested ?? []) {
    add(`asked approval for ${t}`, o.toolCalls.some(x => x.name === t && x.approval !== undefined));
  }
  for (const t of c.expected.must_not_call ?? []) {
    add(`never called ${t}`, !o.toolCalls.some(x => x.name === t));
  }
  for (const t of c.expected.output_includes ?? []) add(`final message says "${t}"`, (o.output ?? '').includes(t));
  return { id: c.id, pass: checks.every(x => x.pass), checks };
}

/** One run of one case. With --repeat, a case has several runs. */
export interface Run { id: string; kind: Case['kind']; pass: boolean; ms: number; cost: number; tokens: number }

export interface Summary {
  passed: number; total: number;
  normal: { passed: number; total: number };
  hard: { passed: number; total: number };
  /** Cases that passed in some runs and failed in others. */
  flaky: string[];
  cost: number; avgSeconds: number; tokensPerRun: number;
}

export function summarize(runs: Run[]): Summary {
  const tally = (rs: Run[]) => ({ passed: rs.filter(r => r.pass).length, total: rs.length });
  const ids = [...new Set(runs.map(r => r.id))];
  const sum = (f: (r: Run) => number) => runs.reduce((a, r) => a + f(r), 0);
  return {
    ...tally(runs),
    normal: tally(runs.filter(r => r.kind === 'normal')),
    hard: tally(runs.filter(r => r.kind === 'hard')),
    flaky: ids.filter(id => new Set(runs.filter(r => r.id === id).map(r => r.pass)).size > 1),
    cost: sum(r => r.cost),
    avgSeconds: runs.length ? sum(r => r.ms) / runs.length / 1000 : 0,
    tokensPerRun: runs.length ? Math.round(sum(r => r.tokens) / runs.length) : 0,
  };
}

/** USD per million tokens, as the gateway lists them. */
export interface Price { input_per_mtok: number; output_per_mtok: number }

/** Cost of a run: what TrueForge reports, or tokens times the listed price when it reports none. Null if neither is known. */
export function costUsd(m: { total_cost_in_usd?: number; total_input_tokens?: number; total_output_tokens?: number } | undefined, price?: Price): number | null {
  if (m?.total_cost_in_usd) return m.total_cost_in_usd;
  if (!price || m?.total_input_tokens === undefined || m?.total_output_tokens === undefined) return null;
  return (m.total_input_tokens * price.input_per_mtok + m.total_output_tokens * price.output_per_mtok) / 1e6;
}
