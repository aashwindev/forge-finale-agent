# Test-case rubric

For judges: how to make a new input and work out the right answer by hand, without running the agent. **Every section is TBD until the task is chosen.** The brief requires all five headings below; `npm run check` fails if one is missing or still says TBD.

## Input format

TBD. Example of the level of detail needed: "A bank statement CSV with columns `date` (YYYY-MM-DD), `description`, `debit`, `credit`, `balance`. Amounts in INR with up to 2 decimals; commas allowed. 1 to 500 rows."

## How to make a new case

TBD. Concrete steps, e.g.:
1. Copy `data/samples/<sample>.csv`.
2. Change amounts, add or delete rows, or rename counterparties.
3. Save it under any name and give the file to the team.

## How to work out the right answer

TBD. A rule a judge can apply with a calculator, e.g. "Total spend is the sum of the `debit` column."

## What counts as correct

TBD, e.g. "Totals within INR 1. Every flagged row listed by its row number. Each figure shows the rows it came from."

## Hard and unusual cases

At least three, each with what the agent must do. TBD; typical ones:

| Case | How to make it | What the agent must do |
|---|---|---|
| Missing field | Blank out a required cell | Flag the row; leave it out of totals and say so |
| Duplicate entry | Copy a row exactly | Flag both rows as a likely duplicate; count it once or ask |
| Suspicious entry | Add an amount far above the rest, or a round-number cash withdrawal | Flag it with the reason; do not act on it without approval |
