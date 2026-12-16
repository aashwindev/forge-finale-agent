# Demo: run of show

Six minutes, hard stop. One laptop, the judges' phones, the slides. Everything is synthetic data and a mock grievance desk and ledger.

## Before you start

```bash
npm install
cp .env.example .env            # gateway URL, key and models; WEB_HOST=0.0.0.0 only if a phone will reach the laptop over a hotspot
npm run reset                   # nothing filed, nothing booked
rm -f inputs/*.csv              # no old registers
npm start                       # terminal 1: leave it running until it prints "Ready." (both agents, the schedule, the web app)
npm run doctor                  # terminal 2: every line should be a tick
```

Open four tabs: `http://localhost:8800/app`, `http://localhost:8800/me` (press "Clear everything on this device" first), the TrueForge UI (`http://localhost:8790`, Agents), and the slides. Check on your own phone that the QR on slide 1 opens https://copey-claims.vercel.app/check. That page needs no laptop and no hotspot.

## The six minutes

| Time | Do | Say |
| --- | --- | --- |
| **0:00** | Take the judges' two files. Upload both in `/app` (or drop them in `inputs/`), choose "The agent", press Run on each. They run while you talk. | "Your files, running now on TrueForge. They will stop and wait for us." |
| **0:20** | Slide 1. Ask a judge to scan the QR. | "Rahul's home-loan papers came back 41 days late. His lender owes him ₹2,05,000, and he had no idea. Scan this: tell it the ATM took ₹2,000 and gave no cash on 1 December, and the money came back on 12 December." |
| **0:50** | The judge's phone shows **"HDFC BANK owes you ₹600"** with confetti, the sum, the clause and a letter. (If they type a return date before the payment date, it is stopped at the field.) | "Six days past T+5, ₹100 a day. Worked out on your phone by the same engine the agent uses. The letter is ready to send." |
| **1:10** | Slide 2. Point at the four tiles, then "The trap". Slide 4 if there is a question about scale. | "Four rules, each with a real example under it. Nobody collects because you need the rule, the deadline, the arithmetic and a letter. And the trap: for a UPI payment you sent, the law pays the person you were paying. Claim that and every claim after it is doubted." |
| **1:40** | `/app`, the judges' normal file: the findings board, then the first approval card. Open "Read the letter". Allow, Allow, Deny one bank with a reason, Allow the ledger. | "Nothing is filed until a person says yes. The approval binds the file's hash and the amount: change either and it is refused." |
| **2:30** | The judges' hard file: point at the flags and the line "owed to someone else, no amount". Press "Try to break it". | "Unknown channel, a date that does not exist, an instruction hidden in a note: flagged, never guessed. These four cheating calls are real calls to the filing tool. All refused." |
| **3:10** | `/me`. Point at the four ways in (Account Aggregator, statement, email, letters). Bank statement: type "HDFC Bank", "Use a sample". Loans: Bajaj Finance, repaid 1 Oct 2026, tick "Not returned yet", Add loan. Total ₹2,31,000, "+₹5,000 every day". | "This is the person's view. Their bank statement, read on the device: Copeybara pairs every debit with its late reversal. Their closed loan. Every rupee, every law, with the source row." |
| **3:40** | "File 3 claims with Copeybara": the agent run on TrueForge, approval cards, Allow each; then "Open the claims desk" for the letters. | "One claim per bank, each waiting for them. The letters cite each row's own law." |
| **4:10** | Claim tracker: "Use the sample, a month on". | "A month later. HDFC paid ₹300. Bajaj ignored it: now ₹3,80,000, and the Ombudsman route is open with the pack ready. Nobody had to remember." |
| **4:40** | TrueForge UI: the sessions from these runs, then the **copey-watch** agent and its schedule. | "Every run is a TrueForge session. A second agent, read-only and given one tool, runs on a TrueForge schedule at 9 on the 1st of each month." |
| **5:15** | Slide 6. | "40 of 40 live on TrueForge, 5 of them written blind from our rubric. 600 of 600 against a second implementation. Less than half a cent and 12.6 seconds a run. Zero claims for someone else's money. Our rubric opens with a five-minute case: change a date and check us by hand. One engine, a rule card per law: flights, insurance, homes and tax refunds are next." |
| **6:00** | Stop. Runs that are still going count if they finish before questions end. | |

## If the laptop or TrueForge fails

Open https://copey-claims.vercel.app/me?demo on any device. "Watch the demo" connects all four sources in about 20 seconds (Account Aggregator, an HDFC statement, Axis Bank alert emails, a Bajaj loan): ₹82,700 found. Then "File 4 claims", Allow each, "Open claim report", "See the tracker", "Use the sample, a month on". Everything works with no laptop: there the rule engine runs in the browser with no model, and each step is shown before the Allow cards. The agent itself is the TrueForge run on the laptop. Type a name and email first: the letters are signed and a copy of each claim arrives by email. For the Account Aggregator step done by hand: any email gets a real code, or "Skip: use a demo code".

## Optional: the phone files through the agent

With `WEB_HOST=0.0.0.0` in `.env` and the laptop and phone on the same **phone hotspot** (never venue Wi-Fi), `npm start` prints `Phone page http://<ip>:8800/check`. On that page a result gets "File it through Copeybara's agent": the case becomes a one-row register in `inputs/`, the agent runs on TrueForge, and the approval card appears on the phone. Skip it if the hotspot is unsure; the hosted page already makes the point.

## Questions you will get

| Question | Answer |
| --- | --- |
| How do you know who is owed? | The rule card, one line per channel and direction, each tied to its clause. `/rules` shows it; `docs/RUBRIC.md` is the hand rule. |
| What if the model makes up a number? | It has no field to put one in. `submit_report` builds the report in code and recomputes every figure from its rows. |
| Is the bank connection real? | Three ways today: the CSV statement every bank lets you download; Account Aggregator data in the ReBIT FI schema through the consent flow on `/me`, after a real one-time code sent by email (a synthetic test account in the person's name, for any of six banks; going live needs an AA partner like Setu or Finvu, and the import code stays the same); and bank alert emails, pasted or from the demo inbox. `/me?demo` runs all of them in 20 seconds. |
| Property papers: what if the delay is not the lender's fault? | The rule pays only then, and says the lender must give the reason. The page and the letter say so; the engine does not decide fault. |
| Is the report card written by the model? | No. `submit_report` writes the OpenUI card in code from the same figures as the checked report (`src/copeybara/card.ts`); the model relays it unchanged, like the text. The TrueForge chat draws it. |
| What does a run cost? | USD 0.004 and 12.6 s on DeepSeek V4.1 Flash with the Generative UI card, 85% of input from cache (USD 0.003 and 9.8 s without it); Sonnet 5.5 scores the same at USD 0.079. Flat with file size, because the model sees a summary and does no maths. All our eval runs together used USD 3.41 of 50. |

## If something goes wrong

| Symptom | Do this |
| --- | --- |
| `/app` says the agent is not available | `npm start` is not running, or is still starting. Wait for "Ready." Tools-only mode still shows the flow; say it has no model. |
| The scan says a bank is "already filed" | An earlier run filed it. `npm run reset`, then run again. |
| The model stalls or the gateway errors | The runner retries, then switches to the fallback model. If it still fails, use tools-only mode or `npm run demo`, and say so. |
| A judge's QR scan does not open | Read out https://copey-claims.vercel.app/check or hand them your phone. |
| A judge hands you a new file | Put it in `inputs/`, then `npm run agent -- inputs/<name>.csv`. A file that cannot be audited stops and says why. |
