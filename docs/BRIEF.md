# One-page brief (template)

Export to a one-page PDF at `docs/brief.pdf` before freeze (`npm run check` counts the pages). Required sections, in this order:

## The user and the task
TBD: who does this work today, what it costs them, what the agent takes off their plate.

## How the agent works on TrueForge
TBD: diagram from the README; the MCP tools; which steps need approval; how provenance is checked; harness features used (approval, ask_user_question, subagents, compaction, fallback via session PATCH, gateway provider).

## Test results
TBD: `npm run eval` score (normal vs hard), cost and time per case, the model.

## Models used
TBD: every model, where it ran (TrueFoundry gateway via TrueForge), cost.

## Known limitations
TBD.

Declared: Round 1 code reused (TrueForge client and MCP server patterns from LedgerForge), open-source dependencies in `package.json`, AI coding tools used.
