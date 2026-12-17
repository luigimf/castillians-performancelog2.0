# BE — Engineer profiles: retire Colleague Reviews and Skills tab

Backend handoff for **SD-3712**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

- Stop returning colleague reviews from every profile payload (Internal, Manager, Engineer, public). **Keep the data.** They never count toward any rating.
- Old Skills tab deep links: the router maps `?tab=skills` → `?tab=references`.
---

## Reference
- Jira: SD-3712 · Brief: PL-BE-06, PL-BE-09, PL-BE-12, PL-BE-13
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
