# BE — Internal: Performance → Actions tab

Backend handoff for **SD-3695**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Uses SD-3684 list / create / patch / resolve-all. Owner list: `GET /api/internal/users?active=true` → `{ id, name, avatarUrl }`.

## Filter contract
`type` multi (default All) · `owner` multi (default All owners) · `status` buckets multi: Open · In progress · Resolved / closed (default Open + In progress) · `sort`: Created (default, newest first) · Priority · Status · `engineer` (search name or email) · `client` · `bench` (searchable by bench or client name, narrowed by engineer / client) · **batches of 10** with See more. Server-side only (§G6).
---

## Reference
- Jira: SD-3695 · Brief: PL-BE-08, PL-BE-09
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Filters, sort and paging corrected to the prototype.
- **2026-12-11:** Rewritten to full depth.
