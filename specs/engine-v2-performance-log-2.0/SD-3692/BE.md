# BE — Internal: Engineers tab — Performance Log

Backend handoff for **SD-3692**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Endpoint
### `GET /api/internal/pl2/engineers?status=activated|non_activated|all&approvalRequired=false&q=&bench=&sort=az|rating_desc|rating_asc&page=1`
- Activated = ≥1 placement on a bench that hasn't ended.
- `approvalRequired` = engineers with a review in `submitted_to_manager`.
- Item: engineer (`id, name, avatarUrl, trustRating, activated`), `latestReviews` (max 3, newest first: client, bench, manager, date, overall), `pending` (each: review id, client, bench, manager, sentAt, `reminderAvailableAt`).

## 2. Rules
- Non-activated engineers: `canCreateReview: false` (UI hides the button entirely).
- Reminder / withdraw / approve-on-behalf per SD-3677 / SD-3696.
---

## Reference
- Jira: SD-3692 · Brief: PL-BE-07, PL-BE-08
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
