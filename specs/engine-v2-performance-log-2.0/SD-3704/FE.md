# FE — Manager: Engineer Finder restyle

Angular handoff for **SD-3704**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Search card — two columns
| Left | Right |
|---|---|
| **Core skills**: up to 3 searchable fields (skill tag database suggestions as you type), `Popular` quick-add chips | **Availability**: `Working globally only` toggle |
| **Additional skills**: 2 optional fields (used to rank) | **Location**: `All countries · Data regulated only` segmented — Data regulated reveals a multi-select of countries with **round 14px flags** and checkboxes, grouped `EU and EEA` / `Data-safe (EU adequacy)` (none ticked = all) — *or* a time zone group dropdown |
| | `Search` (primary) + `Reset` |

≤640: skill fields stack one per line.

## 2. Results
`Results (n)` (Bricolage 20px bold). All available engineers on load; Search narrows; Reset returns everyone. Cards per SD-3703 FE (desktop + narrow), actions `View Profile` + `Request to Add` (SD-3705).

## 3. Prototype parity
| Open | Compare |
|---|---|
| Manager → Engineer Finder | two-column card, popular chips, round flags |
| narrow results column | SD-3703 narrow card |
---

## Reference
- Jira: SD-3704 · Brief: PL-FE-01, PL-FE-02
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
