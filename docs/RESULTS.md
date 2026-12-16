# Results

Measured by `npm run eval` through TrueForge on the cases in `evals/cases/`. Each run's raw file, with tokens, seconds and cost for every case and the TrueForge session id, is committed in `evals/results/`. This page is written by `npm run results` from those files; nothing here is typed by hand.

Cost is TrueForge's per-turn cost when it reports one, otherwise tokens times the list price in `agent/prices.json`. Model calls per run = tool calls + 1 (tool calls run one at a time). The model computes no figure: the rule engine does all the maths in code, so a run costs the same for 8 rows or 2,000.

## By model (latest full run of each)

| model | run (UTC) | correct | cost per run | per 100 runs | avg time | model calls per run | tokens per run | input served from cache | 100 runs as share of USD 50 | file |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (no live run recorded yet) |



## Every run

| model | run (UTC) | correct | cost per run | per 100 runs | avg time | model calls per run | tokens per run | input served from cache | 100 runs as share of USD 50 | file |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| (none yet) |

## Without a model

| | Correct | Cost |
| --- | --- | --- |
| Rule engine and tools (`npm test`) | 35 of 35 cases, 121 tests | USD 0 |
| Independent second implementation (`test/oracle.test.ts`) | 600 of 600 random registers agree row by row | USD 0 |
