# BE — Manager: Engineer Finder restyle

Backend handoff for **SD-3704**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Existing search API **unchanged** (same matching, ranking and filters). Add to each result: `trustRating`, chip fields (`available`, `seniority`, `aiReady`, `country`, `utcOffset`, `workFromAnywhere`), `topTechnicalSkills` (6, highest first) and `moreSkills`.
- Country list for the Data regulated filter: the **same list, groups and order as the live filter today**. Only addition: ISO code so the FE can show a round flag.
---

## Reference
- Jira: SD-3704 · Brief: PL-BE-10
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
