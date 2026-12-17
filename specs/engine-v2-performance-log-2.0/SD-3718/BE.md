# BE — Email: reference reminder + Request to Add emails

Backend handoff for **SD-3718**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

| Email | To | Trigger |
|---|---|---|
| Reference review reminder (#11) | referee | engineer Send reminder on a `request_sent` reference (SD-3710); 24h cooldown |
| Request to add — receipt (#12) | requesting manager | Send request (SD-3705) |
| Request to add — internal (#13) | humancapital@castillians.com | same moment |
- Nothing is sent to the engineer for Request to Add.
- #11 CTA = existing reference review form link (same as the live reminder).
- #13 CTA = engineer profile on the Internal dashboard (BE-30).
---

## Reference
- Jira: SD-3718 · Brief: PL-BE-06, PL-BE-09, PL-BE-10a, PL-BE-13
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
