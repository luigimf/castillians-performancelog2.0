# BE — Manager: Virtual Bench page — engineer cards

Backend handoff for **SD-3703**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## Endpoint
`GET /api/manager/benches/{id}/engineers?tab=activated|available|recommended` → per engineer: `trustRating`, chips, `topTechnicalSkills` (6, highest first, `{label, score, band}`), `moreSkills` count, `benchRating` (activated only; `null` when no reviews), actions allowed. Scope PL-BE-10.
---

## Reference
- Jira: SD-3703 · Brief: PL-BE-08, PL-BE-10
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
