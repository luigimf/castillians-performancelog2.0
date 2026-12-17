# FE — Internal: Clients tab — client card, graph and flagged engineers

Angular handoff for **SD-3690**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Expanded card
- **Bench selector**: responsive search dropdown (client tiles). `All Virtual Benches` default.
- Graph per SD-3686 FE; with a bench selected, one row per engineer below (avatar, name + ★, bench pills + score) updating to the hovered / locked point.
- **Flagged rows**, column titles **Bench · Engineer · Criteria** (uppercase small titles):
  - Bench name leads (takes the width it needs).
  - Engineer: avatar + name (profile hover card) + ★ + bench pills.
  - Criterion name with the chip **on the same line** (e.g. `Recurring low`, tooltip `Rated 1–2 for 2 months running`).
  - Issued date + action status chip + **Action / Ignore / Review** on one line (35px).

## 2. Breakpoints
| Width | Layout |
|---|---|
| > 1000 | one row |
| ≤ 1000 | Bench / Engineer / Criteria full width; Issued + status + buttons on a row below |
| ≤ 560 | buttons on their own row |

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Clients → expand a client | bench selector, locking graph, engineer rows |
| flagged rows | titles, chip on criterion line, buttons, at 1100 / 1000 / 560 |
---

## Reference
- Jira: SD-3690 · Brief: PL-FE-01, PL-FE-02, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
