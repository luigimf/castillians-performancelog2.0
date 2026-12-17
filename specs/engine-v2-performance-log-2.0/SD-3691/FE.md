# FE — Internal: Engineers tab — Inbox

Angular handoff for **SD-3691**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Filters
- Event dropdown first: `All reviews` (default) · `Submitted by manager` · `Approved by manager` · `Approved by CX team`, each with its count.
- Search (engineer, client, bench) · `Unread only` toggle (40px field style; amber when on) · `Mark all as read` (confirm modal).
- Fields fill width ≤640.

## 2. Row
- 40px avatar vertically centred on the name line; avatar and name open the engineer hover card (PL-FE-04); name + ★ + ↗ (opens profile, new tab) + unread dot.
- **Review card** full row width under the name line:
  - Row 1 (one line, no wrap): client tile 32px + client / bench with **bench rating under the bench name (figure only: "Bench rating 4.2", PL-FE-03)** · manager 22px avatar + name (manager hover card) · date · event chip · review pills + score + change chip (`+5%`, tooltip `Change from the previous review on this bench`). 1px `#E5E5E5` dividers between groups.
  - Row 2 under a 1px divider: low / declining / improving flag chips.
  - Card padding 16 × 18px.
- `Mark as read` / `Mark as unread` 35px.
- When the **row's own width < 520px** (container query): row 1 becomes two lines, dividers hidden.
- Arrow pager under the list: `Showing x–y of n` + 40px previous / `Page N of M` / 40px next (UI-STANDARD §2.6), **6 per page**.

## 3. States
Empty: `No reviews yet` / `No unread reviews` per filter (prototype copy). Loading: 3 skeleton rows.

## 4. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → Engineers → Inbox | row layout, chip after manager, change chip, dividers |
| narrow the window until a row < 520px | two-line strip, no dividers |
| Unread only / Mark all as read | counts update, confirm modal |
---

## Reference
- Jira: SD-3691 · Brief: PL-FE-01, PL-FE-03, PL-FE-04
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Pagination corrected to the prototype: 6 per page, arrow pager.
- **2026-12-12:** Bench rating on cards is the figure only (PL-FE-03).
- **2026-12-11:** Rewritten to full depth.
