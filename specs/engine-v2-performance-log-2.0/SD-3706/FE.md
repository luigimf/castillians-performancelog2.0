# FE — Manager: My profile and password

Angular handoff for **SD-3706**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Page
Header card: avatar with upload (Crop / Delete only after a photo exists), name, `Position · Client · Role`. Personal details (first / last name, position, contact number; email read-only) + `Save changes`. Account rows: Terms of Service, Privacy Policy (open in a modal), Change password, Delete account.

## 2. Change password modal
Current password · New · Confirm, each with show / hide eye; rules shown; `Save new password`. Errors under fields.

## 3. Delete account modal
Required reason dropdown (4 reasons); missing → red outline + `Kindly select an option to proceed`. `Yes, delete account` / `No, cancel`. Copy `This action cannot be undone.`

## 4. Prototype parity
| Open | Compare |
|---|---|
| Manager → user row → My profile | layout, upload states |
| Change password / Delete account | validation copy |
---

## Reference
- Jira: SD-3706 · Brief: PL-FE-01, PL-FE-02
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
