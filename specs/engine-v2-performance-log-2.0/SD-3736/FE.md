# FE — Internal: Welcome screen

Angular handoff for **SD-3736**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What
New post-login landing page for the Castillians team, **inside the Internal dashboard shell** (side panel beside it, no old menubar). Same layout and card style as the Engineer and Manager Welcome screens (SD-3734, SD-3735).

## 2. Header
`Welcome back, <first name>` (Bricolage 700, 52px). Nothing else.

## 3. Cards
One card per side panel item, in **side panel order**, Admin last. Icons are the side panel icons; tinted tiles.

| Card | Icon | Tile / icon | Copy | Opens (inside the shell) |
|---|---|---|---|---|
| Performance | performance | #EFEDFB / #7462D6 | "Review, approve and track engineer performance across every client." | Performance |
| Manage V Benches | benches | #FAF3CF / #9C8A2E | "Set up and manage clients' Virtual Benches." | Manage V Benches (SD-3688) |
| Channel & Billing | channels | #E8F1FD / #3B7DD8 | "Manage channels, client billing and engineer invoicing." | Channel & Billing |
| Engagements | engagements | #F2F6D9 / #A3B83A | "Track engineer engagements across clients." | Engagements |
| Vetting | vetting | #E5F4E2 / #4E9A45 | "Vet new skills and reviews from engineers." | Vetting (SD-3738) |
| Managers & Clients | people | #FCEBF2 / #D0558A | "Manage client accounts and their managers." | Managers & Clients (SD-3739) |
| Admin | admin | #E4F6F5 / #45BFBA | "Platform settings and admin tools." | Admin |

Card style and grid exactly as SD-3734 §3: 20px padding, 40px tile (20px icon), title 17px, text 15px; max 3 columns (min 240px, drops to 2 / 1 when narrow), 16px gap, all cards the same height.

**DEV: card links.** Each card links to its page. The page opens in the same screen, inside the new shell: side panel beside it (same open / closed state), the matching panel item highlighted, no old menubar and no new tab.

## 4. Responsive
Card grid reflows with the panel open / closed; top bar + drawer at ≤1024px as the rest of the shell.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal Dashboard → Signed in as → **Welcome screen · after log in** | header, seven cards |
| Each card | opens its page inside the shell |

---

## Reference
- Jira: SD-3736 · Related: SD-3688, SD-3719, SD-3734, SD-3735
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Internal Dashboard

## Change log
- **2026-12-15:** Created.
