# FE — Manager: Welcome screen

Angular handoff for **SD-3735**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What
The page a client manager lands on after log in is rebuilt **inside the new Manager dashboard shell** (side panel beside it, no old menubar; cobranded accounts get their side panel branding and short footer, SD-3733). Same route; remains the post-login landing page.

## 2. Header
`Welcome back, <first name>`, no account eyebrow (as the Engineer Welcome screen, SD-3734).

## 3. Cards
Icons are the **side panel icons**; tiles keep the live page's colour coding.

| Card | Icon | Tile / icon | Opens (inside the shell) | Who |
|---|---|---|---|---|
| Performance | performance | #EFEDFB / #7462D6 | Performance | all |
| Virtual Benches *(was "V Benches")* | benches | #FAF3CF / #9C8A2E | Virtual Benches | all |
| Engineer Finder | finder | #F7E1D9 / #C95F3A | Engineer Finder | all |
| Subscriptions *(new)* | channels | #E8F1FD / #3B7DD8 | Subscriptions | client Admins |
| Organisation *(new)* | people | #FCEBF2 / #D0558A | Organisation | client Admins |
| Manager Profile | person | #E4F6F5 / #45BFBA | My profile (SD-3706) | all |

Cards follow the **side panel order**, then Manager Profile. **No Brand Profile card**: we no longer offer it. Card styling and grid as SD-3734 §3 (max 3 columns, equal heights). Grid reflows with the panel open / closed.

Card copy (body text): Performance "Rate and track the progress of engineers on your Virtual Benches." · Virtual Benches "View your ongoing benches of engineering capacity." · Engineer Finder "Proactively search through our vetted engineering network."

**DEV: card links.** Each card links to its page. The page opens in the same screen, inside the new shell: side panel beside it (same open / closed state), the matching panel item highlighted, no old menubar and no new tab.

## 4. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager Dashboard → Signed in as → **Welcome screen · after log in** | header + cards (Rachel Ortiz = Admin: 6 cards) |
---

## Reference
- Jira: SD-3735 · Related: SD-3699, SD-3733, SD-3734

## Change log
- **2026-12-15:** Created.
