# BE — Engineer: Performance page shell

Backend handoff for **SD-3707**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## Endpoint
`GET /api/engineer/me/performance` → `{ trustRating, hasApprovedReviews, benches:[{ id, name, client, benchRating }] }`.
- `hasApprovedReviews` drives whether the Reviews tab exists.
- Engineer sees all own benches. Engineers cannot create reviews (no endpoint).
---

## Reference
- Jira: SD-3707 · Brief: PL-BE-10
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
