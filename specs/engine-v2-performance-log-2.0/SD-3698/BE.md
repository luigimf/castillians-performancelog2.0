# BE — Internal: Admin page (team members, roles, teams)

Backend handoff for **SD-3698**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Model — internal users
`id, first_name, last_name, email, role ('admin'|'member'), team ('hc'|'cx'|'product'|'dev'|'ss'|'other') — labels HC Team · CX Team · Product Team · Dev Team · SS Team · Other, invited_at, accepted_at, added_at, removed_at`
- Existing users default `team = hc`.
- Allowed invite domains: `castillians.com`, `castilleresources.com`.

## 2. Endpoints
| Method | Path | Notes |
|---|---|---|
| GET | `/api/internal/admin/users?q=` | name / email search; includes `legacyDomain: true` when the email isn't on an allowed domain |
| POST | `/api/internal/admin/users` | `{ firstName, lastName, emailLocal, domain, role, team }` → invite + #09 |
| PATCH | `/api/internal/admin/users/{id}` | same fields; domain change = migration (below) |
| DELETE | `/api/internal/admin/users/{id}` | revokes access immediately |

Admin role required for POST / PATCH / DELETE → else `403`.

## 3. Validation
| Rule | Error |
|---|---|
| first / last name required | `422 required` |
| `emailLocal` matches `^[A-Za-z0-9._%+-]+$` | `422 email_invalid` |
| `domain` in allowed list (new invites) | `422 domain_not_allowed` |
| email unique | `409 email_exists` |
| delete self | `422 cannot_remove_self` |

## 4. Legacy email migration
Users on other domains keep access. PATCH to an allowed domain updates the **login identity in place** — same user record, role, team, audit history; no new invite. Changing the local part while staying on the legacy domain → `422 legacy_domain_locked`.

## 5. Test cases
1. Invite on @gmail.com → `422 domain_not_allowed`.
2. Migrate @castillelabs.com → @castillians.com keeps id and history.
3. Member calls DELETE → `403`.
---

## Reference
- Jira: SD-3698 · Brief: PL-BE-08, PL-BE-10, PL-BE-12
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Team list confirmed against the prototype (six teams).
- **2026-12-11:** Rewritten to full depth.
