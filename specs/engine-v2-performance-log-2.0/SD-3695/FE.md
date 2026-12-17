# FE — Internal: Performance → Actions tab

Angular handoff for **SD-3695**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Filter card — two halves
- **SEARCH** half: Engineer · Client · Virtual Bench search fields (small uppercase titles), fields fill their row.
- **FILTER** half: Type (multi-select with Jira-style icons, `All` ticked by default) · Owner (multi-select, `All owners` default) · Status (multi-select: Open · In progress · Resolved / closed, each with its count; default Open + In progress) · Sort by (Created · Priority · Status; default Created) — two rows of two, fields fill width.
- Inside the card under Status / Sort by, aligned with the Virtual Bench field: `Create action` (40px primary) · `Mark all as resolved` (confirm) · info tooltip.
- Dividers respect the card padding (never edge to edge). **Container height does not change when filters change** (no jitter).

## 2. Row
- Type chip (white) + title on one line; long titles wrap.
- Engineer: avatar, name, ★, hover card, ↗; bench name on a new line. Check-in rows show bench + client instead.
- Client tile + Client • Bench · manager (20px avatar + name, hover card) · owner · priority · status dropdown · issue chip (the flagged value). Actions have no due date.
- Description, Outcome chip (derived: Improved / No change / Declined / Awaiting next review / Awaiting approval / Approved / Disregarded) and last activity ("Moved to In progress · 20 Nov 2026").
- Disregarded rows collapse to one line with Restore for 7 days.
- **See more** in batches of 10.

## 3. Breakpoints
| Width | Layout |
|---|---|
| > 1100 | table with column headers |
| ≤ 1100 | headers hidden, cells labelled inline; chip + title + Client • Bench + manager on one centred row; Issue under Owner, Outcome under Priority |
| ≤ 640 | action title on its own line under the type chip, Bricolage 700 18px; two columns; buttons full width; chevron → full-width `See more / See less` + chevron; Create action / Mark all as resolved left-aligned |

## 4. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Actions | two-half filter card, uppercase titles, buttons placement |
| Type multi-select | icons, All default |
| 1100 / 640 | row layouts above |
---

## Reference
- Jira: SD-3695 · Brief: PL-FE-01, PL-FE-02, PL-FE-04
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-15:** Mobile (≤ 640): action title moved to its own line under the type chip and set larger (18px) so it stands out.
- **2026-12-12:** Row: due date removed (actions have none) and "Issue / Outcome" inputs replaced by the issue chip; Outcome is derived (SD-3684).
- **2026-12-12:** Checked against the prototype: filter options and defaults, sort options, derived outcome, disregarded rows, See more ×10.
- **2026-12-11:** Rewritten to full depth.
