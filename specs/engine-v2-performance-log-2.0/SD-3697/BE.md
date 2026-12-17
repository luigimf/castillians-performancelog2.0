# BE — Internal: engineer profile (header, tabs, skills)

Backend handoff for **SD-3697**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Endpoints
### `GET /api/internal/engineers/{id}/profile`
```json
{ "id": "e-1", "name": "Aham Dean", "avatarUrl": "…", "vetted": true, "trustRating": 4.2,
  "chips": { "available": true, "seniority": "Intermediate", "aiReady": true,
             "country": { "code": "IE", "name": "Ireland" }, "utcOffset": "+0", "workFromAnywhere": true },
  "benches": [ { "id": "b-1", "name": "AWS", "client": { … }, "benchRating": { "score": 3.8, "band": 4, "reviewCount": 2 },
                 "from": "2025-01-01", "to": null } ],
  "reviews": [ { "id": "r-1", "bench": { … }, "client": { … }, "manager": { … }, "date": "2026-11-18",
                 "overall": { "score": 4.2, "band": 4 }, "eventChip": "Approved by manager", "status": "approved_by_manager",
                 "latestForBench": true } ],
  "references": [ /* Zoho, state per PL-BE-12 */ ] }
```
- Internal sees every bench and review.
- Reviews ordered: latest per bench first, then newest first.
- Skills: SD-3682. Trust breakdown tooltip: SD-3678 `/trust`.

### `GET …/profile/reviews/search?client=&bench=&period=all|3m|6m|12m|2026|2025&manager=` — Find a review; returns the same review items + `total`.
---

## Reference
- Jira: SD-3697 · Brief: PL-BE-08, PL-BE-10, PL-BE-12
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
