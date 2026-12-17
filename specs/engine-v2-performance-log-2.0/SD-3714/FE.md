# FE — Email #02 Review approved by manager + #06 Review submitted by manager

Angular / email handoff for **SD-3714**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

Templates `perflog/emails/02-*.html`, `06-*.html`.
- #06 body (exact): `<Manager> has submitted a performance review for <Engineer> on the <Bench> Virtual Bench. The review has been reflected in <Engineer>'s overall performance rating.`
- #06 lists flagged ratings (1–3) as chips: 1–2 red `#FDECEC` / `#C0362C`, 3 amber `#FFF1E0` / `#B4560B`.
- Manager rows show email under the name. Out of 5.

## Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
`emails.html` → #02, #06.
---

## Reference
- Jira: SD-3714 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
