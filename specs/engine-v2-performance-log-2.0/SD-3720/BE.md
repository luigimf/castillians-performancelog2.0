# BE — Existing engineer profile pages take the Performance Log 2.0 layout

Backend handoff for **SD-3720**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

- Live Manager-dashboard profile: same payload and scoping as SD-3702.
- **Public vetted profile** (PL-BE-10a): `GET /api/public/engineers/{slug}` returns Trust Rating, chips, references, `byReferences`, and **only approved reviews on benches the engineer is no longer activated on** (placement ended or bench ended), with `byClients` computed from those reviews only. Reviews on still-active benches are never returned.
- Colleague reviews removed (SD-3712).
---

## Reference
- Jira: SD-3720 · Brief: PL-BE-06, PL-BE-09, PL-BE-10a, PL-BE-13
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
