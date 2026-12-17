# SD-3744 — Manager dashboard: Technology Capacity Catalogue (BE)
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.


## 1. Access
- A manager sees the side panel item and can open the route when their client has **Catalogue access = Yes** and the manager is in **Managers with access** ("All managers" or selected), set in Internal → Managers & Clients → Manage client (SD-3739).
- Anyone else: item hidden; route returns `403`.
- Prototype data: Amazon and TD SYNNEX have access (all managers).

## 2. Data
- Benches: **Published** only, limited to the client's **Virtual Benches shown** ("All benches" or selected).
- Bench content (vendor, type, skills, what it delivers, outcome, engineers, rates) as today, from the internal catalogue.
- Subscription rate shown in the client's currency (existing behaviour).
- Enquire about this V Bench: existing endpoint and email, unchanged.

## Change log
- **2026-12-17:** Created.
