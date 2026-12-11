# BE — Internal: Clients tab — client card, graph and flagged engineers

Backend handoff for **SD-3690**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Endpoints
### `GET /api/internal/pl2/clients/{id}`
Benches (`id, name, rating, engineerCount, ended`), series via SD-3686 (`scope=client` or `bench`), and **drivers**:
```json
"drivers": [ { "alertId": "a-1", "bench": { "id": "b-1", "name": "AWS" },
  "engineer": { "id": "e-1", "name": "Aham Dean", "trustRating": 4.2, "benchRating": { "score": 3.4, "band": 3 } },
  "criterion": { "label": "Communication", "secondary": "Core Capability", "value": 2, "band": 2 },
  "chip": { "label": "Recurring low", "tooltip": "Rated 1–2 for 2 months running", "tone": "red" },
  "issuedAt": "2026-11-18", "action": { "id": "ac-1", "status": "open" } } ]
```
### `POST /api/internal/pl2/alerts/{alertId}/ignore` — dismisses the driver for everyone (driver-level, not per user).

## 2. Rules
- Drivers = open low / recurring / declining alerts on the client (SD-3683), newest first.
- Action → SD-3684 create (prefilled); Review → opens the review.
---

## Reference
- Jira: SD-3690 · Brief: PL-BE-10, PL-FE-01, PL-FE-02
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
