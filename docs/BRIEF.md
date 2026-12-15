# One-page brief

The submitted brief is [`brief.pdf`](brief.pdf), rendered from [`brief.html`](brief.html) (print to PDF, A4, no headers or footers). This file is the same content as text.

## The user and the task
The accountant or finance lead of a small firm, at month end. RBI circular RBI/2019-20/67 gives banks T+1 or T+5 days to resolve a failed transaction and sets compensation of Rs 100 per day after that, payable without a complaint. Nobody has time to check every failed IMPS, UPI, NACH or ATM entry against a deadline, so the money is never asked for. Harjana takes the month's payment register and finds every rupee owed to the firm, claims it from each bank, and books the receivable. The hard part is who is owed: for a failed transfer the circular pays the beneficiary, so when the firm sent the money the compensation is the payee's, and for merchant payments the circular names no recipient. Harjana claims only rows owed to the firm and lists the rest with no amount.

## How the agent works on TrueForge
TrueForge runs the loop. One MCP server; the agent is given five of its tools. `scan_failed_payments` runs a rule engine that decides every row from a rule card and computes every figure with its `file#row=N` source. `file_claim` (one per bank) and `post_ledger_entry` are approval-gated by name: TrueForge pauses for a person each time. An approved call re-hashes the file and re-runs the engine, and refuses a changed file, amount or claim id. A denied bank is reported HELD with the reviewer's reason and is never booked. `submit_report` takes only each bank's status, checks it against the filing register, builds the report from the engine with every figure recomputed from its rows, and returns the final text, written by code. The agent never asks a question: an undecidable row is flagged and left out, an unreadable file stops the run with the cause. Harness features used: saved agent, MCP connector with bearer token, tool approval, tool allow-list by name, fixed model at temperature 0 with serial tool calls, sessions through the SDK, fallback model by session update, gateway provider.

## Test results
Offline (`npm test`): 28 of 28 hand-worked cases (6 normal, 22 hard) correct through the tool code; 100 automated tests in all, one of which checks the engine against a second, independent implementation of the rubric on 600 random registers. The same cases pass through a running TrueForge with a scripted stand-in for the model. Live with a real model (`npm run eval`, 15 Dec 2026): 28 of 28 on Claude Sonnet 5.5 through TrueForge, in each of two runs; not yet run on the hackathon gateway's model.

## Models used
Every model call goes through TrueForge to the TrueFoundry gateway. The models are those named in `.env`; none has been run on this branch yet.

## Known limitations
The 14 channels in the circular's Annex only (NEFT, RTGS and cheques are flagged). Calendar days, no holiday calendar. Mock grievance desk and ledger, synthetic data. Not legal or accounting advice.
