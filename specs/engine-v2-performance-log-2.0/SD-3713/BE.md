# BE — Email #01 Review ready for approval + #03 Gentle reminder

Backend handoff for **SD-3713**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

## Triggers
| # | To | Trigger | Body source |
|---|---|---|---|
| 01 | addressee manager | CX Submit (SD-3677) | template |
| 03 | addressee manager | CX Send reminder (SD-3696) | **the CX message** (PL-BE-09) |

## Payload
engineer (name, position, email), client, bench, overall + three category scores with `band`, `flagged` (shared criteria with tags), CTA URL (BE-30 deep link → approve page), sender for #03.
- Withdrawn review: CTA resolves to the Review removed page.
- Never sent automatically; #03 respects the 24h cooldown.
---

## Reference
- Jira: SD-3713 · Brief: PL-BE-06, PL-BE-09, PL-BE-12, PL-BE-13
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
