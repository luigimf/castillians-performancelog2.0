# FE — Email #01 Review ready for approval + #03 Gentle reminder

Angular / email handoff for **SD-3713**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

Templates `perflog/emails/01-*.html`, `03-*.html`.
- Rating breakdown: overall + Delivery / Core / Sectorial with chips in band colours (PL-BE-06); out of 5, never %.
- #01 and #03 notice (exact, both): `Please review and approve within 14 days, so the rating is reflected on time and the engineer receives timely feedback.` #03 no longer implies auto-approval.
- `Flagged for your attention (n)` box: #01 "Our team highlighted these ratings so you can look at them closely before you approve." · #03 "As a reminder, our team highlighted these ratings on the review for you to look at before you approve."
- `Flagged for your attention` box after the breakdown in both — omitted when nothing shared.
- Engineer row shows email under the name.

## Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
`emails.html` → #01, #03.
---

## Reference
- Jira: SD-3713 · Brief: PL-FE-03, PL-FE-05
- Prototype: `prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-12:** #03 template notice replaced (old copy implied the review would be approved automatically).
- **2026-12-11:** Rewritten to full depth.
