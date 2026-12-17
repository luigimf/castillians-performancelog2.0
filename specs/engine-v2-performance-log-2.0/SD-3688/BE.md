# BE — Internal: Performance page shell, tabs and side panel

Backend handoff for **SD-3688**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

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
- Pages not rebuilt in this release (Manage V Benches, Vetting, Managers & Clients) render **inside the Internal dashboard shell** (same routes, same permissions as today). If served by a different app or layout, expose them so the shell can render them, keeping the URLs or redirecting old URLs to the shell route. No new endpoints.
- Admin link visible to every internal user; Admin **actions** are gated by role (SD-3698).

## 3. Test cases
1. `inboxUnread` drops when an Inbox row is marked read.
2. `alertsNew` resets after opening Alerts.
---

## Reference
- Jira: SD-3688 · Brief: PL-BE-10, PL-FE-01, PL-FE-02
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-15:** Vetting and Managers & Clients redesigned in SD-3738 / SD-3739 (functions and data handling unchanged).
- **2026-12-14:** Existing internal pages render inside the shell, not in a new tab.
- **2026-12-11:** Rewritten to full depth.
