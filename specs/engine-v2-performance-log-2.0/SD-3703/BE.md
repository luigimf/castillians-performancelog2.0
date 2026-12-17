# BE — Manager: Virtual Bench page — engineer cards

Backend handoff for **SD-3703**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## Endpoint
`GET /api/manager/benches/{id}/engineers?tab=activated|available|recommended` → per engineer: `trustRating`, chips, `topTechnicalSkills` (6, highest first, `{label, score, band}`), `moreSkills` count, `benchRating` (activated only; `null` when no reviews), actions allowed. Scope PL-BE-10.
---

## Reference
- Jira: SD-3703 · Brief: PL-BE-08, PL-BE-10
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
