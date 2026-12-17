# FE — Manager: Performance page — engineer list and pending reviews

Angular handoff for **SD-3699**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Page
One container for header + list. Tabs **Engineers · Analytics** at the top of the page. Side panel: Performance · Virtual Benches · Engineer Finder · (Admins) Organisation · Subscriptions; avatar + full name; Log out.

## 2. Filters
Search · Virtual Bench dropdown (`Client • Bench`) · Sort (A–Z default · Highest rated · Lowest rated) · `Approval required only (n)` toggle (40px field style, amber when on; off by default). On = only engineers with a review awaiting **this** manager's approval; n counts them.

## 3. Engineer card
- Header: avatar, name + ★, ↗, chip row (as engineer card).
- **Awaiting your approval** group pinned at top (pin icon, yellow-ringed cards).
- Pending review card (one per pending review): client tile + Client / bench with bench rating under the bench name (figure only: "Bench rating 4.2", PL-FE-03) · the review's pills + score · low / declining / improving chips · last line `Submitted by <who> · <date>` · `View & Approve Review` (full width on mobile). **Horizontal layout when there is only one card.**
- Nothing pending: one card per visible bench — client, bench, bench rating, `Based on n reviews`.
- `Create Review` disabled with tooltip when not allowed (not hidden). Viewers: hidden.

## 4. Pagination
`Showing x–y of n engineers` + chevrons; centred and stacked ≤640.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager → Performance (Rachel Ortiz) | pinned group, pending cards, horizontal single card |
| James Whitmore | bench cards, empty copy |
| ≤640 | full-width approve button, centred pager |
| Approval required only | toggle on → only engineers awaiting this manager; count matches |
---

## Reference
- Jira: SD-3699 · Brief: PL-FE-01, PL-FE-03, PL-FE-05
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** `Approval required only` toggle added to the Manager filters (prototype updated to match Jira and the handoff log).
- **2026-12-12:** Bench rating on cards is the figure only (PL-FE-03).
- **2026-12-11:** Rewritten to full depth.
