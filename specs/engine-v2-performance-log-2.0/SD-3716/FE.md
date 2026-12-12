# FE — Email #07 Action assigned + #08 Weekly summary

Angular / email handoff for **SD-3716**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

Templates `perflog/emails/07-*.html`, `08-*.html`.
- #07: subject `Follow-up action assigned to you: <Engineer>, <Skill>`; who assigned it; Skill · Issue (e.g. "Declined 4 → 2") · Engineer (+ email) · Virtual Bench (Client • Bench) · Manager (+ email) · Priority · Action text; CTA `View action`. **No due date** (actions have none).
- #08 heading `This week's priorities`, intro `Here is this week's priority for open actions.` Three sections divided, each with its black CTA: `Go to Performance Log` (Approval required only on) · `Go to Alerts` · `Go to Actions`. Chips 4px radius with 1px border, band colours.

## Prototype parity
`emails.html` → #07, #08.
---

## Reference
- Jira: SD-3716 · Brief: PL-FE-01, PL-FE-02
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-12:** #07 template: due date removed (preview and row) to match the actions model.
- **2026-12-11:** Rewritten to full depth.
