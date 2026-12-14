# FE — Platform Engine UI enhancements

Angular / email handoff for **SD-3719**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

Full criteria (25) in **`specs/ui-standard/ENGINE-UI-WORK-ITEM.md`**; standards in `specs/ui-standard/UI-STANDARD.md`. Summary:
- Scope: Internal (Channel & Billing, Channel page, Engagements, Admin) · Manager (Virtual Benches + bench page, Engineer Finder, Organisation, Subscriptions, My profile) · Engineer (Work Log, Invoices; Specialist Work, work description pages, Work Tracker and My Profile once inside the shell — SD-3732) · their modals.
- PL-FE-01 standards everywhere: 1px `#E5E5E5` / 12px, 40px header + field controls, 35px card / row / modal buttons, design-system dropdowns only, outline info + padlock icons, 35px modal ×, subtle hovers, no layout shift on tab switch.
- Responsive per PL-FE-02: side panel → 60px top bar + full-height drawer; page frame 24 / 18px on mobile; header cards 20px padding; filters, buttons and cards fill width.

## Prototype parity
Open every listed page inside the Engine V2 shell at 1440 / 1024 / 760 / 640 / 390 and compare against the work item checklist.
---

## Reference
- Jira: SD-3719 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-14:** Engineer scope adds the pages SD-3732 brings into the shell.
- **2026-12-11:** Rewritten to full depth.
