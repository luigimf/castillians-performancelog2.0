# FE — Existing engineer profile pages take the Performance Log 2.0 layout

Angular / email handoff for **SD-3720**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

- Header, tabs (**Reviews · References · CV Summary · About**, default Reviews), skills sections: as SD-3697 FE.
- Public profile: Reviews tab lists published reviews only; empty state from the prototype when none.
- Vetting References buttons, one size: `View Profile` (white, black outline) · `Request` (black) · `Remove` (unchanged). Exception to this release being Performance-Log-only.

## Prototype parity

> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.
| Open | Compare |
|---|---|
| Manager → engineer profile | header, tabs, skills |
| Vetting References tab | three buttons, sizes |
---

## Reference
- Jira: SD-3720 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
