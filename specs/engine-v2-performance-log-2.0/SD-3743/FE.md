# FE — Engineer: Work Tracker redesign (UI only)

Angular handoff for **SD-3743** · Epic SD-3741 (existing page redesigns, UI only).

> **UI treatment only.** The existing My Work page (/engineer-dashboard/my-work): Saved and Applied lists, counts, unsave, open work, Search Work — all as today.

## 1. Page (inside the Engineer shell, SD-3732; **Work Tracker** active)
| Block | Spec |
|---|---|
| Header | "Work Tracker" Bricolage 700 42px · "The work you've saved and applied for." Montserrat 16px `gray-700`; **Search Work** primary 40px with search icon, right-aligned → Specialist Work list |
| Tabs | design-system page tabs (as Vetting): **Saved (n)** · **Applied (n)**; Grid / Rows toggle on the right (same as SD-3742, shared choice) |
| Grid | the SD-3742 work card; 3 / 2 / 1 columns (≤1100 / ≤640) |
| Saved card | bookmark filled; tap = unsave (card leaves the list, count updates) |
| Applied card | "Applied" chip (`#EAF2FD`, border `#C9DDF7`, text `#1F5FAF`, tick) in place of the bookmark |
| Card click | opens the work description (SD-3742) with **Specialist Work** active in the panel |
| Empty | card: "No saved work yet" / "No applications yet" + short line + **Search Work** |

## 2. Loading
SD-3737 skin: title + button, two tabs, 3 card skeletons.

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineer → Work Tracker | header, tabs, cards (Saved / Applied) |
| open a card | lands on the work description |

## Change log
- **2026-12-16:** Grid / Rows toggle (as SD-3742).
- **2026-12-16:** Created (redesign of the existing page, UI only).
