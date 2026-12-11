# BE — Email #09 Invite + #10 Password changed

Backend handoff for **SD-3717**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

| # | To | Trigger |
|---|---|---|
| 09 | new internal team member | Admin → Add new (allowed domains only, SD-3698) |
| 10 | manager | password saved on My profile (SD-3706) |
#09 CTA: single-use invite token (BE-30 exception). #10 includes "If this wasn't you" guidance and a support contact.
---

## Reference
- Jira: SD-3717 · Brief: PL-BE-06, PL-BE-09, PL-BE-10a, PL-BE-13
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
