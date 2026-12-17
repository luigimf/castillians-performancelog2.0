# BE — Internal: Clients tab — overview and client list

Backend handoff for **SD-3689**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Endpoints
### `GET /api/internal/pl2/clients/overview`
```json
{ "activeClients": 24,
  "attention": { "critical": 2, "high": 3, "watch": 4, "stable": 15 },
  "clientTypes": [ { "type": "Root", "count": 9 }, { "type": "VAD", "count": 6 } ],
  "totalEngineers": 61,
  "monthAverage": { "score": 4.0, "band": 4, "previous": 3.9 },
  "quarterAverage": { "score": 3.9, "band": 4, "previous": 4.0 },
  "criteria": [ { "id": "…", "label": "Communication", "secondary": "Core Capability", "score": 3.6, "band": 4 } ] }
```
- Averages across **all subscribed clients** (SD-3686 definitions). `previous` for the difference figure; no %.
- `criteria` = every 2.0 criterion and 1.0 skill (clients' reviews only), server-sorted high → low; the client reverses for Low → High.

### `GET /api/internal/pl2/clients?view=all|action_required|top|previous&page=1`
- **pageSize 6.** `all` sorted needs-attention → excelling; `action_required` = clients with an open alert of band ≤3; `top` = clients with every bench ≥4.0; `previous` = every bench ended (read-only: `finalRating` = client value in the month the last bench ended, no alerts / actions).
- Item: `{ id, name, logoTile, type, attention, rating{score,band}, benches:[…], engineerCount, openActions, closedActions }`.

## 2. Severity (prototype `clientHealth`)

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
Client rating per month = average of the overall 2.0 score of every review approved for the client's benches that month; "All clients" weights each client by its engineer count.

| Severity | Rule |
|---|---|
| Critical | rating < 3.6, or down 0.4+ over 3 months |
| High | down 0.2+ over 3 months |
| Watch | down 0.1+ on the last month or over 3 months |
| (none) | stable or improving → Top Performers |

Action Required = any severity, sorted Critical → High → Watch, then steepest 3-month fall. Top Performers = no severity, sorted by current rating. Chips: Critical `#FDECEC` / `#C0362C` · High `#FFF1E0` / `#B4560B` · Watch `#FFF6D6` / `#7A5A00` · Top Performers `#EAF7EF` / `#1B7D44`. Overview bar colours: Critical `#E5281C` · High `#E8730C` · Watch `#F5D76E` · Stable `#E5E5E5`.

Engineers by attention level (overview): worst across active benches, latest vs previous review overall — Critical = below 3.0 or down 0.4+; High = down 0.2+; Watch = down at all.

## 3. Test cases
1. Page 2 of `all` returns items 7–12.
2. Previously subscribed client never appears in other views.
3. Overview averages equal SD-3686 `all` series latest point.
---

## Reference
- Jira: SD-3689 · Brief: PL-BE-10, PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Severity model corrected to the prototype (Critical / High / Watch from the client rating trend, not alerts).
- **2026-12-11:** Rewritten to full depth.
