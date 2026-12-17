# FE — All dashboards: loading skins (skeleton screens)

Angular handoff for **SD-3737**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What
A sleek, minimal loading skin on every page and data section of the Internal, Manager and Engineer dashboards, shown while content is still loading. No spinners for page or section loads.

## 2. When it shows
- Only if a load takes **more than 300ms**. Faster loads show content straight away (no flash).
- Once shown, keep it for **at least 400ms** so it never flickers.
- **Page level:** on opening a page, the content column shows the page skin. The side panel, top bar and footer stay visible and usable.
- **Section level:** each data section (card list, table, chart, stat tiles, review list, modal content) has its own skin and fills in as its own data arrives. Do not hold the whole page for the slowest section.
- Actions (Save, Approve, Send) keep their button-level busy state; they never trigger a page skin.

## 3. How it looks
- Blocks `#ECECEF` on the page grey `#F9F9FB`; cards stay white with the 1px `#EDEDED` edge.
- Radius: text lines 6px, headings 8px, icon tiles 8px, avatars round, chips and pills fully rounded.
- Motion: soft pulse, opacity 1 → 0.55 → 1 over 1.6s, ease-in-out. **Static** when the user has reduced motion on (`prefers-reduced-motion`).
- Each skin **mirrors the real layout**: same blocks, sizes and grid, so nothing jumps when content arrives (no layout shift).

**One skin per page, never a generic one.** Each skin is built from that page's own blocks, so a page of cards never shows a table skin and a table page never shows cards. Blocks: heading (+ subline, + button), tabs, filter chips, search / dropdown bar, table (header + rows), review cards, stat cards, welcome tiles, client rows, person rows, plan rows, chart card.

| Dashboard | Page | Skin blocks |
|---|---|---|
| Internal | Welcome | heading · 3-column tiles |
| Internal | Performance | heading · 4 tabs · panel: chips, search, client rows |
| Internal | Manage V Benches (V3: Subscriptions) | heading · filter bar · table (until rebuilt: match the existing page) |
| Internal | Managers & Clients | heading · 2 stat tiles · 2 tabs · panel: search, table |
| Internal | Channel & Billing | heading · search + button · stat cards grid |
| Internal | Engagements | heading · 2 tabs + button · 3 filters · table |
| Internal | Vetting | heading · 2 tabs · panel: chips + buttons, search, skill rows |
| Internal | Admin | heading + button · panel: search, person rows |
| Manager | Welcome | heading · 3-column tiles |
| Manager | Performance | heading · search · 3 filters · label · review cards |
| Manager | Virtual Benches | heading card · filter · bench stat cards grid |
| Manager | Engineer Finder | heading card · 2 filter panels · label · result card |
| Manager | Subscriptions | panel: title, client label, plan rows |
| Manager | Organisation | panel: title + button, client label, person rows |
| Manager | My profile | heading · panel: avatar, form fields |
| Engineer | Welcome | heading · 3-column tiles |
| Engineer | Work Log | heading · notice · bench tabs · overview card · 2 cards |
| Engineer | Invoices | heading · notice · period card |
| Engineer | Performance | heading + button · 3 tabs · profile card with chart |
| Engineer | Specialist Work, Work Tracker, My CV Summary | heading · filter bar · table (until rebuilt: match the existing page) |
| Engineer | My Profile | heading · panel: avatar, form fields |

**DEV:** any page added later gets its own skin from the same blocks, matching its layout.

## 4. Accessibility
- The loading region has `aria-busy="true"`; one polite status message "Loading" for screen readers. Focus is not moved.
- If a load fails, replace the skin with the page's error state and a **Retry** button; never leave a skin on screen indefinitely.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Top bar → **Loading skins** → pick a page | that page's skin (pages of the dashboard you are on) |
| Loading skins → **Simulate slow load: on**, then open any page | page skin for 1.2s on every page change (prototype only) |

---

## Reference
- Jira: SD-3737 · Related: SD-3707, SD-3719, SD-3734, SD-3735, SD-3736
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → top bar → Loading skins

## Change log
- **2026-12-15:** Created.
- **2026-12-15:** One skin per page (no generic skins); gallery previews each page.
