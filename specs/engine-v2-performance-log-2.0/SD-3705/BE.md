# BE — Manager: Engineer Finder — Request to Add

Backend handoff for **SD-3705**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

**Enhancement — replaces the current Add to Virtual Bench function.** Remove the direct add-to-bench call from Engineer Finder.

## 1. Model — `bench_add_requests`
`id, engineer_id, bench_id, client_id, requester_id, message (≤500, nullable), status ('new'|'handled'|'declined'), created_at`

## 2. Endpoint
### `POST /api/manager/bench-add-requests`
`{ "engineerId": "e-1", "benchId": "b-1", "message": "…" }`
| Rule | Error |
|---|---|
| bench is one of the caller's **own active** benches (PL-BE-10) | `422 bench_invalid` |
| message ≤ 500 after trim | `422 message_too_long` |
| Viewer | `403` |
| same engineer + bench already `new` | `409 request_exists` |

On success: email manager receipt (#12) and internal request to **humancapital@castillians.com** (#13) — SD-3718. **Nothing is sent to the engineer and the engineer is not added to the bench.**

### `GET /api/manager/benches?active=true&mine=true` — options for the modal (name + client).
---

## Reference
- Jira: SD-3705 · Brief: PL-BE-10
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
