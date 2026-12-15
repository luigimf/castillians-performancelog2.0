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

| Skin | Used on | Blocks |
|---|---|---|
| Page · cards | Welcome screens, Performance, Virtual Benches, Engineer Finder, Subscriptions | heading 40px + subline, card grid (40px tile, title, two text lines), same grid as the page |
| Page · table | Engagements, Vetting, Managers & Clients, Invoices, Work Log, Admin and other lists | heading, filter bar, rows (avatar, text columns, status pill) |
| Section · chart | Analytics graphs | chips stay, plot area is one block |
| Section · stat tiles | ratings, Trust Rating, totals | label, value, chip; each tile on its own |

## 4. Accessibility
- The loading region has `aria-busy="true"`; one polite status message "Loading" for screen readers. Focus is not moved.
- If a load fails, replace the skin with the page's error state and a **Retry** button; never leave a skin on screen indefinitely.

## 5. Prototype parity
| Open | Compare |
|---|---|
| Top bar → **Loading skins** | all four skins |
| Loading skins → **Simulate slow load: on**, then open any page | page skin for 1.2s on every page change (prototype only) |

---

## Reference
- Jira: SD-3737 · Related: SD-3707, SD-3719, SD-3734, SD-3735, SD-3736
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → top bar → Loading skins

## Change log
- **2026-12-15:** Created.
