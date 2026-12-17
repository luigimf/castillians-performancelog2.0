# BE — Email #04 Review withdrawn + #05 Approved on your behalf

Backend handoff for **SD-3715**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

| # | To | Trigger | Body |
|---|---|---|---|
| 04 | addressee manager | CX Withdraw | **the CX message** (required, PL-BE-09) |
| 05 | addressee manager | CX Approve on behalf (manual) | template |
No automatic sending. #04 has no separate optional message block.
---

## Reference
- Jira: SD-3715 · Brief: PL-BE-06, PL-BE-09, PL-BE-10a, PL-BE-13
> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.

- Prototype: `prototype/engine-v2-performance-log-2.0/emails.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
