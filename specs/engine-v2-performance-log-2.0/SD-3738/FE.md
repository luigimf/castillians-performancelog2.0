# FE — Internal: Vetting (redesign)

Angular handoff for **SD-3738**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What
The Vetting page (`/admin/vetting`) redesigned to the design system, **inside the Internal shell**. **Functions unchanged:** skills that engineers add are reviewed here and each one is added to the platform skill library or ignored, in bulk; a skill can be reworded before it is added. Same data handling as today.

## 2. Layout
- Heading **Vetting** (42px) · "Vet skills to add to our platform's database, and reviews obtained by engineers."
- Tabs **Skills** · **Reviews** (page tab style).
- **Skills** card:
  - Filter: one **segmented control** (same as Manager → Clients tabs: grey `#F4F4F2` track, 4px padding, 10px corners; active segment white with 1px `#DCDCDC` inset + soft shadow, 36px, Bricolage 500 15px): **All (n)** · **New (n)** (blue dot) · **Previously ignored (n)** (red dot). Right: **View platform skills**.
  - Search "Search skills".
  - Line "Click a name to reword it before adding. Newest first." with **Add all shown** · **Ignore all shown** (apply to the rows currently shown).
  - Rows (newest first): editable name (looks like text; border on hover / focus) · status pill (**New** blue, **Previously ignored** red) · segmented **Add** / **Ignore** (click again to undo). Row tints green when Add, red when Ignore.
  - **Show more (n remaining)**, 12 at a time.
  - Sticky footer (keeps the card's 1px `#E5E5E5` outline on its sides and bottom): summary ("3 to add · 2 to ignore", or "Choose Add or Ignore for each skill, then submit.") · **Clear** · **Submit** (disabled until there is a decision).
- **Reviews** tab: nothing yet. A card: **"This section is coming soon"** (Bricolage 700, 30px) · "Here you’ll be able to view and action reviews obtained by engineers."

## 3. Rules
- **Duplicate check** (as today's "Skill name already exists"): a name that matches a platform skill or another row (case-insensitive) shows an inline error under the name ("“Java” is already a platform skill.") and **Add is disabled** for that row; Ignore stays available. Empty name: "Enter a skill name."
- **Submit** applies every decision: added skills join the platform library (with the reworded name), ignored skills leave the list (they come back as Previously ignored if submitted again). Toast: "2 skills added to the platform · 1 ignored".
- **View platform skills** opens a modal: count, search, alphabetical list.

## 4. Responsive
Rows wrap: name on top, pill and Add / Ignore below on narrow widths. Footer stays visible at the bottom of the card.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal Dashboard → **Vetting** | chips, search, rows, bulk buttons, footer |
| Rename a row to "Java" | inline duplicate error, Add disabled |
| View platform skills | modal with search |

---

## Reference
- Jira: SD-3738 · Related: SD-3688, SD-3736, SD-3737
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Internal Dashboard → Vetting

## Change log
- **2026-12-16:** Filter chips replaced by a segmented control (as the Clients tabs); sticky footer keeps the card outline. Epic SD-3741.
- **2026-12-15:** Add a skill removed; Reviews tab shows a "coming soon" card.
- **2026-12-15:** Created.
