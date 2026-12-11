# FE — Engineer: References

Angular / email handoff for **SD-3710**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

- Copy says **reference**, never review: chip `Reference request sent`; tooltip `You've submitted a request to this manager to rate you. Once they do, the reference will display here.`; `View full reference`; Verified / Not verified tooltips say "this reference".
- Role chip `Reference for <role> at <company> • <period>` — also on request-sent rows.
- `Send reminder` (35px tertiary) on request-sent rows → `Reminder sent <date>` receipt; disabled 24h. No delete.
- Ends with `Your skills, rated by your references` (SD-3682 FE).

## Prototype parity
| Open | Compare |
|---|---|
| Engineer → References | three states, copy, role chip, reminder receipt |
| Tweaks → GT Status | Verified ↔ Not verified (prototype only) |
---

## Reference
- Jira: SD-3710 · Brief: PL-FE-03, PL-FE-05
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
