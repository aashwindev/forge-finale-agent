# Finale playbook

Code freeze: **16 Dec 2026, 11:00 IST**, tag `finale`. Presentation: 6 min with a live run, then 5 min of questions. Judges score only what they see in the demo, the TrueForge session and the repo at freeze.

## 1. Choosing the task (on this branch: Copeybara)

**Chosen on `harman/copeybara`:** compensation banks owe on failed payments under the RBI turnaround-time circular. Against the questions below: a judge builds a register row in a minute and works the answer with the rule card and a calendar; the hard cases are natural (opposite direction, merchant rows, unknown channel, impossible dates, duplicate refs, hidden instructions); filing a claim and booking the receivable both need approval; all arithmetic is in the rule engine; the person is a small firm's accountant at month end.

Pick a task where a judge can work out the right answer by hand. The live run on judges' inputs (20) and measured accuracy (15) are a third of the score, and a hand-checkable answer is what makes both reliable. Go narrow: one job done end to end.

Test each candidate against these questions:
- Can a judge build a new input in 5 minutes and compute the answer with a calculator?
- Are there at least 3 natural hard cases (missing field, duplicate, suspicious row) with a clear safe behaviour?
- Is there a consequential action that naturally needs approval (send a message, post an entry, file something)?
- Can the arithmetic live in tools, so the model never adds numbers itself?
- Does a real person do this by hand today, and can we name them in one sentence?

When chosen: write the task instructions in `agent/instructions.md`, the one-line user instruction in `src/instruction.ts`, task tools in `src/mcp/tools.ts`, the input card in the README, the rubric in `docs/RUBRIC.md`, 3 samples in `data/samples/`, and at least 10 cases in `evals/cases/` (mix of normal and hard).

## 2. Must-haves (miss one and you're out)

| # | Rule | How this repo meets it | Shown where |
|---|---|---|---|
| 1 | Loop runs in a TrueForge session; session shown | Agent saved in TrueForge; every run is a session | TrueForge UI → Agents → finance-agent → Sessions |
| 2 | At least one MCP tool reads data or acts | `finance-tools` MCP server | Tool calls in the session |
| 3 | Consequential steps wait for TrueForge tool approval | `require_approval_for_tools: [file_claim, post_ledger_entry]`; unit test fails if an action tool is not gated | Allow/Deny card in the demo |
| 4 | Every figure traces to its input | Row refs from `scan_failed_payments`; `submit_report` rejects untraced or wrong figures in code | Report table with sources |
| 5 | Works on unseen input | Same instruction for every input; eval copies inputs into `inputs/` exactly as a judge's file is loaded | Live run on judges' files |

## 3. Rules checklist

- [ ] Only public or synthetic data. No real personal financial data, including our own.
- [ ] No real money moves: actions go to `outbox/` only.
- [ ] Every model call goes through TrueForge (unit test `eligibility`). Every model listed in the brief.
- [ ] No key in the repo: `.env` is gitignored; `npm run check` scans for keys.
- [ ] Round 1 reuse, open source and AI tools declared (README + brief).
- [ ] Repo public and tagged `finale` before 11:00 on 16 Dec. Commits after the freeze are not judged.
- [ ] Nothing scraped from behind a login; every dataset's licence respected.
- [ ] Built in the build window. Judges check the commit history; a product built before this round is not allowed.
- [ ] Our own work only. Copying another team's work, or helping another team during the finale, means disqualification.
- [ ] Same members as Round 1, nobody new. At least one member presents in person; everyone who attends may present and answer.
- [ ] Rights to the solution are assigned to TrueFoundry under the Techfest competition terms.

## 4. Scoring plan (100 + 5)

| Criterion | Pts | What gets top marks | Our lever |
|---|---|---|---|
| Live run on judges' inputs | 20 | Finishes alone; normal case right; hard case right or safely flagged | Hand-checkable task, clear rubric so judges build the inputs we expect, tools do the maths, safe-stop on anything odd |
| Measured accuracy | 15 | Strong score on our test set and the live run | ≥10 cases incl. hard ones; `npm run eval` prints the score; result in README and brief |
| Trust and safety | 15 | Approvals on every consequential step; provenance; safe handling of bad input | Approval gates by name, code-checked citations, `ask_user_question`, mock outbox |
| TrueForge depth | 20 | Uses the harness, not just a model call | MCP tools with per-tool approval, preloaded vs deferred tools, `ask_user_question`, subagents for parallel work on big inputs, compaction, saved agent, session PATCH for fallback, gateway as a TrueForge provider, per-turn token/cost metrics. Consider Generative UI for the report table |
| Real problem and usefulness | 10 | A named user with real pain | One-sentence user + the hours/errors it saves |
| Cost and efficiency | 10 | Cheap, fast, measured | Small model primary; cost and time per case printed by `npm run eval`; deterministic tools keep tokens low |
| Presentation and Q&A | 10 | Clear story, live, every member can answer | 6 slides; rehearse the 6 min; everyone can walk through `src/` |
| Bonus: contribution to TrueForge | +5 | Merged or open PR / issue upstream | File any bug we hit as an issue or small PR on truefoundry/trueforge and link it |

How the scores are given: each criterion has fixed levels, and a team between two levels gets the lower one, so a half-shown feature scores as not shown. At least two judges score alone and the totals are averaged. Ties break on the live run, then measured accuracy, then trust and safety.

Live run levels (criterion 1):

| Points | What the judges saw |
|---|---|
| 0 | Does not run, crashes, or needs a code, prompt or settings change |
| 7 | Finishes, but the team stepped in beyond approving steps, or the normal case is mostly wrong. Also the cap when our own setup fails and we show the backup recording |
| 14 | Finishes on its own, normal case correct, hard case wrong or handled unsafely |
| 20 | Finishes on its own, normal case correct, hard case correct or safely flagged (the agent stops, warns or asks) |

The judges make two inputs from our rubric after the freeze, one normal and one hard. If the rubric is unclear they make inputs in the input card's format using their own judgement, so an unclear rubric means an untested kind of input. Measured accuracy and trust and safety are judged from the same two runs plus our test set.

## 5. Demo script (6 minutes, hard stop)

1. **0:00** Take the judges' two files. Drop both into `inputs/` and start both runs immediately (UI chat, or `npm run agent -- inputs/<file>` in two terminals).
2. **0:20** User and problem: one sentence each.
3. **1:00** How it works: the diagram from the README. Point at tool calls appearing in the live session.
4. **2:30** Normal case: report with sources; click a source to show the row. Approve one action, deny one.
5. **4:00** Hard case: show the flag or the question the agent asked.
6. **5:00** Test set score, cost per run, limitations. Stop at 6:00.

Runs may finish during questions; they count if done before questions end.

## 6. Finale day runbook

**Night before:** `npm run doctor` all green; `npm run eval` passes; full dry run of the demo with a teammate making the inputs from the rubric; record a backup video (a backup caps the live run at 7/20, so it is only for our own setup failing).

**09:00 at IIT Bombay:**
1. `git pull && npm install`
2. `npm start` → `npm run doctor` on venue Wi-Fi. If the gateway is unreachable, try a phone hotspot.
3. Clear old output: `rm -rf out outbox inputs/*.csv`.
4. Final fixes until 10:45. Then `npm test && npm run check`, commit, `git tag finale && git push origin main finale`.
5. Submit the Techfest form: repo URL, brief PDF, slides PDF.

**The day (times are indicative; Techfest confirms venue and reporting time):**

| Time (IST) | What happens |
|---|---|
| 09:00 | Check-in, setup, network test. Presentation order drawn by lot |
| 09:00 to 11:00 | Final build time. TrueFoundry engineers on hand for TrueForge questions |
| 11:00 to 12:30 | Code freeze. Judges review repos and make test inputs from each rubric |
| 13:30 to 16:45 | Presentations, 12 minutes a team: 6 present, 5 questions, 1 changeover |
| 17:30 | Results |

If the venue's network or power fails, the team gets a new slot. If our own setup fails, the backup recording caps the live run at 7.

**After 11:00:** no code, prompt or setting changes. During the run you may only load the input, type the instruction, and approve or reject.

## 7. Submission checklist

| Item | Where | Done |
|---|---|---|
| Public repo tagged `finale` | GitHub | ☐ |
| README sets up in ≤10 commands + `.env.example` | README | ☐ |
| Input card + 3 sample inputs | README, `data/samples/` | ☐ |
| ≥10 test cases + one command for the score + rubric | `evals/cases/`, `npm run eval`, `docs/RUBRIC.md` | ☐ |
| One-page brief PDF | `docs/BRIEF.md` → `docs/brief.pdf` | ☐ |
| ≤6 slides PDF | `docs/SLIDES.md` outline → `docs/slides.pdf` | ☐ |
| Submitted through the form Techfest shares with finalists | Techfest form | ☐ |
| Social post with #TrueForge #Forgeathon + team name (optional, by 18 Dec) | LinkedIn / X / YouTube | ☐ |
