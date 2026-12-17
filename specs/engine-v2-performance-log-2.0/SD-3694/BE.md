# BE — Internal: Performance → Alerts tab

Backend handoff for **SD-3694**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Uses SD-3683 endpoints (list, counts, pin, unpin, dismiss, read, dismiss-all) and SD-3684 (create action), SD-3696 (send reminder).

## Additional rules
- `pinned` returned separately from `items`; pinned alerts never repeat in `items`.
- Reminder receipt rows (`reminder_sent`) carry `{ sentBy, sentAt, message }`.
- Client check-in alerts carry the check-in table: rating, previous rating, week, capacity used (used / contracted h — %), engineers activated.
---

## Reference
- Jira: SD-3694 · Brief: PL-BE-08, PL-BE-09
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Filters per SD-3683 BE §3 (tab, entity, received, dismissed, limit 10). Check-in alerts have no View client action.
- **2026-12-11:** Rewritten to full depth.
