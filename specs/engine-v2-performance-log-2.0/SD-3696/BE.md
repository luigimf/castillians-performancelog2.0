# BE — Internal: create review, send reminder, withdraw, approve on behalf

Backend handoff for **SD-3696**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Endpoints in SD-3677 §3: submit, approve-on-behalf, withdraw, reminders. Criteria form: SD-3676 `GET /api/pl2/criteria`.

## Form data
### `GET /api/internal/pl2/review-form?engineerId=`
```json
{ "engineer": { "id": "e-1", "name": "Aham Dean", "trustRating": 4.2 },
  "benches": [ { "id": "b-1", "name": "AWS", "client": { "id": "c-1", "name": "Amazon" },
                 "managers": [ { "id": "m-1", "name": "Elena Kovač" } ],
                 "pending": false },
               { "id": "b-2", "name": "Azure", "client": { … }, "pending": true, "pendingReason": "A review is already awaiting Elena Kovač's approval" } ],
  "history": { "b-1": { "c.comm": { "trend": "Rated 1–2 for 2 months running" } } } }
```
- Benches = every bench of the engineer's clients they have a placement on. `pending` benches are returned but not selectable.
- `history` drives the trend flag on each rating row.

## Reminder / withdraw message defaults
`GET /api/internal/pl2/reviews/{id}/message-defaults` → `{ "reminder": "<#03 body copy>", "withdraw": "<#04 body copy>" }` rendered for this manager, engineer and bench.

## Test cases
1. Reminder within 24h → `429 reminder_cooldown`, UI button disabled with retry time.
2. Withdraw with whitespace only → `422 message_required`.
---

## Reference
- Jira: SD-3696 · Brief: PL-BE-08, PL-BE-09
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
