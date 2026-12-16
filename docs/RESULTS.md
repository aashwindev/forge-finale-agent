# Results

Measured by `npm run eval` through TrueForge on the cases in `evals/cases/`. Each run's raw file, with tokens, seconds and cost for every case and the TrueForge session id, is committed in `evals/results/`. This page is written by `npm run results` from those files; nothing here is typed by hand.

Cost is TrueForge's per-turn cost when it reports one, otherwise tokens times the list price in `agent/prices.json`. Model calls per run = tool calls + 1 (tool calls run one at a time). The model computes no figure: the rule engine does all the maths in code, so a run costs the same for 8 rows or 2,000.

## By model (latest full run of each)

| model | run (UTC) | correct | cost per run | per 100 runs | avg time | model calls per run | tokens per run | input served from cache | 100 runs as share of USD 50 | file |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:29 | **33/35** (normal 8/9, hard 25/26) | $0.0039 | $0.386 | 10.4 s | 5.1 | 29,351 | 0% | 0.8% | [raw](../evals/results/2026-12-16T01-29-33-636Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-sonnet-5-5 | 2026-12-16 01:32 | **35/35** (normal 9/9, hard 26/26) | $0.079 | $7.869 | 17.2 s | 5.1 | 30,072 | 0% | 15.7% | [raw](../evals/results/2026-12-16T01-32-32-377Z__tfy-gateway_tfy-managed-claude-sonnet-5-5.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:15 | **40/40** (normal 11/11, hard 29/29) | $0.0040 | $0.398 | 22.2 s | 5.3 | 24,448 | 85% | 0.8% | [raw](../evals/results/2026-12-16T05-15-11-143Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |

**Default model: `tfy-gateway/tfy-managed-deepseek-v4-1-flash`**, the cheapest that scored every case. The fallback, used only if it fails twice in a session, is the strongest model measured.

**Credits.** Every run on this page together cost **$3.906** of the team's USD 50 (7.8%).

**Caching.** TrueForge sends the same instructions and tool list on every model call, so the gateway serves most input from its prompt cache from the second call on. The share is the "input served from cache" column; the Claude models reported no cache reads through this gateway.

## Every run

| model | run (UTC) | correct | cost per run | per 100 runs | avg time | model calls per run | tokens per run | input served from cache | 100 runs as share of USD 50 | file |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:19 | **0/1** (normal 0/1, hard 0/0) | $0.0060 | $0.602 | 16.2 s | 7.0 | 46,243 | 0% | 1.2% | [raw](../evals/results/2026-12-16T01-19-55-197Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:22 | **1/1** (normal 1/1, hard 0/0) | $0.0061 | $0.607 | 15.7 s | 7.0 | 46,674 | 0% | 1.2% | [raw](../evals/results/2026-12-16T01-22-18-341Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:23 | **24/35** (normal 7/9, hard 17/26) | $0.0040 | $0.395 | 10.2 s | 5.1 | 30,187 | 0% | 0.8% | [raw](../evals/results/2026-12-16T01-23-57-934Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:25 | **0/1** (normal 0/0, hard 0/1) | $0.0042 | $0.424 | 12.3 s | 5.0 | 30,090 | 0% | 0.8% | [raw](../evals/results/2026-12-16T01-25-17-354Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:25 | **1/1** (normal 0/0, hard 1/1) | $0.0052 | $0.515 | 14.1 s | 6.0 | 37,804 | 0% | 1.0% | [raw](../evals/results/2026-12-16T01-25-31-753Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:25 | **1/1** (normal 0/0, hard 1/1) | $0.0036 | $0.358 | 9.3 s | 5.0 | 27,717 | 0% | 0.7% | [raw](../evals/results/2026-12-16T01-25-41-309Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:26 | **1/1** (normal 0/0, hard 1/1) | $0.0043 | $0.426 | 12.8 s | 5.0 | 30,231 | 0% | 0.9% | [raw](../evals/results/2026-12-16T01-26-00-836Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:27 | **26/35** (normal 7/9, hard 19/26) | $0.0040 | $0.395 | 10.1 s | 5.1 | 30,166 | 0% | 0.8% | [raw](../evals/results/2026-12-16T01-27-39-087Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-haiku-5-5 | 2026-12-16 01:29 | **33/35** (normal 8/9, hard 25/26) | $0.0039 | $0.386 | 10.4 s | 5.1 | 29,351 | 0% | 0.8% | [raw](../evals/results/2026-12-16T01-29-33-636Z__tfy-gateway_tfy-managed-claude-haiku-5-5.json) |
| tfy-gateway/tfy-managed-claude-sonnet-5-5 | 2026-12-16 01:32 | **35/35** (normal 9/9, hard 26/26) | $0.079 | $7.869 | 17.2 s | 5.1 | 30,072 | 0% | 15.7% | [raw](../evals/results/2026-12-16T01-32-32-377Z__tfy-gateway_tfy-managed-claude-sonnet-5-5.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 01:35 | **1/1** (normal 1/1, hard 0/0) | $0.0055 | $0.547 | 14.7 s | 7.0 | 33,345 | 77% | 1.1% | [raw](../evals/results/2026-12-16T01-35-23-076Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 01:36 | **35/35** (normal 9/9, hard 26/26) | $0.0030 | $0.302 | 9.6 s | 5.1 | 21,260 | 86% | 0.6% | [raw](../evals/results/2026-12-16T01-36-56-317Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 01:38 | **35/35** (normal 9/9, hard 26/26) | $0.0030 | $0.303 | 9.8 s | 5.1 | 21,264 | 86% | 0.6% | [raw](../evals/results/2026-12-16T01-38-31-957Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 02:04 | **1/1** (normal 1/1, hard 0/0) | $0.0056 | $0.557 | 16.5 s | 7.0 | 34,872 | 77% | 1.1% | [raw](../evals/results/2026-12-16T02-04-06-817Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 02:05 | **1/1** (normal 1/1, hard 0/0) | $0.0059 | $0.586 | 17.6 s | 7.0 | 36,302 | 83% | 1.2% | [raw](../evals/results/2026-12-16T02-05-33-365Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 02:10 | **40/40** (normal 11/11, hard 29/29) | $0.0039 | $0.394 | 12.6 s | 5.3 | 24,378 | 85% | 0.8% | [raw](../evals/results/2026-12-16T02-10-32-832Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:00 | **32/40** (normal 9/11, hard 23/29) | $0.0031 | $0.314 | 14.3 s | 4.2 | 19,164 | 85% | 0.6% | [raw](../evals/results/2026-12-16T05-00-35-802Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:02 | **0/1** (normal 0/0, hard 0/1) | $0.0000 | $0.0000 | 0.0 s | 0.0 | 0 | 0% | 0.0% | [raw](../evals/results/2026-12-16T05-02-35-142Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:04 | **1/1** (normal 0/0, hard 1/1) | $0.0039 | $0.385 | 29.1 s | 5.0 | 22,643 | 84% | 0.8% | [raw](../evals/results/2026-12-16T05-04-17-489Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:04 | **1/1** (normal 0/0, hard 1/1) | $0.0036 | $0.357 | 14.7 s | 5.0 | 22,198 | 85% | 0.7% | [raw](../evals/results/2026-12-16T05-04-32-481Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:04 | **1/1** (normal 0/0, hard 1/1) | $0.0046 | $0.463 | 16.0 s | 6.0 | 29,293 | 84% | 0.9% | [raw](../evals/results/2026-12-16T05-04-48-760Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:05 | **1/1** (normal 1/1, hard 0/0) | $0.0052 | $0.522 | 16.2 s | 6.0 | 30,028 | 83% | 1.0% | [raw](../evals/results/2026-12-16T05-05-05-309Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:05 | **1/1** (normal 1/1, hard 0/0) | $0.0066 | $0.659 | 21.7 s | 7.0 | 37,781 | 83% | 1.3% | [raw](../evals/results/2026-12-16T05-05-27-264Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:05 | **1/1** (normal 0/0, hard 1/1) | $0.0043 | $0.427 | 16.8 s | 5.0 | 23,267 | 82% | 0.9% | [raw](../evals/results/2026-12-16T05-05-44-334Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:06 | **1/1** (normal 0/0, hard 1/1) | $0.0063 | $0.627 | 55.9 s | 6.0 | 31,506 | 81% | 1.3% | [raw](../evals/results/2026-12-16T05-06-40-508Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:07 | **1/1** (normal 0/0, hard 1/1) | $0.0054 | $0.535 | 56.7 s | 6.0 | 30,238 | 83% | 1.1% | [raw](../evals/results/2026-12-16T05-07-37-683Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |
| tfy-gateway/tfy-managed-deepseek-v4-1-flash | 2026-12-16 05:15 | **40/40** (normal 11/11, hard 29/29) | $0.0040 | $0.398 | 22.2 s | 5.3 | 24,448 | 85% | 0.8% | [raw](../evals/results/2026-12-16T05-15-11-143Z__tfy-gateway_tfy-managed-deepseek-v4-1-flash.json) |

## Without a model

| | Correct | Cost |
| --- | --- | --- |
| Rule engine and tools (`npm test`) | 35 of 35 cases, 121 tests | USD 0 |
| Independent second implementation (`test/oracle.test.ts`) | 600 of 600 random registers agree row by row | USD 0 |
