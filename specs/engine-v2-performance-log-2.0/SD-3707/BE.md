# BE — Engineer: Performance page shell

Backend handoff for **SD-3707**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## Endpoint
`GET /api/engineer/me/performance` → `{ trustRating, hasApprovedReviews, benches:[{ id, name, client, benchRating }] }`.
- `hasApprovedReviews` drives whether the Reviews tab exists.
- Engineer sees all own benches. Engineers cannot create reviews (no endpoint).
---

## Reference
- Jira: SD-3707 · Brief: PL-BE-10
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
