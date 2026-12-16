# One-page brief

The submitted brief is [`brief.pdf`](brief.pdf), rendered from [`brief.html`](brief.html) (print to PDF, A4). This file is the same content as text.

## Copeybara

India's laws make banks and lenders pay you for every day they are late. Copeybara finds every rupee the law says you are owed, proves it row by row, and files the claim the moment you approve.

## Problem

Four RBI rules set a deadline and a fixed amount per day of delay, payable whether or not the customer complains: failed payments (RBI/2019-20/67, ₹100 a day after T+1 or T+5, "suo moto"), property papers after a loan is closed (RBI/2023-24/60, **₹5,000 a day** after 30 days, 60 if lost), credit reports not corrected (RBI/2023-24/72, ₹100 a day after 30 days), and credit cards not closed (RBI/2022-23/92 para 8(a), ₹500 a day after 7 working days). Almost nobody collects, because nobody has time to check. The hard part is who is owed: for a failed transfer you sent, the rule pays the person you were paying.

## Users

**Anyone** on a phone (`/check`, hosted, 30 seconds, nothing leaves the page). **A person each month** (`/me`): connect the CSV statement every bank lets you download, add closed loans and credit complaints, see every claim, file with approval, track each claim to payment. **A firm's accountant** (`/app`): a month's register of up to 2,000 payments. The CA firm with 200 clients is the channel.

## How it works on TrueForge

- **Rule engine**: A rule card per law: deadline, ₹ per day, who is owed, in force from. Every figure in paise with its `file#row=N`
- **Model relays**: Sequences MCP tools; has no field for a number. The report is built and re-checked in code
- **Person approves**: `file_claim`, `post_ledger_entry` gated by name; re-hashed and re-run on approval

Every report arrives as a **Generative UI** card in the TrueForge chat, written in code. Two saved agents: **finance-agent** (files, approval-gated) and **copey-watch** (read-only, one tool) on a TrueForge **schedule**, 09:00 IST on the 1st: where each claim stands, what is still owed, which can go to the Ombudsman. Also: remote MCP with a bearer token, tool allow-list and preload, sessions and streamed turns through the SDK, fallback model inside the same session, the gateway as a custom provider, per-turn token and cost metrics, compaction.

## Results

|  | Correct | Cost / run | Time |
| --- | --- | --- | --- |

| Tool code, no model (npm test) | 35 / 35 cases + 5 / 5 blind holdouts; 134 tests | $0 | <1 s |
| --- | --- | --- | --- |

| Independent second implementation | 600 / 600 random registers agree | $0 | <1 s |
| --- | --- | --- | --- |

| Live, TrueForge, DeepSeek V4.1 Flash (default), Generative UI card | 40 / 40 (incl. 5 blind holdouts) | $0.0039 | 12.6 s |
| Live, TrueForge, Claude Sonnet 5.5 (fallback) | 35 / 35 | $0.079 | 17.2 s |
| Live, TrueForge, Claude Haiku 5.5 | 33 / 35 | $0.0039 | 10.4 s |
| --- | --- | --- | --- |

**0 claims filed for money owed to someone else** in any run. The model does no maths: about 5 model calls a run, each seeing a summary the same size for 8 rows or 2,000, so cost is flat. Every live run per model is in `docs/RESULTS.md`.

## Trust and safety

- An approval means what the reviewer saw: a changed file, amount, bank or claim id, or someone else's money, is refused; nothing is filed twice.

- Unknown channel, impossible date, duplicate ref, a deadline before the rule came into force: flagged and left out, never guessed. Notes never reach the model.

- Mock grievance desk and ledger under `outbox/`; synthetic data; the agent asks no questions.

## Models

Every model call goes through TrueForge (a unit test enforces it): primary and fallback from `.env`; the fallback also runs the monthly watch. Measured: `anthropic/claude-sonnet-5-5`.

## Limits and next

Four RBI rules; only national holidays are skipped in working days; statement import finds late reversals, not failures never reversed. Account Aggregator import works on a sandbox account after a real email code; bank alert emails are read when pasted. Next: a live AA partner, Gmail sign-in, and new rule cards (airline denied boarding, delayed insurance claims, tax-refund interest). Not legal advice.

Team Incept (Masters' Union): Aashwin Dev, Divyam Jindal, Harman Manik, Jeet Marlecha, Malyadri Chowdary Marneni · https://github.com/aashwindev/forge-finale-agent · Try it: https://copey-claims.vercel.app/check · Reused from Round 1 (LedgerForge) and declared: TrueForge client and loopback MCP patterns. Built with Claude Code.
