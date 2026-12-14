# Forge Finale: a finance agent on TrueForge

> **Task: TBD.** The team has not chosen the finance task yet. Everything below the task line works today on placeholder data. Once the task is picked, fill in the marked sections and `docs/PLAYBOOK.md` §1.

A finance agent whose loop runs on [TrueForge](https://github.com/truefoundry/trueforge). It reads the user's input files through MCP tools, computes every figure in code, cites the source row of each number, and waits for a person to approve anything that sends a message or changes a record.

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
npm run agent -- data/samples/example_transactions.csv
npm run eval                # every test case, prints the score
```

`npm start` runs the pinned TrueForge (`0.189.0`) in local mode with its data in `.trueforge/`, and opens nothing to the network beyond loopback. The UI is at http://localhost:8790 → **Agents → finance-agent**.

## Input card

**TBD with the task.** One paragraph: the kind of file the agent takes, its columns, and its size limit. Today the agent reads CSV files with a header row, up to 2,000 rows, from `inputs/` (put a new file there) or `data/samples/`.

Sample inputs: `data/samples/` (three samples go here once the task is set).

## How it works

```
User ── TrueForge UI or `npm run agent` ──► TrueForge (local) ── runs the agent loop, calls the model via the TrueFoundry gateway
                                                │
                                                ▼ MCP (Streamable HTTP, loopback, per-launch bearer token)
                                         finance-tools MCP server (src/mcp)
                                           list_inputs · read_table · sum_column      read-only
                                           submit_report                              checked in code
                                           send_message · post_ledger_entry           approval-gated, mock outbox
```

1. **The loop runs in TrueForge.** This repo creates sessions and turns through `@truefoundry/trueforge-sdk` and never calls a model provider (a unit test enforces it). Every model call goes through TrueForge to the TrueFoundry gateway.
2. **Tools do the reading and arithmetic.** `read_table` returns each row with a reference, `file#row=N`. `sum_column` adds amounts in integer paise, so no float drift.
3. **Numbers must trace.** `submit_report` re-checks every figure against the input before accepting it: a `value` must equal its cited cell, a `sum` must equal the sum of its cited rows, a `count` must equal the number of cited rows. A figure that fails comes back to the agent with the reason.
4. **People approve actions.** `send_message` and `post_ledger_entry` are in the agent's `require_approval_for_tools`, so TrueForge pauses the turn until someone clicks Allow or Deny. They write only to `outbox/*.jsonl`. No real money or messages move.
5. **Unclear input means stop and ask.** The agent flags missing fields, duplicates and suspicious rows, and uses TrueForge's `ask_user_question` instead of guessing.
6. **Model failure is survivable.** The run retries once, then switches the same TrueForge session to the fallback model, so history carries over.

Agent definition: [`agent/finance-agent.json`](agent/finance-agent.json), with its instructions in [`agent/instructions.md`](agent/instructions.md). Details: [`docs/PLAYBOOK.md`](docs/PLAYBOOK.md).

## Test set

```bash
npm run eval                    # all cases in evals/cases/, prints pass/fail, score, cost and time
npm run eval -- --only <id>     # one case
npm run eval -- --repeat 5      # every case five times, to find cases that pass only sometimes
npm test                        # offline unit tests (CI)
npm run check                   # submission rules: README commands, cases, rubric, samples, no secrets
```

A case is a JSON file in `evals/cases/` naming an input, how to answer approvals and questions, and the expected answer. The judges' rubric for making new cases is [`docs/RUBRIC.md`](docs/RUBRIC.md).

**Results: TBD** (paste the final `npm run eval` line here).

## Models

TBD: list every model used, as in `.env`, with its cost per run from `npm run eval`. The gateway's listed price per model goes in [`agent/prices.json`](agent/prices.json) (USD per million tokens, `{"<model>": {"input_per_mtok": 0, "output_per_mtok": 0}}`), so the eval prints a cost even when local TrueForge reports none.

## Limitations

TBD with the task. Known today: inputs are CSV only; the outbox is a mock.

## Team Incept

Aashwin Dev (lead), Divyam Jindal, Harman Manik, Jeet Marlecha, Malyadri Chowdary Marneni (Masters' Union).

Reused and declared: the TrueForge client pattern (sessions, streamed turns, approval pauses) and the loopback MCP server pattern from our Round 1 project, LedgerForge. Built with AI coding tools (Claude Code). Open-source dependencies are listed in `package.json`.

## Licence

MIT
