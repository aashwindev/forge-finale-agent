# One-page brief

The submitted brief is [`brief.pdf`](brief.pdf), rendered from [`brief.html`](brief.html) (print to PDF, A4). This file is the same content as text.

## Copeybara: your bank owes you money. Copey gets it back.

Indian banks and lenders must pay you a fixed sum for every day they are late, whether or not you complain. Almost nobody collects it. Copeybara reads your records, finds every rupee, shows the rule and the row behind it, and files the claim when you say yes.

## Four RBI rules, paid by the day

| Rule | Per day | When |
| --- | --- | --- |
| Failed payment (RBI/2019-20/67) | ₹100 | ATM, UPI, IMPS, card or auto-debit not put right in 1 to 5 days |
| Property papers (RBI/2023-24/60) | ₹5,000 | not returned 30 days after a loan is closed |
| Credit report (RBI/2023-24/72) | ₹100 | not corrected 30 days after you complained |
| Card not closed (RBI/2022-23/92 para 8(a)) | ₹500 | still open 7 working days after you asked |

## What that means for real people

- **Rahul** repaid his home loan on 10 Sep; the papers came back on 20 Nov: **₹2,05,000 owed**.
- **Priya's** ATM took ₹5,000 and gave no cash; it came back 10 days later: **₹500**.
- **Meena** disputed a wrong CIBIL entry on 20 Oct; still wrong on 15 Dec: **₹2,600, +₹100 a day**.
- **Arjun** asked to close his card on 1 Dec; the bank closed it on 14 Dec: **₹2,000**.
- **A CA firm** with 200 clients runs a month of registers, 2,000 rows each: all claims in one run.
- **Ravi** sent ₹1,500 by UPI; it failed and came back late. The rule pays the person he was paying: **nothing claimed**, and Copey says why.

These are the rows of the five-minute case at the top of [`RUBRIC.md`](RUBRIC.md).

## How it works

1. **Connect what you have:** Account Aggregator (consent, ReBIT FI data), the bank statement CSV, bank alert emails, or the dates from a loan or card letter.
2. **A rule engine checks every row:** each law is a rule card (deadline, rupees a day, who is owed). Code computes every figure and cites its source row. The model only runs the tools and relays what code wrote.
3. **You approve, Copey files and follows up:** one Allow per bank on TrueForge; a letter citing the clause; a monthly agent checks what was paid and when the RBI Ombudsman opens.

## Who it is for

Anyone with a phone (a 30-second check), households (connect once, every claim tracked), CA firms and accountants (a client's whole register in one run), banks and fintech apps (embed it and pay what is owed before it becomes a complaint). Next rule cards: flights cancelled (DGCA), insurance paid late (IRDAI), homes handed over late (RERA s.18), tax refunds paid late (s.244A).

## Measured, not claimed

| | |
| --- | --- |
| 40 / 40 | live runs on TrueForge right, 5 written blind from the rubric |
| 600 / 600 | random registers agree with a second implementation |
| USD 0.004 | a run on DeepSeek V4.1 Flash, 12.6 s, about 20× cheaper than Sonnet 5.5 (also 35 / 35) |
| 0 | claims ever filed for someone else's money |
| 135 | tests, plus a five-minute case judges can copy |

## Built on TrueForge

Every model call goes through TrueForge, and a test fails if one does not. Two saved agents, a monthly schedule, MCP with a bearer token, per-tool approval, a Generative UI report card, a fallback model in the same session, the gateway as provider, cost per turn.

## Trust, and what we gave back

Change the file or the amount after approval and the claim is refused. Odd rows are flagged, never guessed; text hidden in a file does nothing. Three TrueForge pull requests with tests: #1786 (a misspelt approval name let a tool run unapproved), #1795 (the approval bar shows the amount) and #1796 (session metrics record the gateway's cost), each fixing an issue we filed.

Open source used: TrueForge and its SDK, the MCP TypeScript SDK, zod, esbuild, tsx, TypeScript. AI tools: Claude Code helped write the code; models run on the TrueFoundry AI Gateway.

Team Incept: Aashwin Dev, Divyam Jindal, Harman Manik, Jeet Marlecha, Malyadri Chowdary Marneni · https://copey-claims.vercel.app · https://github.com/aashwindev/forge-finale-agent · Demo data is synthetic; not legal advice.
