# FE — Manager: Performance → Analytics

Angular handoff for **SD-3701**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Card
- Graph (SD-3686 FE) with engineer search; ★ beside each engineer name in options, chips and rows.
- With an engineer or bench selected: one row per engineer / bench below the graph — avatar / tile, name + ★, `RatingPills` + score updating to the hovered / locked point. Number sits close to the pills.
- Rating by performance criteria (Top Performing / Needs Improvement): criterion, category as secondary text, **`RatingPills` + score** and change chip. Never stars: these are averages of reviews on the manager's visible benches, not Trust Ratings (PL-FE-03).
- Graph headline: overall rating + difference chip + % chip, per PL-BE-07b.
- **What the criteria list averages:** the engineer (or all engineers) in view, across the Virtual Benches listed under the graph, i.e. only benches this manager can see (PL-BE-10). Engineer = mean of their placements, each bench counting once (SD-3686), at the period shown: the latest period, or the hovered / locked point. Each row's chip = change vs the previous period. 1.0 rows (e.g. `Job-specific skills: <Vertical>`) appear only for engineers with historic Performance Log reviews on those benches.
- Tabs and header in the same position as the Engineers tab (no jitter).

## 2. Mobile
Compact chart (larger type, whole-number axis, fewer labels, single change chip); number next to the pills.

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager → Analytics (Rachel Ortiz) | engineers across Amazon + TD SYNNEX only |
| hover / click a point | rows update, lock |
| ≤640 | compact chart |
---

## Reference
- Jira: SD-3701 · Brief: PL-FE-01, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Rating by performance criteria uses pills (PL-FE-03); graph change chips per PL-BE-07b.
- **2026-12-11:** Rewritten to full depth.
