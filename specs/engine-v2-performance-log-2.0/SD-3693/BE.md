# BE — Internal: Engineers tab — Analytics

Backend handoff for **SD-3693**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Endpoints
- Graph: SD-3686 series (`scope=engineer` or `all`).
- Engineer search: `GET /api/internal/pl2/engineers/search?q=` → `{ id, name, avatarUrl, trustRating, benches:[{client,bench}] }`, max 10.
- Rankings: `GET /api/internal/pl2/rankings?skill=&sector=all|{id}&order=top|needs_improvement&page=1` — engineers ranked by their overall for that skill (client reviews; ★ figure), sector filter narrows to engineers active on a bench in that sector and uses that sector's figure for Sectorial criteria.
- Sectors list: `GET /api/pl2/sectors` (all sectors in the client database).
- Compare: `GET /api/internal/pl2/compare?ids=e-1,e-2,e-3` (max 4) → per engineer: trustRating, per category and per criterion overall (★), including 1.0 groups.

## 2. Rules
- Every figure here is an engineer's **overall** for that skill → stars.
- Job-specific: one section per vertical; Sectorial: per sector.
---

## Reference
- Jira: SD-3693 · Brief: PL-BE-07, PL-BE-08
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
