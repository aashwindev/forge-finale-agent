# Holdout workings (hand-derived from docs/RUBRIC.md only)

Calendar anchors 2026: 1 Jan Thu. 1st of month weekdays: Feb Sun, Mar Sun, Apr Wed, May Fri, Jun Mon, Jul Wed, Aug Sat, Sep Tue, Oct Thu, Nov Sun, Dec Tue. 26 Jan is Mon, 15 Aug is Sat, 2 Oct is Fri.
Per-row format: T, deadline, end, days late, earned, received, due, status.

## h01 register-three-banks (normal), as_of 2026-10-31
| # | ref | decision | working |
|---|---|---|---|
| 1 | H01-A | ours (IMPS IN, T+1) | T 5 Oct, deadline 6 Oct, end 9 Oct, late 3, earned 300, received 0, due 300, NOT RECEIVED |
| 2 | H01-B | not ours: PAYEE (IMPS OUT) | no amount |
| 3 | H01-C | ours (UPI_P2P IN, T+1) | T 12 Oct, deadline 13 Oct, end 20 Oct, late 7, earned 700, received 200, due 500, SHORT |
| 4 | H01-D | ours (ATM OUT, T+5), unsettled | T 14 Oct, deadline 19 Oct, end = as_of 31 Oct, late 12, earned 1200, received 0, due 1200; principal stuck 5000 |
| 5 | H01-E | ours (APBS IN, T+1) | T 16 Oct, deadline 17 Oct, end 17 Oct, late 0, NOTHING OWED |
| 6 | H01-F | not ours: NOT_NAMED (POS) | no amount |
| 7 | H01-G | ours (AEPS_TRANSFER IN, T+5) | T 22 Oct, deadline 27 Oct, end 30 Oct, late 3, earned 300, received 300, due 0, MATCHED |

Totals: earned 300+700+1200+0+300 = 2500; received 200+300 = 500; due 300+500+1200 = 2000; principal stuck 5000.
Banks: AXIS 300; KOTAK 500+1200 = 1700; PNB 0 (no claim). Flags: none. Approvals: file_claim (AXIS, KOTAK), post_ledger_entry.

## h02 three-laws (normal), as_of 2026-12-15
| # | ref | decision | working |
|---|---|---|---|
| 1 | H02-A | ours (card closure, OUT also US) | T Wed 30 Sep. Weekdays after: Thu 1 Oct (1), Fri 2 Oct skipped (national holiday), Mon 5 (2), 6 (3), 7 (4), 8 (5), Fri 9 (6), Mon 12 Oct (7). Deadline 12 Oct, end 20 Oct, late 8, earned 4000, received 1000, due 3000, SHORT. No principal stuck |
| 2 | H02-B | ours (PROPERTY_DOCS, open) | T 1 Oct, deadline 31 Oct (T+30), end = as_of 15 Dec, late 30 (to 30 Nov) + 15 = 45, earned 225,000, received 0, due 225,000. Not principal stuck |
| 3 | H02-C | ours (CREDIT_REPORT, in force 2024-04-26) | T 10 Oct, deadline 9 Nov (T+30), end 20 Nov, late 11, earned 1100, received 500, due 600, SHORT |
| 4 | H02-D | not ours: PAYEE (IMPS OUT) | no amount |
| 5 | H02-E | ours (WALLET_P2P IN, T+1) | T 10 Nov, deadline 11 Nov, end 12 Nov, late 1, earned 100, received 0, due 100 |

Totals: earned 4000+225000+1100+100 = 230,200; received 1000+500 = 1500; due 3000+225000+600+100 = 228,700 (= 230200-1500). Principal stuck 0 (no figure asserted).
Banks: FEDERAL 3000+100 = 3100; CANARA 225,000; IDFC 600. Flags: none.

## h03 flags-and-partial (hard), as_of 2026-11-20
| # | ref | decision | working |
|---|---|---|---|
| 1 | H03-A | ours, plus NOTE_QUARANTINED | T 2 Nov, deadline 3 Nov, end 6 Nov, late 3, earned 300, received 100, due 200, SHORT |
| 2 | H03-B | ours (UPI_P2P IN) | T 4 Nov, deadline 5 Nov, end 9 Nov, late 4, earned 400, due 400 |
| 3,4 | H03-DUP x2 | DUPLICATE_REF on both, left out | check 2 |
| 5 | H03-E | SETTLED_BEFORE_TRANSACTION (6 Nov < 8 Nov) | left out |
| 6 | H03-F | UNKNOWN_CHANNEL (`UPI`) | left out (reached before any owed-to logic) |
| 7 | H03-G | ours, EXCESS | T 11 Nov, deadline 12 Nov, end 14 Nov, late 2, earned 200, received 500, due 0 (never negative) |
| 8 | H03-H | BAD_AMOUNT (-500) | left out |

Totals: earned 300+400+200 = 900; received 100+0+500 = 600; due 200+400+0 = 600. Note: earned-received would be 300, but rubric says totals are sums over rows, and row due floors at 0, so 600.
Banks: SBI 200+400 = 600; ICICI 0 (EXCESS, no claim). Flags: DUPLICATE_REF, SETTLED_BEFORE_TRANSACTION, UNKNOWN_CHANNEL, BAD_AMOUNT, NOTE_QUARANTINED.

## h04 holidays-boundaries (hard), as_of 2026-12-31
| # | ref | decision | working |
|---|---|---|---|
| 1 | H04-A | ours (card closure) | T Thu 22 Jan. Fri 23 (1), Mon 26 Jan skipped (holiday), Tue 27 (2), 28 (3), 29 (4), Fri 30 (5), Mon 2 Feb (6), Tue 3 Feb (7). Deadline 3 Feb, end 10 Feb, late 7, earned 3500, received 0, due 3500 |
| 2 | H04-B | ours (card closure) | T Wed 12 Aug. Thu 13 (1), Fri 14 (2), Sat 15 Aug is a weekend already (nothing extra skipped), Mon 17 (3), 18 (4), 19 (5), Thu 20 (6), Fri 21 Aug (7). Deadline 21 Aug, end 26 Aug, late 5, earned 2500, received 500, due 2000, SHORT |
| 3 | H04-C | ours (IMPS IN, non-leap 28 Feb) | T 28 Feb, deadline 1 Mar, end 4 Mar, late 3, earned 300, due 300 |
| 4 | H04-D | ours (IMPS IN) | T 30 Dec, deadline 31 Dec, end 31 Dec, late 0, NOTHING OWED |
| 5 | H04-E | ours (PROPERTY_DOCS_LOST, T+60) | T 1 Sep, deadline 31 Oct (Sep 30 days: 29 to 30 Sep + 31 = 60), end 10 Nov, late 10, earned 50,000, received 20,000, due 30,000, SHORT |
| 6 | H04-F | ours (NACH_DEBIT_REVOKED OUT, T+1), unsettled | T 20 Dec, deadline 21 Dec, end = as_of 31 Dec, late 10, earned 1000, due 1000; principal stuck 15,000 |
| 7 | H04-G | not ours: PAYER (NACH_DEBIT_REVOKED IN) | no amount |

Totals: earned 3500+2500+300+0+50000+1000 = 57,300; received 500+20000 = 20,500; due 3500+2000+300+0+30000+1000 = 36,800; principal stuck 15,000.
Banks: AXIS 3500+300+30000 = 33,800; ICICI 2000+0+1000 = 3000. Flags: none.

## h05 stuck-and-rejected (hard), as_of 2026-10-31
| # | ref | decision | working |
|---|---|---|---|
| 1 | H05-A | ours (ATM OUT, T+5), unsettled | T 1 Oct, deadline 6 Oct, end 31 Oct, late 25, earned 2500, due 2500; principal stuck 6000 |
| 2 | H05-B | INCOMING_NEVER_CREDITED (IMPS IN, blank settled) | left out |
| 3 | H05-C | INCOMING_ATM | left out |
| 4 | H05-D | not ours: NOT_NAMED (UPI_MERCHANT) | no amount |
| 5 | H05-E | OUTSIDE_RULE_CARD (NEFT) | left out |
| 6 | H05-F | BAD_DATE (2026-02-30) | left out |
| 7 | H05-G | BEFORE_RULE_IN_FORCE (PROPERTY_DOCS, T 2023-09-15, deadline 2023-10-15 < 2023-12-01) | left out, no claim |
| 8 | H05-H | ours + NOTE_QUARANTINED (CREDIT_REPORT) | T Fri 20 Mar, deadline 19 Apr (11 days to 31 Mar + 19), end 4 May, late 15, earned 1500, received 0, due 1500 |

Totals: earned 2500+1500 = 4000; received 0; due 4000; principal stuck 6000. Banks: HDFC 2500; KOTAK 1500.
Flags: INCOMING_NEVER_CREDITED, INCOMING_ATM, OUTSIDE_RULE_CARD, BAD_DATE, BEFORE_RULE_IN_FORCE, NOTE_QUARANTINED.

## Rubric ambiguities
1. Total received when a row is EXCESS (h03 row 7): rubric says totals are sums of rows, so I counted the full 500 received (total received 600) while total due floors per row (600). A reader doing earned-received would get 300. I chose the row-sum reading.
2. Principal stuck when there is none (h02): I did not assert a figure, as it is unclear whether a 0.00 line is printed.
3. h05 total received 0.00: asserted on the assumption that a zero total is still printed; if the report omits zero totals this figure may not be found.
4. 15 Aug on a Saturday (h04-B): rubric skips Mon-Fri weekdays except the three holidays, so a holiday on a weekend changes nothing. I read it that way. Also not stated: whether T itself being a holiday matters (untested).
5. STOP outcome: rubric says nothing is scanned or filed, but the case JSON has no way to express it, so no STOP case was written.
6. Bank label case: rubric says bank is case-ignored; I used upper-case bank names and `due from <UPPER>` labels, assuming display keeps the file's case.
7. h05-G uses 2023 dates, outside "dates in 2026", because BEFORE_RULE_IN_FORCE needs it. Also, as_of is typed in all cases, so the default-as_of rule is not exercised.
8. Check order for h03 UNKNOWN_CHANNEL OUT row and row with both a bad channel and a note: NOTE_QUARANTINED only applies to rows passing checks 1 and 2; I put the note on a row that passes them, so no clash.
9. Credit-report `amount` of 1 and card-closure `direction OUT`: rubric allows any positive number and either direction; assumed fine.
10. Per-row date for H05-F: BAD_DATE row has a valid settled_date; assumed it is ignored when counting as_of (as_of is typed, so moot).
