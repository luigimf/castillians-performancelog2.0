# BE — Engineer profiles: retire Colleague Reviews and Skills tab

Backend handoff for **SD-3712**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

- Stop returning colleague reviews from every profile payload (Internal, Manager, Engineer, public). **Keep the data.** They never count toward any rating.
- Old Skills tab deep links: the router maps `?tab=skills` → `?tab=references`.
---

## Reference
- Jira: SD-3712 · Brief: PL-BE-06, PL-BE-09, PL-BE-12, PL-BE-13
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
