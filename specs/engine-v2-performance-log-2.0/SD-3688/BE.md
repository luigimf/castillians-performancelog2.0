# BE — Internal: Performance page shell, tabs and side panel

Backend handoff for **SD-3688**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Endpoints
### `GET /api/internal/me`
`{ "id", "firstName", "lastName", "avatarUrl", "role": "admin"|"member", "team" }` — drives the side-panel user row and Admin link.

### `GET /api/internal/pl2/badges`
```json
{ "inboxUnread": 7, "alertsNew": 16 }
```
- `alertsNew` = alerts created since the user last opened the Alerts tab and not dismissed (per user).
- Polled on page focus; no websockets in this release.

## 2. Rules
- Pages not rebuilt in this release (Manage V Benches, Vetting, Managers & Clients) link to the **existing live route** in a new tab, same permissions as today. No new endpoints.
- Admin link visible to every internal user; Admin **actions** are gated by role (SD-3698).

## 3. Test cases
1. `inboxUnread` drops when an Inbox row is marked read.
2. `alertsNew` resets after opening Alerts.
---

## Reference
- Jira: SD-3688 · Brief: PL-BE-10, PL-FE-01, PL-FE-02
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
