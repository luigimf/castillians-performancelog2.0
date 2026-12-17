# FE — Engineer: Performance page shell

Angular handoff for **SD-3707**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Side panel
Order: **Work Log · Invoices · Performance · Specialist Work · Work Tracker**. Work Tracker → `https://dev.castillians.com/engineer-dashboard/my-work`, Specialist Work → `https://castillians.com/specialist-work`. User row = My Profile → `https://dev.castillians.com/engineer-dashboard/my-profile`. These open **inside the shell, same tab** (side panel beside them, no old navbar / menubar) — see **SD-3732**. Log out. Swap `dev.` for production at release.

## 2. Header
`Performance` + subtitle `Your references, and the performance reviews approved by the managers on your Virtual Benches.` · ★ (no tooltip on the Engineer dashboard) · `Request a Review` (40px primary → existing live flow).

## 3. Tabs
**Analytics · Reviews · References** — Reviews only when `hasApprovedReviews`. Default tab **References**. `How it's calculated` (35px tertiary) at the right of each tab card header (SD-3711). Header identical position on every tab.

## 4. Mobile
Tabs swipe horizontally on one line (not a dropdown). Page frame 24px top, 18px sides. Side panel → 60px top bar + full-height drawer.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineer dashboard → Performance | panel order, header, tabs |
| References only persona | no Reviews tab |
| ≤640 | swipeable tabs, frame padding |
---

## Reference
- Jira: SD-3707 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-14:** Specialist Work, Work Tracker and My Profile open inside the shell (SD-3732), not in a new tab.
- **2026-12-12:** Default tab References (prototype).
- **2026-12-11:** Rewritten to full depth.
