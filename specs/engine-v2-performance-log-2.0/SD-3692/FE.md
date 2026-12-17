# FE — Internal: Engineers tab — Performance Log

Angular handoff for **SD-3692**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Filters
`Activated` (default) · `Non-Activated` · `All` segmented; `Approval required only` toggle (40px, amber on); search (name / email); Virtual Bench dropdown; sort. Toggling keeps the toggle in place on screen (no jump).

## 2. Engineer card
- Header: avatar centred with name + ★; name → hover card; ↗ → profile in new tab. **No email.**
- `Submit Review` (35px) — **not rendered** for non-activated engineers. (The Manager dashboard label is `Create Review`.)
- **Latest Performance Scores**: up to 3 review cards per row, wrapping: client tile + **client (bold) over bench**, date top right, manager avatar + name, review pills + score.
- **Pending approval** box (yellow ring): one row per pending review — client tile + Client • Bench | manager avatar, name · `Sent <date>` — with `Approve`, `Send reminder` (disabled 24h with tooltip) and `Withdraw` (SD-3696).

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineers → Performance Log | three sorters, toggle position stable |
| Non-Activated | no Submit Review |
| a card with pending reviews | one row per pending review, three buttons |
| ≤760 / ≤640 | cards stack, review cards 1 per row |
---

## Reference
- Jira: SD-3692 · Brief: PL-FE-01, PL-FE-03, PL-FE-04
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Card button is `Submit Review` on the Internal dashboard (prototype; Jira updated).
- **2026-12-11:** Rewritten to full depth.
