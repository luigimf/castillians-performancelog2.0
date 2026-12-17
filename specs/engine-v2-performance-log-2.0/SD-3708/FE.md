# FE — Engineer: Analytics

Angular / email handoff for **SD-3708**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

- Graph (SD-3686 FE): overall rating; hover a period lists the benches rated then (left benches marked `Left Mon YYYY`).
- Virtual Bench dropdown: each option shows its bench rating.
- One bench row per bench: client tile, client / bench, `RatingPills` + score (number close to pills), or `No reviews on this bench yet`.
- 2.0 category containers (Delivery / Core / Sectorial per sector) with weight chips `50% of 2.0 score` etc.; historic 1.0 row for engineers with history (SD-3679 FE). See more modal per container.
- Mobile: compact chart; criteria not boxed.

## Prototype parity

> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.
| Open | Compare |
|---|---|
| Engineer → Analytics (Paolo Torres / Aham Dean) | bench rows, 1.0 row only for Aham |
| hover a period | benches listed, left chip |
---

## Reference
- Jira: SD-3708 · Brief: PL-FE-03, PL-FE-05
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Graph headline and tooltip change chips (difference + %) per PL-BE-07b.
- **2026-12-11:** Rewritten to full depth.
