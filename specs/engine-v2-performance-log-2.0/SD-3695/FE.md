# FE — Internal: Performance → Actions tab

Angular handoff for **SD-3695**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Filter card — two halves
- **SEARCH** half: Engineer · Client · Virtual Bench search fields (small uppercase titles), fields fill their row.
- **FILTER** half: Type (multi-select with Jira-style icons, `All` option, default All) · Owner (default All) · Status · Sort by — two rows of two, fields fill width.
- Inside the card under Status / Sort by, aligned with the Virtual Bench field: `Create action` (40px primary) · `Mark all as resolved` (confirm) · info tooltip.
- Dividers respect the card padding (never edge to edge). **Container height does not change when filters change** (no jitter).

## 2. Row
- Type chip (white) + title on one line; long titles wrap.
- Engineer: avatar, name, ★, hover card, ↗; bench name on a new line. Check-in rows show bench + client instead.
- Client tile + Client • Bench · manager (20px avatar + name, hover card) · owner · priority · due date (`18 Sep 2026`) · status dropdown · Issue / Outcome.
- Chevron expands Issue / Outcome detail.

## 3. Breakpoints
| Width | Layout |
|---|---|
| > 1100 | table with column headers |
| ≤ 1100 | headers hidden, cells labelled inline; chip + title + Client • Bench + manager on one centred row; Issue under Owner, Outcome under Priority |
| ≤ 640 | two columns; buttons full width; chevron → full-width `See more / See less` + chevron; Create action / Mark all as resolved left-aligned |

## 4. Prototype parity
| Open | Compare |
|---|---|
| Actions | two-half filter card, uppercase titles, buttons placement |
| Type multi-select | icons, All default |
| 1100 / 640 | row layouts above |
---

## Reference
- Jira: SD-3695 · Brief: PL-FE-01, PL-FE-02, PL-FE-04
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
