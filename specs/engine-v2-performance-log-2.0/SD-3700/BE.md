# BE — Manager: approve or create a review, Publish Review

Backend handoff for **SD-3700**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

Endpoints in SD-3677 §3: `POST /api/manager/pl2/reviews/{id}/publish` (approve mode), `POST /api/manager/pl2/reviews` (create mode). Form definition SD-3676.

## Approve-mode payload
`GET /api/manager/pl2/reviews/{id}/approve` → review with CX ratings, `flagged` (criteria in `shared_criteria` with their main label and current value), `history` trend flags per criterion.

## Rules
- Caller must be the addressee (approve) / hold Manager or Admin on the bench (create). Viewer → `403`.
- Any change from the CX ratings sets `edited_by_manager` on the event.
- Consent tick required → `422 consent_required`.
- Create mode bench list: visible active benches; benches with a review awaiting this manager are returned disabled with reason.
---

## Reference
- Jira: SD-3700 · Brief: PL-BE-08, PL-BE-10
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
