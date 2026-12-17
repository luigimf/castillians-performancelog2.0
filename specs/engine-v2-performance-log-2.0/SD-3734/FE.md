# FE — Engineer: Welcome screen

Angular handoff for **SD-3734**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What
The page an engineer lands on after log in (today `castillians.com/engineer-dashboard/welcome`) is rebuilt **inside the new Engineer dashboard shell** (side panel beside it, no old navbar / menubar). Same route; it remains the post-login landing page.

## 2. Header
- `Welcome back, <first name>` (no account eyebrow above it) (Bricolage 700, 52px).
- No avatar and no "Open to work" status on this page.
- No Vetted or Castillian status cards, and no Vetted / Castillian modals (removed 15 Dec).

## 3. Cards (one grid: max 3 columns, min 240px each so it drops to 2 / 1 when narrow; 16px gap; all rows the same height)
Cards follow the **side panel order** (Work Log, Invoices, Performance, Specialist Work, Work Tracker), then CV Summary and Profile.
Icons are the **side panel icons** (20px line icons at 32px); tiles keep the live page's colour coding.

| Card | Icon | Tile / icon | Opens (inside the shell) |
|---|---|---|---|
| Work Log *(new)* | worklog | #E8F1FD / #3B7DD8 | Work Log |
| Invoices *(new)* | invoice | #FCEBF2 / #D0558A | Invoices |
| Performance | performance | #EFEDFB / #7462D6 | Performance |
| Specialist Work *(new)* | specialist | #E5F4E2 / #4E9A45 | Specialist Work (SD-3732) |
| Work Tracker *(was "My Work")* | engagements | #F2F6D9 / #A3B83A | Work Tracker |
| My CV Summary | CV (doc + person, same line style) | #FCF0E4 / #E59B45 | existing CV Summary page, inside the shell |
| My Profile | person (same line style) | #E4F6F5 / #45BFBA | My Profile (SD-3732) |

Card: white, 1px #E5E5E5, 12px corners, 20px padding, 40px tile (8px corners, 20px icon), title Bricolage 700 17px (12px below the tile), text 15px #525252 (4px below the title), subtle hover. 

Card copy (body text): Work Log "Log the hours you work on each Virtual Bench you service." · Invoices "View and download the invoices generated from your approved work logs." · Performance "View your performance on the Virtual Benches you service and request professional references." · Specialist Work "Browse specialist work that matches your skills and apply." · Work Tracker "View your saved work and the work you've applied for." (no matches) · My CV Summary and My Profile as live.

**DEV: card links.** Each card links to its page. The page opens in the same screen, inside the new shell: side panel beside it (same open / closed state), the matching panel item highlighted, no old navbar / menubar and no new tab.

## 4. Responsive
Card grid reflows with the panel open / closed.

## 6. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineer Dashboard → Signed in as → **Welcome screen · after log in** | header, seven cards |
| Each card | opens its page inside the shell (CV Summary = empty page with DEV note) |
---

## Reference
- Jira: SD-3734 · Related: SD-3707, SD-3732
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Engineer Dashboard

## Change log
- **2026-12-15:** Created.
- **2026-12-15:** Vetted and Castillian cards and their modals removed.
