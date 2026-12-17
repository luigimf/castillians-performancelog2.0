# BE — Internal: Clients tab — client card, graph and flagged engineers

Backend handoff for **SD-3690**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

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
- Drivers ("Why") = criteria declining (latest vs previous review) or rated 1–2 on consecutive reviews, per active bench, grouped by criterion, most engineers first. Top Performers clients show improving criteria instead. Empty copy: "No engineer on this client has a declining or low criterion on their latest review." / "No reviews have been approved on this client's benches yet."
- Response column = owners and status of the client's active CX actions.
- Action → SD-3684 create (prefilled); Review → opens the review.
---

## Reference
- Jira: SD-3690 · Brief: PL-BE-10, PL-FE-01, PL-FE-02
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Drivers definition corrected to the prototype.
- **2026-12-11:** Rewritten to full depth.
