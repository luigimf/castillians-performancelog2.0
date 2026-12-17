# BE — Manager: Engineer Finder restyle

Backend handoff for **SD-3704**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Existing search API **unchanged** (same matching, ranking and filters). Add to each result: `trustRating`, chip fields (`available`, `seniority`, `aiReady`, `country`, `utcOffset`, `workFromAnywhere`), `topTechnicalSkills` (6, highest first) and `moreSkills`.
- Country list for the Data regulated filter: the **same list, groups and order as the live filter today**. Only addition: ISO code so the FE can show a round flag.
---

## Reference
- Jira: SD-3704 · Brief: PL-BE-10
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
