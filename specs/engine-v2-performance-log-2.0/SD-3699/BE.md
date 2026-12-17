# BE — Manager: Performance page — engineer list and pending reviews

Backend handoff for **SD-3699**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Endpoint
### `GET /api/manager/pl2/engineers?bench=&q=&sort=az|rating_desc|rating_asc&page=1`
Scoped by PL-BE-10. **pageSize 6.**
- `awaiting`: engineers with a review addressed to **this** manager in `submitted_to_manager`, always first, any sort.
- Item: engineer (`trustRating`, chips), `pending[]` (review id, client, bench, benchRating, overall, flags, submittedBy, submittedAt) or `benches[]` (visible benches: client, bench, benchRating, reviewCount), `canCreateReview` + `createDisabledReason`.

## 2. Rules
- No Activated / Non-Activated sorter — managers only see activated engineers.
- `canCreateReview: false` when every visible active bench already has a review awaiting this manager.
---

## Reference
- Jira: SD-3699 · Brief: PL-BE-08, PL-BE-10, PL-BE-12
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
