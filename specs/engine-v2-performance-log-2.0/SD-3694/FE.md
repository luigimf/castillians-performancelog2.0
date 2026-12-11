# FE — Internal: Performance → Alerts tab

Angular handoff for **SD-3694**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Filters
- Row 1: type tabs **All · Reviews · Manager approvals · Trends · Client check-ins** with counts (≤760 dropdown).
- Row 2: search (engineer, client, bench) filling the row; right side: `When` dropdown · `Show dismissed` toggle · `Dismiss all` (confirm) · info tooltip.

## 2. Sections
`Pinned` / `Other` headers: 13px, 16px pin icon, 14 × 30px padding.

## 3. Alert row (same layout as Inbox, SD-3691)
- 40px avatar centred on the name line; avatar + name → engineer hover card; name 17px / 700 + ★ + ↗.
- Kind chip (SD-3683 FE) + time chip (white, 1px `#E5E5E5`, 22px, 11px / 600).
- Bench name leads the next line; then engineer and the flagged skill on its own line. **No bench rating, no client avatar on the third line.**
- Title that opens with a manager's name: name dark 600, dotted underline → manager hover card.
- Client check-in alerts: own icon tile in the check-in colour; title `<Manager> marked <Bench> as immediate action` (or the rating); chip `Immediate action`.
- Vertical rhythm per prototype (title +9px, client line +11px, See more +15px).
- CTAs (35px): `Action` / `Edit action` · `Send reminder` (approval alerts) · `View client` (check-ins) · pin · dismiss.
- Read state: unread dot; opening / acting marks read.

## 4. Breakpoints
| Width | CTAs |
|---|---|
| > 1100 | right of the alert |
| ≤ 1100 | own line under the alert, left-aligned with the text |
| ≤ 640 | flush left |

Card padding matches the Engineers tab.

## 5. Prototype parity
| Open | Compare |
|---|---|
| Alerts, every tab | chip copy / colour, row rhythm |
| a check-in alert | icon tile, table, View client deep link |
| an approval alert | Send reminder, Action |
| 1100 / 640 | CTA placement |
---

## Reference
- Jira: SD-3694 · Brief: PL-FE-01, PL-FE-02, PL-FE-04
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
