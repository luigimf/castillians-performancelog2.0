# FE — Manager: Engineer Finder — Request to Add

Angular handoff for **SD-3705**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Modal
- Title `Request to add <Name>`; subtitle `Choose the Virtual Bench. Our team will review the request and get back to you.`
- **Virtual Bench** (required): design-system dropdown, options `<Bench>` with client tile + name. Error under the field: `Select a Virtual Bench to send the request`.
- **Message** (optional): textarea, 500 max, counter.
- `Cancel` · `Send request` (35px).
- Toast: `Request sent to add <Name> to <Bench>. We've emailed you a copy.`
- `409 request_exists` → inline message from the API under the bench field.

## 2. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineer Finder → Request to Add | copy, required error, counter, toast |
| ≤640 | modal full width, buttons stacked |
---

## Reference
- Jira: SD-3705 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
