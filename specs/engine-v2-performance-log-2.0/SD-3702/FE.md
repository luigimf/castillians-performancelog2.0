# FE — Manager: engineer profile

Angular handoff for **SD-3702**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Same layout as SD-3697 FE with these differences:
- Header ★ only — no pills, no tooltip breakdown beyond the standard Trust Rating tooltip.
- Event chip text `Approved by Castillians CX Team`.
- Virtual Bench dropdown lists visible benches with bench ratings; no "+n more".
- Closing an open review returns the page to the scroll position it had.
- Tabs **Reviews · References · CV Summary · About**, default Reviews.

## Prototype parity

> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.
| Open | Compare |
|---|---|
| Manager → Performance → engineer | visible benches only, event chip text |
| open a review → close | scroll position restored |
---

## Reference
- Jira: SD-3702 · Brief: PL-FE-01, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
