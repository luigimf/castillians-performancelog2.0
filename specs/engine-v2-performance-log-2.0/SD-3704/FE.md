# FE — Manager: Engineer Finder restyle

Angular handoff for **SD-3704**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 0. Scope: logged in and logged out
The redesign applies to **both**:
- **Logged in** — inside the Manager dashboard shell, as in the prototype.
- **Logged out** — the public page uses the **same redesigned content**, wrapped in the **logged-out website menubar and footer** (no dashboard side panel). Behaviour as today for logged-out users.

## 1. Search card — two columns
| Left | Right |
|---|---|
| **Core skills**: up to 3 searchable fields (skill tag database suggestions as you type), `Popular` quick-add chips | **Availability**: `Working globally only` toggle |
| **Additional skills**: 2 optional fields (used to rank) | **Location**: `All countries · Data regulated only` segmented — Data regulated reveals a multi-select of countries with **round 14px flags** and checkboxes, grouped `EU and EEA` / `Data-safe (EU adequacy)` (none ticked = all) — *or* a time zone group dropdown |
| | `Search` (primary) + `Reset` |

- Time zone group options: Any time zone group · UTC 0 to +3 (Europe, Africa, Middle East) · UTC −8 to −3 (Americas) · UTC +5 to +10 (Asia Pacific) — exact labels from the prototype.
- Country picker label: "All data regulated countries" (none ticked) · the country (one) · "n countries selected".
- Search card controls are **40px** (fields, dropdowns, Search, Reset), per the field standard.

≤640: skill fields stack one per line.

## 2. Results
`Results (n)` (Bricolage 20px bold). All available engineers on load; Search narrows; Reset returns everyone. Cards per SD-3703 FE (desktop + narrow), actions `View Profile` + `Request to Add` (SD-3705).

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager → Engineer Finder | two-column card, popular chips, round flags |
| narrow results column | SD-3703 narrow card |
---

## Reference
- Jira: SD-3704 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-16:** Scope: redesign applies logged in (Manager dashboard) and logged out (same content inside the logged-out website menubar and footer).
- **2026-12-12:** Time zone labels and country picker label recorded from the prototype; search controls moved from 45px to 40px in the prototype (product decision).
- **2026-12-11:** Rewritten to full depth.
