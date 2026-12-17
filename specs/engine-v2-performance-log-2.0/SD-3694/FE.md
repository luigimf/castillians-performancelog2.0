# FE — Internal: Performance → Alerts tab

Angular handoff for **SD-3694**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Filters
- Row 1: segmented tabs **All · Client check-ins · Reviews · Manager approvals · Trends**, each with its icon; a tab with no alerts is hidden (All always shows). ≤760 → dropdown.
- Row 2: search `Search engineer, client or bench` filling the row — a **categorised dropdown** (Engineers / Clients / Virtual Benches); picking one filters to that entity and shows it as a chip in the field. Right side: **Received** dropdown (`Received today` · `Received this week` · `All time`, default All time) · **Show dismissed (n)** toggle · **Dismiss all** (confirm popover: "Dismiss all n alerts in this view? You can restore them from Show dismissed.") — becomes **Restore all** when Show dismissed is on · info tooltip ("What raises an alert").
- No Unread-only toggle on this tab.

## 2. Sections
`Pinned` / `Other` headers: 13px, 16px pin icon, 14 × 30px padding.

## 3. Alert row (same layout as Inbox, SD-3691)
- 40px avatar centred on the name line; avatar + name → engineer hover card; name 17px / 700 + ★ + ↗.
- Kind chip (labels in SD-3683 FE) + time chip (white, 1px `#E5E5E5`, 22px, 11px / 600).
- Bench name leads the next line; then engineer and the flagged skill on its own line. **No bench rating, no client avatar on the third line.**
- Title that opens with a manager's name: name dark 600, dotted underline → manager hover card.
- Client check-in alerts: own pulse icon tile in the rating colour; title `<Manager> marked <Bench> as <rating>`; chip = the rating; detail table Rating · Previous rating · Week · Capacity used · Engineers. The alert's Action / Edit action is its only button (no View client).
- Vertical rhythm per prototype (title +9px, client line +11px, See more +15px).
- CTAs (35px): `Action` / `Edit action` · `Send reminder` (Review pending approval only; becomes the receipt once sent) · pin · dismiss (restore when Show dismissed is on).
- **See more** in batches of 10.
- Read / pin / dismiss are shared across the internal team (SD-3683 BE §2).
- Read state: unread dot; opening / acting marks read.

## 4. Breakpoints
| Width | CTAs |
|---|---|
| > 1100 | right of the alert |
| ≤ 1100 | own line under the alert, left-aligned with the text |
| ≤ 640 | flush left. Subject (engineer or client name) 17px, always on the same line as the avatar (long names wrap beside it); engineer and client avatars both 36px; divider between alerts 1px `#E5E5E5` so each alert reads as its own block. Padding 20px top and bottom (avatar not pulled up); 10px between lines; CTAs 14px below. Order: status + time chips on top → avatar with the name centred beside it → title → Client • Bench → See more → expanded details (under See more) → CTAs |

Card padding matches the Engineers tab.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Alerts, every tab | chip copy / colour, row rhythm |
| a check-in alert | icon tile, table, View client deep link |
| an approval alert | Send reminder, Action |
| 1100 / 640 | CTA placement |
---

## Reference
- Jira: SD-3694 · Brief: PL-FE-01, PL-FE-02, PL-FE-04
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-15:** Mobile (≤ 640): engineer and client avatars both 36px; name 17px and always on the avatar's line.
- **2026-12-15:** Mobile (≤ 640): chips moved to the top; name centred with the avatar; See more now opens its details underneath it, not above.
- **2026-12-15:** Mobile (≤ 640): equal 20px top and bottom padding; tighter spacing between the lines of each alert.
- **2026-12-15:** Mobile (≤ 640): subject name larger (19px) and a clearer divider between alerts, so each alert is easy to tell apart.
- **2026-12-12:** Checked against the prototype: tab order and names, categorised search, Received dropdown, Show dismissed / Restore all, no Unread-only, check-in alert has no View client, See more ×10, shared state.
- **2026-12-11:** Rewritten to full depth.
