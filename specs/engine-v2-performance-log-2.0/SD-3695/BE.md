# BE — Internal: Performance → Actions tab

Backend handoff for **SD-3695**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

Uses SD-3684 list / create / patch / resolve-all. Owner list: `GET /api/internal/users?active=true` → `{ id, name, avatarUrl }`.

## Filter contract
`type` multi (default all) · `owner` (`all` default or id) · `status` multi (default open + in_progress) · `sort` (`created_desc` default, `priority`, `engineer_az`) · `q` · `engineer` · `client` · `bench` · `page` (**20 per page**). Server-side only (§G6).
---

## Reference
- Jira: SD-3695 · Brief: PL-BE-08, PL-BE-09
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
