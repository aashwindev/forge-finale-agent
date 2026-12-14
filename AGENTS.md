# Working in this repo

A finance agent for the Forge-a-thon finale. TrueForge runs the agent loop; this repo supplies the MCP tools, the agent definition, the eval and the submission docs. The rules and scoring are in [`docs/PLAYBOOK.md`](docs/PLAYBOOK.md): read it before changing what the agent does or what a judge will see.

## Invariants

Breaking one of these makes the team ineligible, so each has a test or a check behind it.

- **Every model call goes through TrueForge.** Code here creates sessions and turns with `@truefoundry/trueforge-sdk`. Model providers are reached only by TrueForge (`eligibility` test).
- **Code computes, the model cites.** Every figure comes from a tool, in integer paise, with its `file#row=N` sources. `submit_report` re-checks each figure against the input and rejects what does not trace.
- **Every tool that sends, posts, files or pays is approval-gated by name** in `agent/finance-agent.json` → `require_approval_for_tools`, and writes only to the mock `outbox/` (`safety` test).
- **Data is synthetic or public.** Made-up names, PANs, GSTINs and account numbers only.
- **Secrets stay in `.env`**, which is gitignored. `.env.example` carries names, never values.
- **All work here is the team's own.** Other finalists' repos are read to know the field; their code, test cases and wording stay out of this repo.

## Where a task lands

One finance task, done end to end. Adding or changing it touches these, in this order, because each later file must agree with the earlier one:

1. `docs/RUBRIC.md`: the input format and the by-hand rule for the right answer. The rule engine implements this document, not the other way round.
2. Rule engine: pure functions in `src/`, no I/O, unit-tested on worked examples from the rubric.
3. `src/mcp/tools.ts`: the tool that exposes the engine. A tool that acts also goes into `require_approval_for_tools` and `preload_tools`.
4. `agent/instructions.md` (task section) and `src/instruction.ts` (the one line a user types, identical for samples, the eval and the judges' files).
5. `data/samples/` (3 inputs), `evals/cases/` (10 or more, normal and hard) with inputs in `evals/inputs/`.
6. `README.md` (input card, results, models, limitations), `docs/BRIEF.md`, `docs/SLIDES.md`.

Unknown or malformed input is a safe stop: the tool returns the reason and the row, and the agent flags it or asks. A guess that produces a number is the failure the judges' hard case is built to find.

## Done

A change is done when `npm run typecheck && npm test` pass, and, for anything the agent or a tool does differently, `npm run eval` has been run against a live `npm start` and its score line is reported as printed. `npm run check` lists what the submission still lacks.

## Commits

Judges read the history. One commit per finished piece of work, with a message that says what changed for the user or the judge. Stage files by path.
