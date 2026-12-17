# BE — Email #02 Review approved by manager + #06 Review submitted by manager

Backend handoff for **SD-3714**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

| # | To | Trigger |
|---|---|---|
| 02 | customerexperience@castillians.com | manager Publish, approve mode → `approved_by_manager` |
| 06 | customerexperience@castillians.com | manager Publish, create mode → `submitted_by_manager` |
Payload: engineer, client, bench, manager (name + email), overall + categories with `band`, `edited_by_manager` (#02), flagged ratings 1–3 (#06), CTA deep link to the review (BE-30).
---

## Reference
- Jira: SD-3714 · Brief: PL-BE-06, PL-BE-09, PL-BE-10a, PL-BE-13
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
