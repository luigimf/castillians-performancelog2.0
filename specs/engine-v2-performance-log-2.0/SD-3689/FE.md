# FE — Internal: Clients tab — overview and client list

Angular handoff for **SD-3689**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Overview card
- Active clients figure with a **bar split by attention level** (red / amber / green segments, legend).
- Client type mix, total engineers.
- **Month average** and **Quarter average** in the same format: figure + difference vs previous (red when down); chip tooltip gives the whole-number % (`+3% on last month`), per PL-BE-07b. Label states it is across all clients.
- **Rating by criteria** list: every 2.0 criterion and 1.0 skill, category as secondary text, **`RatingPills` + score** (these are bench-review figures across clients, not Trust Ratings — no stars on the Clients tab). Sorter **High → Low / Low → High**; text order fixed regardless of sort; internal scroll inside the card.

## 2. Views
Segmented: **All subscribed clients · Action Required · Top Performers · Previously subscribed** (≤760 dropdown). Pagination **6 per page**, Page N of M with 35px chevrons, centred ≤640.

## 3. Client card (collapsed)
Rounded-square client tile, name, type chip, rating, attention chip, counts. Expand → SD-3690.

## 4. States
Empty view: copy from prototype per view. Loading: 6 skeleton cards.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → Clients | overview bar colours, month / quarter format, criteria sorter + scroll |
| each view | ordering, 6 per page |
| ≤760 / ≤640 | dropdown views, stacked overview |
---

## Reference
- Jira: SD-3689 · Brief: PL-FE-01, PL-FE-02, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Overview change tooltips and the client graph chips defined by PL-BE-07b.
- **2026-12-11:** Rewritten to full depth.
