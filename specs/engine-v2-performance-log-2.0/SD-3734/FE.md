# FE — Engineer: Welcome screen

Angular handoff for **SD-3734**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What
The page an engineer lands on after log in (today `castillians.com/engineer-dashboard/welcome`) is rebuilt **inside the new Engineer dashboard shell** (side panel beside it, no old navbar / menubar). Same route; it remains the post-login landing page.

## 2. Header
- `Welcome back, <first name>` (no account eyebrow above it) (Bricolage 700, 52px).
- No avatar and no "Open to work" status on this page.
- Right: **Vetted** card (#EAF4FE, 1px #BFDDFB, badge + VETTED, button **What it means** → Vetted modal) and **Castillian** card (#DADADA, CASTILLIAN, button **Learn More** → Castillian modal). Compact: column 236px wide (min 220px), 8px apart; each card 8px / 14px padding, label Bricolage 700 13px, 18px badge, 32px button (13px text). Buttons 35px tertiary. Show / grey them per the engineer's status exactly as the live page does.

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

## 4. Modals (redesigned to the design system)
White, 12px corners, 1px #E5E5E5 + soft shadow, max 820px, 48/40px padding, centred text, 35px square close (×), scrim closes.
- **Vetted:** Vetted chip · "Well done! You're part of our vetted network." · body copy as live · three points with 56px tinted circle icons (Reviewed by past managers or clients · Proven track record on hard and soft skills · Top 5% of specialists in our network) · **Back to page** (40px secondary, closes).
- **Castillian:** overlapping avatars of Castillians · eyebrow BECOME A CASTILLIAN · "Join the elite of the network and accelerate to interviews" · three points (Reach our benchmark · Become a Castillian · Top projects that pay, copy as live) · **Become a Castillian** (40px primary) → existing Castillian application flow.

## 5. Responsive
Header wraps (status cards drop below the name), card grid reflows with the panel open / closed; modals fit the screen with 24px margin and scroll inside.

## 6. Prototype parity
| Open | Compare |
|---|---|
| Engineer Dashboard → Signed in as → **Welcome screen · after log in** | header, status cards, seven cards |
| What it means / Learn More | the two modals |
| Each card | opens its page inside the shell (CV Summary = empty page with DEV note) |
---

## Reference
- Jira: SD-3734 · Related: SD-3707, SD-3732
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Engineer Dashboard

## Change log
- **2026-12-15:** Created.
