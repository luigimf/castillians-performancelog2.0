# FE — Manager: My profile and password

Angular handoff for **SD-3706**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Page
Header card: avatar with upload (Crop / Delete only after a photo exists), name, `Position · Client · Role`. Personal details (first / last name, position, contact number; email read-only) + `Save changes`. Account rows: Terms of Service, Privacy Policy (open in a modal), Change password, Delete account.

## 2. Change password modal
Current password · New · Confirm, each with show / hide eye; `Save new password`. Errors under fields (exact): "This field is required" · "Choose a password different from your current one" · "Use at least 8 characters, including a letter and a number" · confirm mismatch per prototype. Toast: "Password updated — we've emailed <email> to confirm".

## 3. Delete account modal
Required reason dropdown: "I'm no longer interested in your services" · "I couldn't find the right people for my projects" · "I didn't find the platform useful" · "I prefer using another platform"; missing → red outline + `Kindly select an option to proceed`. `Yes, delete account` / `No, cancel`. Copy `This action cannot be undone.`

## 4. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager → user row → My profile | layout, upload states |
| Change password / Delete account | validation copy |
---

## Reference
- Jira: SD-3706 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Exact error, toast and reason copy from the prototype.
- **2026-12-11:** Rewritten to full depth.
