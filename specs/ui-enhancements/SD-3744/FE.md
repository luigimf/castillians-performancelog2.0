# SD-3744 — Manager dashboard: Technology Capacity Catalogue (FE)

Enhancement, Performance Log 2.0 (parent SD-3675). UI only, plus one side panel entry. Same functions and data as the current catalogue page.

## 1. Side panel
- Item **Capacity Catalogue**, directly **after Engineer Finder**, grid icon (four squares, one with a plus), same item style as the rest of the panel.
- Shown only when the signed-in manager has access (BE.md §1). Opens inside the dashboard shell: side panel beside it, item highlighted, no old menubar, no new tab.
- Manager welcome screen: card "Capacity Catalogue — Browse ready-to-go Virtual Benches managed by Castillians." (tile `#FFF1DE`, icon `#C98A2E`), only for managers with access.

## 2. Catalogue page (manager view)
| Part | Treatment |
|---|---|
| Header | "Technology Capacity Catalogue" Bricolage 700 42px; intro Montserrat 16px `gray-700`; bench type filter on the right (40px field trigger, 12px corners, 1px `#E5E5E5`, ink when open; panel 12px corners with All / Global / Data Regulated rows) |
| Cards | 2 columns (1 column ≤720px), white, 12px corners, 1px `#E5E5E5`, padding 24px. Vendor logo + name (Montserrat 600 13px caps `#4D4D4D`), bench type tag right; title Bricolage 700 28px; skills = design-system SkillTag; avatars + "n engineers available · n recommended" (Montserrat 500 13px `#787878`); divider `#EDEDED`; "What it delivers" label 12px caps `#787878`, bullets 14px; Outcome panel `#F6FFFA`, 12px corners, 1px `#C6F2D6` |
| Buttons | **View V Bench** tertiary 35px (white, 1px ink, 12px corners, Bricolage 600 15px) |
| Bench-type filter | 40px trigger; panel 300px, rows 12px 14px, 28px tiles, title Bricolage 600 15px, description Montserrat 12px `#787878` |
| Engineer cards | The **latest engineer card** (same as Engineer Finder, UI-STANDARD §9.1): avatar + vetted badge, name + Trust Rating (star), chips Available · Castillian · Seniority · AI Ready · Based in + UTC · Working from Anywhere, top technical skills with star averages + "+n more", **View Profile** primary 40px |
| Bench page | Back link; head card (logo, vendor, type, title 42px); section cards 12px corners, 1px `#E5E5E5`, section icons 40px, titles 22px; Monthly Engineering Hours slider unchanged (client currency); Engineers: **Available / Recommended** as the design-system segmented control; engineer profiles unchanged |
| Enquire about this V Bench | tertiary 35px, unchanged flow; capacity = design-system Dropdown, Preferred start = design-system DatePicker |

Every dropdown is the design-system Dropdown. Fields 40px.

## 3. Prototype

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
Manager Dashboard → signed in as **Rachel Ortiz** (Amazon) → **Capacity Catalogue**. Signed in as **Sinead Doyle** (Insight, no access): no item. Page file: `Engine V2 - Capacity Catalogue.dc.html` (also the Internal view in Engine V3).

## Change log
- **2026-12-17:** Engineer cards = latest Engineer Finder card; neater bench-type menu; enquiry uses the DS Dropdown and DatePicker.
- **2026-12-17:** Created.
