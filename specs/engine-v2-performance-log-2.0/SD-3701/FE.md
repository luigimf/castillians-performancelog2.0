# FE — Manager: Performance → Analytics

Angular handoff for **SD-3701**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Card
- Graph (SD-3686 FE) with engineer search; ★ beside each engineer name in options, chips and rows.
- With an engineer or bench selected: one row per engineer / bench below the graph — avatar / tile, name + ★, `RatingPills` + score updating to the hovered / locked point. Number sits close to the pills.
- Rating by criteria (Top performing / Needs improvement).
- Tabs and header in the same position as the Engineers tab (no jitter).

## 2. Mobile
Compact chart (larger type, whole-number axis, fewer labels, single change chip); number next to the pills.

## 3. Prototype parity
| Open | Compare |
|---|---|
| Manager → Analytics (Rachel Ortiz) | engineers across Amazon + TD SYNNEX only |
| hover / click a point | rows update, lock |
| ≤640 | compact chart |
---

## Reference
- Jira: SD-3701 · Brief: PL-FE-01, PL-FE-03
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
