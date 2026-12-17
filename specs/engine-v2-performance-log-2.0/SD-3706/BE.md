# BE — Manager: My profile and password

Backend handoff for **SD-3706**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Existing account endpoints. Additions:
- `POST /api/manager/me/password` `{ current, next }` — current verified server-side (`422 current_incorrect`); next ≥8 chars with a letter and a number (`422 password_weak`), different from current (`422 password_same`). On success: replace the stored password, **sign out other sessions**, send #10.
- `DELETE /api/manager/me` `{ reason }` — reason required (`422 reason_required`), one of the 4 prototype reasons.
- Profile picture: same upload / crop / delete behaviour as today.
---

## Reference
- Jira: SD-3706 · Brief: PL-BE-10
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
