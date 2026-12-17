# FE — Email: reference reminder + Request to Add emails

Angular / email handoff for **SD-3718**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

Templates `11-reference-review-reminder.html`, `12-add-request-receipt.html`, `13-add-request-internal.html`.
- #11 subject: `<First name> has sent you a kind reminder to rate them`; CTA `Go to review`; copy follows the live reminder.
- #12 `Request received`: engineer, bench, client, requester, date; message box **only when a message was given**; no CTA.
- #13: same details + message; CTA `View engineer profile`; states the engineer has not been notified.

## Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
`emails.html` → Vetting references and Engineer Finder groups.
---

## Reference
- Jira: SD-3718 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
