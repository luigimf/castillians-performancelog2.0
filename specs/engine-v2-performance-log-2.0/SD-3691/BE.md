# BE — Internal: Engineers tab — Inbox

Backend handoff for **SD-3691**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Endpoint
### `GET /api/internal/pl2/inbox?event=all|submitted_by_manager|approved_by_manager|approved_by_cx&unreadOnly=false&q=&page=1`
- **pageSize 6**, arrow pager (Page N of M).
- Source: `pl2_review_events` of kind `approved_by_manager`, `approved_by_cx`, `submitted_by_manager`, newest first.
```json
{ "page": 1, "pageSize": 10, "total": 37, "unread": 7,
  "counts": { "all": 37, "submitted_by_manager": 9, "approved_by_manager": 26, "approved_by_cx": 2 },
  "items": [ { "eventId": "ev-1", "read": false, "at": "2026-11-18T10:12:00Z",
    "eventChip": "Approved by manager",
    "engineer": { "id": "e-1", "name": "Aham Dean", "trustRating": 4.2, "avatarUrl": "…" },
    "client": { "id": "c-1", "name": "Amazon", "logoTile": "…" }, "bench": { "id": "b-1", "name": "AWS" },
    "benchRating": { "score": 3.8, "band": 4 },
    "manager": { "name": "Elena Kovač", "avatarUrl": "…", "email": "…", "phone": "…" },
    "review": { "id": "r-1", "overall": { "score": 4.2, "band": 4 }, "changePct": 5 },
    "flags": [ { "label": "Communication 2", "tone": "red" } ] } ] }
```
- `counts` respect `q` and `unreadOnly`. `changePct` per PL-BE-07, `null` when none.
### `POST …/inbox/{eventId}/read` · `…/unread` · `…/inbox/read-all` (respects current filter)
Read state is **shared across the internal team** (store `read_at` / `read_by` on the event): when one person reads an entry it is read for everyone.

## 2. Test cases
1. Manager publishes → one new unread row; once any internal user reads it, it is read for all.
2. Mark all as read with `event=approved_by_manager` leaves other kinds unread.
3. `changePct` null for an engineer's first review on that bench.
---

## Reference
- Jira: SD-3691 · Brief: PL-BE-07, PL-BE-08
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Checked against the prototype: 6 per page with the arrow pager; read state shared across the team.
- **2026-12-11:** Rewritten to full depth.
