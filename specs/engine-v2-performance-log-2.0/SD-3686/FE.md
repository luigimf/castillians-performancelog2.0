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
| Hover | point highlight + white tooltip chip with the score |
| Click | locks the point; contributor lines below update to that point; click elsewhere returns to latest |
| Null points | no marker; line bridges per prototype |
| Change chip | difference only (e.g. `+0.2`), never % |

## 2. States
| State | UI |
|---|---|
| Loading | skeleton at final chart height |
| No data | "No approved reviews yet" centred in the chart area |
| Error | inline retry |

## 3. Prototype parity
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
- **2026-12-11:** Rewritten to full depth.
