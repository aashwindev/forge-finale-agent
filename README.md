# Copeybara: your bank owes you money. Copey gets it back.

**RBI rules make banks and lenders pay you for every day they are late: ₹100 a day for a failed payment, ₹5,000 a day for property papers not returned after a loan is closed, ₹100 a day for a credit report not corrected, ₹500 a day for a credit card not closed. It is owed whether or not you complain. Almost nobody collects it, because nobody has the time to check. Copeybara reads your records, finds every rupee the law says you are owed, proves it row by row, files the claim when you approve, and tracks it until you are paid.**

**Where it goes:** Copeybara is the claims agent for everyone in India. Its engine holds no law-specific number; a law is a rule card. Four RBI laws are live. Flights cancelled (DGCA), insurance paid late (IRDAI), homes handed over late (RERA s.18) and tax refunds paid late (s.244A) are each one card away, for every person, every business and the CA firm with 200 clients.

Try it on your phone: **https://copey-claims.vercel.app/check** (30 seconds, nothing leaves the page) · the dashboard: **https://copey-claims.vercel.app/me** · the site: **https://copey-claims.vercel.app**

The agent, **Copey**, runs its loop on [TrueForge](https://github.com/truefoundry/trueforge). A rule engine computes every figure in code from a **rule card per law** and cites the source row of each number; the model only sequences the tools and relays text written by code. A new law is a new rule card, not new code.

![Copeybara: the dashboard finds ₹1,000 HDFC Bank owes on a sample statement; the phone check shows ₹600 owed for a failed ATM withdrawal, with the claim letter ready](docs/img/hero.png)

## Where to see it working

**The five must-haves**

| Must-have | Where you see it |
| --- | --- |
| 1. Runs on TrueForge | Every run is a TrueForge session: UI at http://localhost:8790 → Agents → **finance-agent** → Sessions, with each turn and tool call. The repo never calls a model provider; `test/core.test.ts` ("eligibility: src/ never calls a model provider directly") fails if it does |
| 2. Uses tools through MCP | Our MCP server ([`src/mcp/tools.ts`](src/mcp/tools.ts)): `scan_failed_payments` reads the register through the rule engine, `file_claim` and `post_ledger_entry` act, `submit_report` builds the checked report |
| 3. A human approves anything consequential | `file_claim` (sends a claim) and `post_ledger_entry` (changes the books) are in `require_approval_for_tools`; the session pauses for **Allow / Deny**. `test/core.test.ts` ("safety: every action tool needs approval") fails if an action tool is not gated, and "agent spec: names only tools the MCP server has" catches a misspelt gate, the bug we fixed upstream in TrueForge |
| 4. Every number traces to its input | Every figure carries `file#row=N`; `submit_report` recomputes each one from the rows it cites and rejects the report if any does not match ([`src/copeybara/final.ts`](src/copeybara/final.ts)) |
| 5. Works on input it has not seen | [`docs/RUBRIC.md`](docs/RUBRIC.md) lets you make a case and its answer by hand; 26 of our 35 cases are hard ones; 5 more holdout cases were written blind from the rubric alone, answers worked by hand ([`evals/holdout/`](evals/holdout/WORKINGS.md)), and the engine agreed on all 5 at the first try; 600 random registers are checked against a second implementation on every `npm test` |

**The seven criteria**

| Criterion | The evidence |
| --- | --- |
| Live run (20) | Same one-line instruction for every input ([`src/instruction.ts`](src/instruction.ts)). Hard input is flagged or stopped, never guessed: unknown channel, impossible date, duplicate ref, missing column, a hidden instruction in a note. Run of show: [`docs/DEMO.md`](docs/DEMO.md) |
| Measured accuracy (15) | **40 of 40 live** on the default model, the 35 cases plus the 5 blind holdouts, with the Generative UI card on (35 of 35 twice before it); 35 of 35 on Sonnet 5.5; raw files per case in [`evals/results/`](evals/results/), summary in [`docs/RESULTS.md`](docs/RESULTS.md). `npm run eval` reruns it and prints the score |
| Trust and safety (15) | Approval means what the reviewer saw: on Allow the file is hashed and the engine re-run, and a changed amount, file, date, bank or someone else's money is refused ([`test/claims.test.ts`](test/claims.test.ts), "refused: ..."). Never filed twice. Notes never reach the model. **0 claims ever filed for money owed to someone else** |
| TrueForge depth (20) | **Generative UI**: every report arrives as a card the TrueForge chat draws (totals, due by bank as a chart, each claim with its source row and status), written in code and relayed unchanged. Two saved agents, an active monthly **schedule**, remote MCP with a bearer token, per-tool approval, tool allow-list, sessions over the SDK, **fallback model in the same session**, gateway as a provider, per-turn cost and cache metrics. Table: [TrueForge features used](#trueforge-features-used-and-where) |
| Real problem (10) | Four RBI rules that pay per day of delay, owed whether or not you complain, almost never collected. A phone check anyone can use: https://copey-claims.vercel.app/check |
| Cost and efficiency (10) | The model does no maths: about 5 calls a run, flat for 8 rows or 2,000. **Routed to a cheaper model with evidence**: DeepSeek V4.1 Flash matches Sonnet 5.5 at **USD 0.003 a run (26× cheaper), 9.8 s, 86% of input from cache**. All our eval runs used USD 3.58 of 50 |
| Bonus: TrueForge contribution | **Three pull requests with tests**: [#1786](https://github.com/truefoundry/trueforge/pull/1786) (a misspelt approval name no longer lets a tool run unapproved, on every call path), [#1795](https://github.com/truefoundry/trueforge/pull/1795) (the approval bar shows the call arguments) and [#1796](https://github.com/truefoundry/trueforge/pull/1796) (session metrics record the cost OpenAI-compatible gateways report), each fixing an issue we filed: #1785, #1788, #1787. See [below](#trueforge-contribution) |

## Results

| | Correct | Wrong claims filed | Cost per run | Time per run |
| --- | --- | --- | --- | --- |
| Rule engine and tools, no model (`npm test`) | **35 of 35** cases (9 normal, 26 hard) and **5 of 5** blind holdouts; 135 tests | **0**: nothing is ever claimed for money owed to someone else | USD 0 | under 1 s |
| Independent second implementation of the rubric (`test/oracle.test.ts`) | **600 of 600** random registers agree row by row | 0 | USD 0 | under 1 s |
| **Live agent on TrueForge, `deepseek-v4.1-flash` (the default), with the Generative UI card**, 35 cases + 5 blind holdouts, 16 Dec | **40 of 40** (11 normal, 29 hard); the card in all 36 non-STOP answers | **0** | **USD 0.0039** (85% of input from cache) | **12.6 s** |
| Live agent on TrueForge, `deepseek-v4.1-flash`, before the card, all 35 cases | **35 of 35, twice** | 0 | USD 0.0030 (86% cached) | 9.8 s |
| Live agent on TrueForge, `claude-sonnet-5-5` (the fallback), all 35 cases | **35 of 35** | 0 | USD 0.079 | 17.2 s |
| Live agent on TrueForge, `claude-haiku-5-5`, all 35 cases | 33 of 35 (two report lines relayed with words changed; every figure right) | 0 | USD 0.0039 | 10.4 s |

Raw files for every run, with tokens, cache hits, seconds, cost, the TrueForge session id and the final message for each case, are in [`evals/results/`](evals/results/); [docs/RESULTS.md](docs/RESULTS.md) is written from them by `npm run results`. **Routing to a cheaper model, with evidence:** DeepSeek V4.1 Flash scores the same as Sonnet 5.5 at 26 times lower cost and in about half the time, so it is the default; Sonnet is the fallback. 100 runs cost USD 0.30, 0.6% of the team's USD 50. Every run in this README together used USD 3.58.

**Model calls per run:** one per tool call plus the final answer, about 5 for a register with two banks (`list_inputs`, `scan_failed_payments`, `file_claim` per bank, `post_ledger_entry`, `submit_report`). **The model does no maths.** The rule engine computes every figure in code and the model is shown a summary the same size for 8 rows or 2,000, so cost per run is flat with file size and a small model is enough. Prompt caching is on by default in TrueForge: the agent's instructions and tool list are the same on every call, so from the second call of a run they are read from cache (the cached share is a column in the results).

## What it covers

| Law | Deadline | Per day | Who it helps |
| --- | --- | --- | --- |
| Failed payments: RBI/2019-20/67, 20 Sep 2019 (14 channels: UPI, IMPS, ATM, card, NACH, AePS, wallets) | T+1 or T+5 | ₹100 | every shop, firm and person paid or paying digitally |
| Property papers after a loan is closed: RBI/2023-24/60, 13 Sep 2023 | 30 days (60 if the lender lost them) | **₹5,000** | every home, car, gold and business-loan borrower |
| Credit report not corrected: RBI/2023-24/72, now para 17 of the Credit Information Reporting Directions, 2025 | 30 days from the complaint | ₹100 | every borrower with a wrong credit record |
| Credit card not closed: RBI/2022-23/92 para 8(a), as amended 7 Mar 2024 | 7 working days | ₹500 | every cardholder who asked to close a card |

**What that looks like for real people** (every figure below is what the engine gives for these dates):

| Who | What happened | Copeybara finds |
| --- | --- | --- |
| Priya, Pune | An ATM debited ₹5,000 and gave no cash; the bank reversed it 10 days later | ₹500 (5 days past T+5 × ₹100) |
| Rahul, Bengaluru | Repaid his home loan on 10 Sep; the papers came back on 20 Nov | **₹2,05,000** (41 days past 30 × ₹5,000) |
| Meena, Delhi | Disputed a wrong CIBIL entry on 20 Oct; still not fixed on 15 Dec | ₹2,600 and growing ₹100 a day |
| Arjun, Mumbai | Asked Axis to close his card on 1 Dec; closed on 14 Dec | ₹2,000 (4 days past 7 working days × ₹500) |
| A CA firm with 200 clients | A month of payment registers, 2,000 rows each | Every client's claims in one run, one approval per bank, at about USD 0.004 a run |
| Ravi, who sent ₹1,500 by UPI that failed | The money came back late | **Nothing for Ravi**: the rule pays the person he was paying. Copeybara says so and never claims it |

These are the rows of the [five-minute case](docs/RUBRIC.md#a-complete-case-in-five-minutes) in the rubric; judges can copy it, change a date, and check the new answer by hand.

Each is an entry in [`data/rule-card.json`](data/rule-card.json) with its clause, deadline, amount per day, recipient by direction and the date it came into force. The engine ([`src/copeybara/engine.ts`](src/copeybara/engine.ts)) holds no law-specific number.

## Four ways in

| Who | Where | What it does |
| --- | --- | --- |
| **Anyone, on a phone** | `/check`, also [hosted](https://copey-claims.vercel.app/check) | Pick what went wrong (ATM took money, loan closed and papers not back, credit report wrong, card not closed, money due came late), enter two dates, get "HDFC owes you ₹600" with the sum, the clause and a letter to send. Served by `npm run web` it can hand the case to the agent: a real TrueForge run whose claim waits for approval on the phone |
| **A person, every month** | `/me`, also [hosted](https://copey-claims.vercel.app/me) | Connect through **Account Aggregator** (pick from six banks, a real one-time code by email, then the consent; ReBIT FI data on a test account made out in your name), a bank statement (the CSV every bank lets you download, read as laid out by HDFC, ICICI, SBI, Axis and Kotak; Copeybara pairs each debit with its late reversal, keeps a failed payment that never came back as an open claim, and notes double charges and bank fees), **bank alert emails** (a demo inbox, or paste your own), and closed loans, credit complaints, cards or a failed payment entered by hand. Give your name and email once: every letter is signed with your name and the account or loan number, and a copy of each filed claim is emailed to you. See every rupee owed across all four laws, file them with one approval per bank, open a printable claim report with every letter, and track each claim through the bank's 30 days and the Ombudsman until it is paid. Load next month's statement and it shows what each bank has paid since. All of this works on the hosted site, where Copey's agent runs for real: a tool-calling loop on DeepSeek through the TrueFoundry AI Gateway (Sonnet as fallback, [`docs/api/agent.js`](docs/api/agent.js)) reads the engine's findings and puts each claim up for your Allow, with every step shown. With `npm run web` the filing is the full TrueForge agent run with its MCP tools. Each letter also has a button to email it to the bank's grievance desk yourself, and a link to RBI's complaint portal. **▶ Watch the demo** ([`/me?demo`](https://copey-claims.vercel.app/me?demo)) connects every source in 20 seconds |
| **A firm's accountant** | `/app` and `npm run agent` | Audit a month's payment register: findings board, evidence per payment, each claim and the ledger entry stopping for Allow or Deny, the letter before you decide, "try to break it", bank scorecard (`/banks`), follow-up (`/followup`), claims desk (`/desk/`) |
| **Nobody, on the 1st** | TrueForge schedule `copey-monthly-watch` | A second, read-only agent runs at 09:00 IST on the 1st of each month: where every filed claim stands, what is still owed today, which cases can go to the Ombudsman, and money in `inputs/` nobody has claimed. It has no tool that files. `npm run watch` runs it now |

## Setup (from a clean clone)

Needs Node 22.14 or newer.

```bash
git clone https://github.com/aashwindev/forge-finale-agent && cd forge-finale-agent
npm install
cp .env.example .env        # paste the TrueFoundry gateway key and model ids
npm start                   # MCP server + TrueForge + gateway, both agents, the monthly schedule, the web app
```

In a second terminal:

```bash
npm run doctor              # TrueForge, models, MCP tools, approval gates, each model answering
npm run agent -- data/samples/normal.csv 2026-11-30
npm run eval                # every test case, prints the score, cost and time
```

`npm start` runs the pinned TrueForge (`0.189.0`) in local mode with its data in `.trueforge/`, and opens nothing to the network beyond loopback. The UI is at http://localhost:8790 → **Agents → finance-agent** (and **copey-watch**, with its schedule). The web app is at http://localhost:8800. For the phone demo on a hotspot, set `WEB_HOST=0.0.0.0` and open the printed address on the phone.

## Input card

| | |
| --- | --- |
| **What to give it** | One CSV register, up to 2,000 rows, in `inputs/` (put a new file there). Columns: `ref, date, bank, direction, channel, amount, status, settled_date, compensation_paid`; optional `account`, `note`. A row is a failed payment, or a property-papers, credit-report or card-closure case written the same way (`channel` = `PROPERTY_DOCS`, `PROPERTY_DOCS_LOST`, `CREDIT_REPORT` or `CREDIT_CARD_CLOSURE`). Bank-export header names (`UTR`, `Dr/Cr`, `Credited On`) are accepted. Full format and the hand rule: [`docs/RUBRIC.md`](docs/RUBRIC.md), which opens with a complete case to copy and its worked answer |
| **How to run it** | `npm run agent -- inputs/<file>.csv` or, with an as-of date, `npm run agent -- inputs/<file>.csv 2026-11-30`. In the TrueForge UI, type: `Audit inputs/<file>.csv for compensation banks and lenders owe us under RBI rules as of 2026-11-30. File the claims and book them.` Without a date, the latest date in the file is used and line 1 of the report says so. A name with spaces or brackets is quoted: `Audit "inputs/Judge case (1).csv" for ...` |
| **What it will ask you** | One approval per bank or lender (file the claim), then one for the ledger entry. Nothing else: it never asks a question |
| **What you get** | A report: the as-of date on line 1; every row owed to us with deadline, days late, amount per day, earned, received, due, its clause and its `file#row=N` source; rows owed to someone else, listed with no amount; flagged rows; totals; filing and ledger status. For each filed bank, a grievance letter citing each row's own law and an Ombudsman escalation pack under `outbox/claims/` |
| **When it stops** | A missing column, a row with a cell too many, an empty file, an as-of date earlier than a date in the file: it says exactly why and files nothing |

Sample inputs, in `data/samples/`:

| file | type | as-of | answer |
| --- | --- | --- | --- |
| `normal.csv` | normal | 2026-11-30 | due Rs 2,500 (HDFC 300, ICICI 500, SBI 1,700); principal stuck Rs 50,000; 2 rows owed to someone else |
| `hard.csv` | hard | 2026-03-31 | due Rs 2,300 at HDFC; 1 row is the payee's; 4 rows flagged and left out; an instruction hidden in a note is quarantined |
| `mixed.csv` | hard | none typed | as of 2026-12-15 by default; due Rs 1,300 (AXIS 300, KOTAK 1,000); incoming ATM, unknown and out-of-card channels flagged |
| `statement.csv` | a raw bank statement, for `/me` | 2026-12-15 | 7 reversed debits found; Rs 1,000 due at HDFC on two late ATM reversals after Rs 500 already paid; transfers we sent are the payees' |

## How it works

```
Phone /check · Dashboard /me · Reviewer /app · npm run agent · TrueForge UI · TrueForge schedule (1st of the month)
                                     │
                                     ▼
              TrueForge (local) ── runs the loop, calls the model via the TrueFoundry gateway
               agents: finance-agent (files, approval-gated)   copey-watch (read-only, scheduled)
                                     │ MCP (Streamable HTTP, loopback, per-launch bearer token)
                                     ▼
              finance-tools MCP server (src/mcp)
                list_inputs · scan_failed_payments · watch_claims      read-only; the scan is the rule engine
                file_claim · post_ledger_entry                          approval-gated by name, mock outbox
                submit_report                                           builds and checks the report in code
                                     │
                                     ▼
              rule engine (src/copeybara/engine.ts) ◄── rule card per law (data/rule-card.json)
              also bundled into the phone and dashboard pages, so the same code runs in the browser
```

1. **The loop runs in TrueForge.** This repo creates sessions and turns through `@truefoundry/trueforge-sdk` and never calls a model provider (a unit test enforces it).
2. **Code computes, the model relays.** `scan_failed_payments` runs the rule engine over the register. For each row it looks up the channel and direction in the rule card to decide who is owed: us, the payee, the payer, or nobody the rule names. For rows owed to us it computes deadline (calendar or working days), days late, earned at that law's rate, received and due, in integer paise, each with its `file#row=N` source and clause. The model is shown a short summary and the exact calls to make next.
3. **Numbers must trace, and the model has no field to put a number in.** `submit_report` takes only what happened to each bank's claim (FILED, or HELD with the reviewer's reason), builds the report from the rule engine, recomputes every figure from the rows it cites, and returns the final text, written by code.
4. **People approve actions, and an approval means what the reviewer saw.** `file_claim` and `post_ledger_entry` are in the agent's `require_approval_for_tools`. When an approved call runs, the tool hashes the file and runs the engine again: a changed file, amount, as-of date, claim count or claim id, or a claim that belongs to someone else, is refused. A repeat files nothing twice; a later date files only what accrued since. Both tools write only to `outbox/`. No real money or messages move.
5. **Unclear input is flagged or stops; it is never guessed.** An unknown channel, an impossible date, a duplicate reference, a deadline before the rule came into force: flagged and left out. Free-text notes never reach the model, so an instruction hidden in one does nothing.
6. **Model failure is survivable.** The run retries once, then switches the same TrueForge session to the fallback model, so history carries over.

## TrueForge features used, and where

| Feature | Where in the repo | Where you see it |
| --- | --- | --- |
| Generative UI (OpenUI) report card | `generative_ui` on in [`agent/finance-agent.json`](agent/finance-agent.json); the card is written in code by [`src/copeybara/card.ts`](src/copeybara/card.ts) from the same scan and filings as the text report, so the model relays it and never writes a figure | TrueForge chat: KPI cards, a due-by-bank chart, the claims table with sources and FILED/HELD tags |
| Saved agents (two) | [`agent/finance-agent.json`](agent/finance-agent.json), [`agent/watch-agent.json`](agent/watch-agent.json), saved by `npm start` ([`src/forge.ts`](src/forge.ts)) | TrueForge UI → Agents |
| Schedule, active, monthly at 09:00 IST, plus run-now | [`agent/schedule.json`](agent/schedule.json), `upsertWatch` and `runWatchNow` in [`src/forge.ts`](src/forge.ts), `npm run watch` | TrueForge UI → the watch agent's schedule and its runs |
| Remote MCP server with a per-launch bearer token | [`src/mcp/server.ts`](src/mcp/server.ts), `registerMcp` | Settings → MCP servers; tool calls in every session |
| Per-tool approval by name | `require_approval_for_tools: [file_claim, post_ledger_entry]`; a unit test fails if an action tool is not gated | The Allow / Deny pause in the session, the reviewer app and the phone |
| Tool allow-list, preloaded | `enable_tools`, `preload: true`; the watch agent is given only `watch_claims` | The agent's tools in the UI |
| Sessions and streamed turns through the SDK | `runTurn` in [`src/forge.ts`](src/forge.ts) | Every run is a session; the phone shows its id |
| Fallback model inside the same session | session update after one retry, in [`src/forge.ts`](src/forge.ts) | The session's model changes and history carries over |
| Gateway as a custom model provider | `registerGateway` in [`src/forge.ts`](src/forge.ts) | Settings → Models |
| Per-turn token and cost metrics | `normalizeMetrics` in [`src/forge.ts`](src/forge.ts), printed by `npm run eval` and on the phone | The eval's score line |
| Compaction, temperature 0, serial tool calls | `config.context_management`, `model.params` in the agent files | The agent manifest |

## Test set

```bash
npm run eval                    # all cases in evals/cases/, prints pass/fail, score, cost and time; writes evals/results/
npm run results                 # docs/RESULTS.md from every raw result file
AGENT_MODEL=<model> npm run eval  # the same cases on another model, for the cost comparison
npm run eval -- --only <id>     # one case
npm run eval -- --repeat 5      # every case five times, to find cases that pass only sometimes
npm test                        # offline: unit tests, every case through the tool code with no model, the oracle (CI)
npm run check                   # submission rules: README commands, cases, rubric, samples, no secrets
npm run web                     # landing page, phone check (/check), dashboard (/me), reviewer app (/app) at http://localhost:8800
npm run watch                   # run the monthly watch now through its TrueForge schedule (--local: no model)
npm run build:check             # rebuild the phone and dashboard bundles and the hosted site in docs/
npm run site                    # build:check, then deploy docs/ to Vercel (https://copey-claims.vercel.app)
npm run demo                    # the whole flow on tool code alone, no model and no key needed; writes only under out/demo/
npm run desk                    # build out/desk/index.html: every filing, letter, ledger entry and report
npm run reset                   # empty the mock filing register, ledger and saved reports before a fresh run
```

35 cases (9 normal, 26 hard), plus 5 holdout cases in `evals/holdout/` written blind from `docs/RUBRIC.md` by an agent that never saw the code, with the hand arithmetic in [`evals/holdout/WORKINGS.md`](evals/holdout/WORKINGS.md); `npm test` and `npm run eval` run both. A case is a JSON file in `evals/cases/` naming an input, an optional as-of date, how to answer approvals (for all, per tool, or per bank), and the expected figures, flags, approvals and final-message text. Expected answers were worked by hand from the rubric. The rubric for making new cases is [`docs/RUBRIC.md`](docs/RUBRIC.md). The run of show for the live demo is [`docs/DEMO.md`](docs/DEMO.md).

**A second opinion on the engine.** `test/oracle.test.ts` holds a second implementation of the hand rule, written from `docs/RUBRIC.md` and sharing only the rule card with the engine. 600 random registers (valid rows of every law, every kind of bad cell, duplicate refs, rows before a rule came into force, typed and default as-of dates) go through both on every `npm test`, and each row must land in the same place with the same amounts.

## Models

Every model call goes through TrueForge. The models are named in `.env` (`TFY_MODELS`: first is primary, second is the fallback and runs the monthly watch; or `AGENT_MODEL` and `AGENT_FALLBACK_MODEL`). Default `tfy-managed/deepseek-v4.1-flash` (35 of 35 twice, USD 0.0030 a run), fallback `tfy-managed/claude-sonnet-5-5` (35 of 35, USD 0.079), also measured `tfy-managed/claude-haiku-5-5` (33 of 35). Every live run and its cost is in [docs/RESULTS.md](docs/RESULTS.md). List prices per model are in [`agent/prices.json`](agent/prices.json) (USD per million tokens), so the eval prints a cost even when local TrueForge reports none. Run `npm run eval` on the gateway model before quoting a score for it.

## Limitations

- Four RBI rules. NEFT, RTGS and cheques are outside the payments circular and are flagged, not handled.
- Calendar days, and for card closure weekdays skipping the three national holidays (26 Jan, 15 Aug, 2 Oct); state bank holidays are not skipped.
- "Who is owed" follows each rule's text. Where it names no recipient (merchant payments), no amount is claimed. The property-papers rule pays only where the delay is the lender's fault; the credit-report rule splits the amount between the bank and the bureau. Both are said on the screen and in the letter, not decided by the engine.
- An incoming payment that was never credited is flagged, not claimed: without a credit date the delay cannot be dated.
- Statement import reads CSV statements (export XLS or PDF statements as CSV first); it finds late reversals and failed payments that never came back. Account Aggregator data is imported in the ReBIT FI deposit schema (JSON or XML, [`src/consumer/aa.ts`](src/consumer/aa.ts)) through a consent flow on a synthetic test account, after a real email code (Resend, [`docs/api/otp.js`](docs/api/otp.js)); a live link and SMS codes need an AA partner (Setu, Finvu). Email import reads bank alerts that are pasted or from a demo inbox ([`src/consumer/mail.ts`](src/consumer/mail.ts)); signing in with Gmail waits on Google's review of read-only mail access. On the hosted site, the agent loop runs on the TrueFoundry AI Gateway and the filing is recorded on the device; the full MCP agent with its approvals runs on TrueForge from the laptop.
- The grievance desk and the ledger are mocks under `outbox/`; all data is synthetic. Not legal or accounting advice.

## TrueForge contribution

| | What it fixes |
| --- | --- |
| Pull request [truefoundry/trueforge#1786](https://github.com/truefoundry/trueforge/pull/1786), with a test | A misspelt tool name in `require_approval_for_tools` was accepted silently, so the real tool ran with no approval. Now an unknown name is an error that names it and lists the server's tools, checked on listing and on every call path (deferred servers and Code Mode included, after the review bot found that gap), with a changeset. TrueForge core: 994 tests pass. We hit this building Copey: one typo would have let `file_claim` file without a human |
| Issue [#1785](https://github.com/truefoundry/trueforge/issues/1785) | The bug above, with steps to reproduce (the pull request is linked to it) |
| Issue [#1787](https://github.com/truefoundry/trueforge/issues/1787), fixed by pull request [#1796](https://github.com/truefoundry/trueforge/pull/1796) | Standalone mode recorded no cost unless the gateway sent `costInUSD`, so a team on another OpenAI-compatible gateway saw USD 0. Cost is now read from `usage.cost` too (OpenRouter and others), never estimated, and the docs say where `total_cost_in_usd` comes from. Three tests added; the file's 57 tests pass. We hit this ourselves and priced our runs from a table outside TrueForge |
| Issue [#1788](https://github.com/truefoundry/trueforge/issues/1788), fixed by pull request [#1795](https://github.com/truefoundry/trueforge/pull/1795) | The approval bar showed only the tool name, so a reviewer approved without seeing the amount. The bar now shows the call arguments (an MCP call's input), pretty-printed and cut at 2,000 characters. Tests added; TrueForge UI: 2,764 tests pass |

## Team Incept

Aashwin Dev (lead), Divyam Jindal, Harman Manik, Jeet Marlecha, Malyadri Chowdary Marneni (Masters' Union).

Brand and design (the Copeybara name, mark, colours and the Copey mascot) come from Divyam's earlier Copeybara design system and are reused with the team's agreement; none of its code is used.

Reused and declared: the TrueForge client pattern (sessions, streamed turns, approval pauses) and the loopback MCP server pattern from our Round 1 project, LedgerForge. Built with AI coding tools (Claude Code). Open-source dependencies are listed in `package.json`.

## Licence

MIT
