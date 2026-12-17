# FE — Internal: Engineers tab — Analytics

Angular handoff for **SD-3693**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Graph card
SD-3686 FE graph; engineer search dropdown beside it, options show avatar, name, ★, benches.

## 2. Rankings
- Skill search + **Sector** dropdown (`All sectors` default) beside it.
- Rows: rank, avatar + name (hover card on avatar / name, **no ★ beside the name**), skill `StarScore`. No email.
- `Top Performing` / `Needs Improvement` toggle (arrow icons), Top Performing default.

## 3. Compare engineers
- Up to 4; search options and selected chips show avatar, name, ★ (chip sizes = selected-column sizes).
- Header cards: avatar, name, ★ (no pills). Category averages and every criterion cell: ★ + score; best in row highlighted.
- Sections: 2.0 categories, then Technical, Job-specific (per vertical), Interpersonal.

## 4. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineers → Analytics | search option layout, ★ positions |
| Rankings with a sector | ranking changes, sectorial uses that sector |
| Compare 3 engineers | stars everywhere, best-in-row |
---

## Reference
- Jira: SD-3693 · Brief: PL-FE-01, PL-FE-03, PL-FE-04
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Graph headline and tooltip change chips (difference + %) per PL-BE-07b.
- **2026-12-12:** Toggle labels match the prototype.
- **2026-12-11:** Rewritten to full depth.
