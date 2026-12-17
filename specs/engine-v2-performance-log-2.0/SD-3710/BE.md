# BE — Engineer: References

Backend handoff for **SD-3710**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

## States (PL-BE-12)
| `state` | Rule |
|---|---|
| `request_sent` | referee has not rated yet (engineer dashboard only) |
| `verified` | submitted and engineer GT Status = Vetted (Zoho) |
| `not_verified` | submitted and GT Status ≠ Vetted |
Retired: Review pending check, Review unsuccessful, Review not verified (Proxycurl). Migrate every existing reference to the derived state.

## Endpoints
- `GET /api/engineer/me/references` → `{ id, referee, role, company, periodFrom, periodTo, state, submittedAt, lastReminderAt, reminderAvailableAt }`.
- `POST /api/engineer/me/references/{id}/reminders` → sends the Reference review reminder (SD-3718). **24h cooldown** → `429 reminder_cooldown` + `retryAt`. Only for `request_sent`. Never automatic.
---

## Reference
- Jira: SD-3710 · Brief: PL-BE-06, PL-BE-09, PL-BE-12, PL-BE-13
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
