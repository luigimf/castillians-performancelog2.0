# FE — Analytics graph (shared)

Angular handoff for **SD-3686**. The rating line graph used on Internal Clients, Internal Engineers Analytics, Manager Analytics and Engineer Analytics.

> Read **§S** of `../ENGINEERING-BRIEF.md` first.

## 1. Graph rules
| Rule | Value |
|---|---|
| Y axis | fixed **0 to 5.0**, ticks 0, 1, 2, 3, 4, 5 (labels 1 dp on desktop, whole numbers ≤640) |
| X axis | period labels per range; ≤640 shows first, last and selected only |
| Range control | `Month · Quarter · Year` segmented (dropdown ≤760) |
| Area fill | green fade above 3.5, red fade below |
| Headline | latest period value (2 dp) `/ 5` + difference chip `+0.05 on last month` + % chip `↗ +1.5%` (PL-BE-07b) |
| Hover | point highlight + white tooltip chip: value (2 dp), difference and % vs the point before (PL-BE-07b); difference only ≤640 |
| Click | locks the point; contributor lines below update to that point; click elsewhere returns to latest |
| Null points | an empty period between two rated periods is bridged: line and fill run straight on to the next rated point (no break, no band); no marker, grey x-axis label; hover shows `No ratings in <period>` (`No ratings yet` before the first rating) |
| Change chips | per PL-BE-07b: difference (2 dp) and % (1 dp), green up / red down / grey flat; grey text and no % chip when a period has no ratings: `No ratings this month` / `No ratings last month` / `Nothing to compare yet` / `No ratings yet` (PL-BE-07b; checked against full history). Example: Engineer Dashboard → Paolo Torres → Analytics (no reviews Aug 2026) |

## 2. States
| State | UI |
|---|---|
| Loading | skeleton at final chart height |
| No data | "No approved reviews yet" centred in the chart area |
| Error | inline retry |

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → Clients → expand a client | fill colours, locking, contributor rows |
| Internal → Engineers → Analytics | engineer search beside graph, ★ beside names |
| Manager → Analytics | same graph, scoped |
| Engineer → Analytics | one line, bench rows |
| any at ≤640 | compact chart (larger type, whole-number axis, fewer labels) |

## Reference
- Jira: SD-3686 · Brief: PL-FE-02

## Change log
- **2026-12-12:** Headline and tooltip change chips defined (PL-BE-07b); the % chip is the period change of the overall rating, not review-to-review.
- **2026-12-11:** Rewritten to full depth.
