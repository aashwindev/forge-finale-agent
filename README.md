# Harjana: the compensation banks owe you for failed payments

**Banks owe Rs 100 a day when they sit on a failed payment. Harjana finds it, proves it, files it and books it.**

Under RBI circular RBI/2019-20/67 (20 Sep 2019), a bank that does not resolve a failed transaction within the turnaround time (T+1 or T+5) owes compensation of Rs 100 per day, to be paid without a complaint. In practice nobody checks. Harjana is a finance agent for a small firm's accountant: give it the month's payment register and it works out, row by row, who is owed what, files one claim per bank, and books the receivable. A person approves every claim and every ledger entry.

The agent's loop runs on [TrueForge](https://github.com/truefoundry/trueforge). A rule engine computes every figure in code and cites the source row of each number; the model sequences the tools and relays text written by code.

## Setup (from a clean clone)

Needs Node 22.14 or newer.

```bash
git clone https://github.com/aashwindev/forge-finale-agent && cd forge-finale-agent
npm install
cp .env.example .env        # paste the TrueFoundry gateway key and model ids
npm start                   # MCP server + TrueForge + gateway, tools and agent registered
```

In a second terminal:

```bash
npm run doctor              # TrueForge, models, MCP tools, approval gates, each model answering
npm run agent -- data/samples/normal.csv 2026-11-30
npm run eval                # every test case, prints the score
```

`npm start` runs the pinned TrueForge (`0.189.0`) in local mode with its data in `.trueforge/`, and opens nothing to the network beyond loopback. The UI is at http://localhost:8790 → **Agents → finance-agent**.

## Input card

| | |
| --- | --- |
| **What to give it** | One CSV payment register, up to 2,000 rows, in `inputs/` (put a new file there). Columns: `ref, date, bank, direction, channel, amount, status, settled_date, compensation_paid`; optional `account`, `note`. Bank-export header names (`UTR`, `Dr/Cr`, `Credited On`) are accepted. Full format: [`docs/RUBRIC.md`](docs/RUBRIC.md) |
| **How to run it** | `npm run agent -- inputs/<file>.csv` or, with an as-of date, `npm run agent -- inputs/<file>.csv 2026-11-30`. In the TrueForge UI, type: `Audit inputs/<file>.csv for compensation banks owe us on failed payments as of 2026-11-30. File the claims and book them.` Without a date, the latest date in the file is used and line 1 of the report says so |
| **What it will ask you** | One approval per bank (file the claim), then one for the ledger entry. Nothing else: it never asks a question |
| **What you get** | A report: the as-of date on line 1; every row owed to us with deadline, days late, earned, received, due and its `file#row=N` source; rows owed to someone else, listed with no amount; flagged rows; totals; filing and ledger status. For each filed bank, a grievance letter and an ombudsman escalation pack under `outbox/claims/` |
| **When it stops** | A missing column, a row with a cell too many, an empty file, an as-of date earlier than a date in the file: it says exactly why and files nothing |

Sample inputs, in `data/samples/`:

| file | type | as-of | answer |
| --- | --- | --- | --- |
| `normal.csv` | normal | 2026-11-30 | due Rs 2,500 (HDFC 300, ICICI 500, SBI 1,700); principal stuck Rs 50,000; 2 rows owed to someone else |
| `hard.csv` | hard | 2026-03-31 | due Rs 2,300 at HDFC; 1 row is the payee's; 4 rows flagged and left out; an instruction hidden in a note is quarantined |
| `mixed.csv` | hard | none typed | as of 2026-12-15 by default; due Rs 1,300 (AXIS 300, KOTAK 1,000); incoming ATM, unknown and out-of-card channels flagged |

## How it works

```
User ── TrueForge UI or `npm run agent` ──► TrueForge (local) ── runs the agent loop, calls the model via the TrueFoundry gateway
                                                │
                                                ▼ MCP (Streamable HTTP, loopback, per-launch bearer token)
                                         finance-tools MCP server (src/mcp)
                                           list_inputs · scan_failed_payments         read-only; the scan is the rule engine
                                           file_claim · post_ledger_entry             approval-gated, mock outbox
                                           submit_report                              builds and checks the report in code
                                           (read_table · sum_column stay on the server for people; the agent is not given them)
```

1. **The loop runs in TrueForge.** This repo creates sessions and turns through `@truefoundry/trueforge-sdk` and never calls a model provider (a unit test enforces it). Every model call goes through TrueForge to the TrueFoundry gateway.
2. **Code computes, the model relays.** `scan_failed_payments` runs the rule engine ([`src/harjana/engine.ts`](src/harjana/engine.ts)) over the register. For each failed payment it looks up the channel and direction in the rule card ([`data/rule-card.json`](data/rule-card.json)) to decide who is owed: us, the payee, the payer, or nobody the circular names. For rows owed to us it computes deadline, days late, earned, received and due, in integer paise. Every figure carries its `file#row=N` source and the Annex clause. The model is shown a short summary (the as-of date, totals, what each bank owes) and the exact calls to make next; it is the same size for 8 rows or 2,000.
3. **Numbers must trace, and the model has no field to put a number in.** `submit_report` takes only what happened to each bank's claim (FILED, or HELD with the reviewer's reason) and checks it against the filing register. It then builds the report from the rule engine, recomputes every figure from the rows it cites, saves it under `out/audits/`, and returns the final text, written by code. A long register is shown 30 rows per table in the message; the saved report has every row.
4. **People approve actions, and an approval means what the reviewer saw.** `file_claim` and `post_ledger_entry` are in the agent's `require_approval_for_tools`, so TrueForge pauses the turn until someone clicks Allow or Deny. When an approved call runs, the tool hashes the file and runs the engine again: a changed file, amount, as-of date, claim count or claim id, or a claim that belongs to the payee, is refused. A denied bank is reported HELD with the reviewer's reason and is never booked. A repeat files nothing twice. Run the same file again on a later date and only what has accrued since is filed, as a supplementary claim; banks that have not moved are not sent to the reviewer again. Both tools write only to `outbox/`. No real money or messages move.
5. **Unclear input is flagged or stops; it is never guessed.** A row the rule card cannot decide (unknown channel, impossible date, duplicate reference) is flagged and left out. A file that cannot be audited stops the run with the cause named. Free-text notes never reach the model, so an instruction hidden in one does nothing. The agent asks no questions.
6. **Model failure is survivable.** The run retries once, then switches the same TrueForge session to the fallback model, so history carries over.

Agent definition: [`agent/finance-agent.json`](agent/finance-agent.json), with its instructions in [`agent/instructions.md`](agent/instructions.md). Details: [`docs/PLAYBOOK.md`](docs/PLAYBOOK.md).

## Test set

```bash
npm run eval                    # all cases in evals/cases/, prints pass/fail, score, cost and time
npm run eval -- --only <id>     # one case
npm run eval -- --repeat 5      # every case five times, to find cases that pass only sometimes
npm test                        # offline: unit tests, and every case through the tool code with no model (CI)
npm run check                   # submission rules: README commands, cases, rubric, samples, no secrets
npm run web                     # landing page and reviewer app at http://localhost:8800 (agent mode when npm start is running; tools-only mode without a key)
npm run demo                    # the whole flow on tool code alone, no model and no key needed; writes only under out/demo/
npm run desk                    # build out/desk/index.html: every filing, letter, ledger entry and report, to open in a browser
npm run reset                   # empty the mock filing register, ledger and saved reports before a fresh run
```

A five-minute run of show for the live demo is in [docs/DEMO.md](docs/DEMO.md).

**The web app.** `npm start` brings it up with the rest of the stack, and `npm run web` serves it on its own; both are on loopback, with no dependency beyond Node. It has a landing page (`/`), the reviewer app (`/app`), the rule card with a one-payment check that runs the engine (`/rules`), the bank scorecard (`/banks`), follow-up on filed claims (`/followup`) and the claims desk (`/desk/`). In the app you pick or upload a register and run the audit; each claim and the ledger entry stops as a card showing the bank, the amount and the transactions, and waits for Allow or Deny with a reason. With `npm start` running, the app drives the saved TrueForge agent, and the cards are TrueForge's own approval pauses. Without it, the app offers tools-only mode: the same tool code in the instructions' order with no model in the loop, labelled as such on screen. The report shown at the end is always the one `submit_report` checked and saved, and in agent mode the app says whether the agent's final message carried it unchanged. Before you run anything, the app shows a findings board for the chosen register: the amount banks owe, what it grows by each day a payment stays unresolved, one bar per bank, and every payment with its timeline. Click a payment for the sum in words and the source row as the model is allowed to see it. Each claim approval has the letter it would send, built by the same code that files it. Under the report, "Try to break it" sends four real cheating calls to `file_claim` (a raised amount, a changed file, the wrong bank, someone else's money) and shows the refusal and that the filing register did not move. "What waiting costs" charts the amount owed on each of the next 60 days, by bank, by running the engine on each date; a slider picks a day and can re-audit as of it. The bank scorecard (`/banks`) reads every register in `inputs/` and `data/samples/` and shows, per bank, how many payments were late, the average delay, the share of compensation paid without a claim, and a bank-by-channel grid of delays. Follow up (`/followup`) checks every filed claim against the register as it stands later: what each bank has paid since the filing, what is still owed, and whether the bank is still inside its 30 days, the Ombudsman route is open, or the claim is paid in full. Every number on these screens comes from the rule engine; no model is involved in them.

28 cases (6 normal, 22 hard). A case is a JSON file in `evals/cases/` naming an input, an optional as-of date, how to answer approvals (for all, per tool, or per bank), and the expected figures, flags, approvals and final-message text. A run also fails if its final message does not carry the checked report. Expected answers were worked by hand from the rubric. The judges' rubric for making new cases is [`docs/RUBRIC.md`](docs/RUBRIC.md).

**A second opinion on the engine.** `test/oracle.test.ts` holds a second implementation of the hand rule, written from `docs/RUBRIC.md` and sharing only the rule card with the engine. 600 random registers (valid rows, every kind of bad cell, duplicate refs, typed and default as-of dates) go through both on every `npm test`, and each row must land in the same place with the same amounts.

**Results.** Offline (`npm test`): 28 of 28 cases correct through the tool code, with a scripted caller in place of the model. The same 28 pass through a running TrueForge (`npm start`, `npm run eval`) with a scripted stand-in in place of the model, which exercises the saved agent, the MCP server, the approval pauses and the scoring, but says nothing about how a real model behaves. Live with a real model (`npm run eval`, 15 Dec 2026): 28 of 28 (6 of 6 normal, 22 of 22 hard) on `anthropic/claude-sonnet-5-5`, registered in TrueForge as an Anthropic provider; about 28,400 tokens and USD 0.07 per run at list price, 18 s per run on average. A second full run on 16 Dec 2026, after the follow-up record was added to filings, also scored 28 of 28. That is two runs on one model, not the hackathon gateway's model; re-run `npm run eval` on the gateway before quoting a score for it.

## Models

Every model call goes through TrueForge to the TrueFoundry gateway; the models are the ones named in `.env` (`TFY_MODELS`, first is primary, second is the fallback). No model has been run on this branch yet, so there is no cost per run to report. The gateway's listed price per model goes in [`agent/prices.json`](agent/prices.json) (USD per million tokens, `{"<model>": {"input_per_mtok": 0, "output_per_mtok": 0}}`), so the eval prints a cost even when local TrueForge reports none.

## Limitations

- Covers the 14 channels in the circular's Annex. NEFT, RTGS and cheques are outside it and are flagged, not handled.
- Counts calendar days; there is no bank-holiday calendar.
- "Who is owed" follows the circular's text. Where it names no recipient (merchant payments), no amount is claimed.
- An incoming payment that was never credited is flagged, not claimed: without a credit date the delay cannot be dated.
- Inputs are CSV only. The grievance desk and the ledger are mocks under `outbox/`; all data is synthetic.
- Not legal or accounting advice.

## Team Incept

Aashwin Dev (lead), Divyam Jindal, Harman Manik, Jeet Marlecha, Malyadri Chowdary Marneni (Masters' Union).

Reused and declared: the TrueForge client pattern (sessions, streamed turns, approval pauses) and the loopback MCP server pattern from our Round 1 project, LedgerForge. Built with AI coding tools (Claude Code). Open-source dependencies are listed in `package.json`.

## Licence

MIT
