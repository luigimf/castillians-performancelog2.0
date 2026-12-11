# BE — Internal: Clients tab — overview and client list

Backend handoff for **SD-3689**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Endpoints
### `GET /api/internal/pl2/clients/overview`
```json
{ "activeClients": 24,
  "attention": { "needsAttention": 5, "watch": 7, "onTrack": 12 },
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

## 2. Attention level
`needsAttention` if any open low / recurring / declining alert of band 1–2 on the client; `watch` if band 3; else `onTrack`. Computed server-side.

## 3. Test cases
1. Page 2 of `all` returns items 7–12.
2. Previously subscribed client never appears in other views.
3. Overview averages equal SD-3686 `all` series latest point.
---

## Reference
- Jira: SD-3689 · Brief: PL-BE-10, PL-FE-01, PL-FE-02
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
