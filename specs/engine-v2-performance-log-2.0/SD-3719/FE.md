# FE — Platform Engine UI enhancements

Angular / email handoff for **SD-3719**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform BE-30 (email CTAs) and §G → `specs/PLATFORM-BRIEF.md`.

---

Full criteria (25) in **`specs/ui-standard/ENGINE-UI-WORK-ITEM.md`**; standards in `specs/ui-standard/UI-STANDARD.md`. Summary:
- Scope: Internal (Channel & Billing, Channel page, Engagements, Admin) · Manager (Virtual Benches + bench page, Engineer Finder, Organisation, Subscriptions, My profile) · Engineer (Work Log, Invoices; Specialist Work, work description pages, Work Tracker and My Profile once inside the shell — SD-3732) · their modals.
- PL-FE-01 standards everywhere: 1px `#E5E5E5` / 12px, 40px header + field controls, 35px card / row / modal buttons, design-system dropdowns only, outline info + padlock icons, 35px modal ×, subtle hovers, no layout shift on tab switch.
- Responsive per PL-FE-02: side panel → 60px top bar + full-height drawer; page frame 24 / 18px on mobile; header cards 20px padding; filters, buttons and cards fill width.

## Website footer (all three dashboards)
Every page in the Internal, Manager and Engineer shells ends with the castillians.com **full footer** (Figma Workspace file, node `586:2`: desktop, tablet, mobile). Cobranded manager accounts get the **short footer** instead (SD-3733).
- 25px red bar `#D01329` · black · slogan "The world's trusted engineering network." (Bricolage **600**) · columns **Engineers** (Get Vetted for Work · Vetted Engineer Page · Why Join Us · Specialist Work) · **Companies** (Engineer Finder · Book a Demo · Our Vetting Process · How It Works) · **Resources** (About Us · Our People) · **Contact Us** (brand@castillians.com) · rule · social icons · legal links · Castille Technologies (IE) + flag + address.
- Below 1188px content width (the tightest point where the desktop row still fits): Engineers / Companies / Resources become accordions (chevron, one open at a time, all closed by default); Contact Us email sits right (tablet) or under the heading (≤560px). Mobile legal links: Accessibility · Cookie Policy · Privacy Policy (as the Figma mobile frame).
- Breakpoints follow the **content width**, so the footer responds to the side panel open / closed.
- Below the red bar, top and bottom padding are **equal**: 104px desktop, 110px tablet, 62px mobile (full and short footer).
- **DEV:** keep the same links as the current site footer, synced with the Sanity published pages (prototype links are `#`).

## Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
Open every listed page inside the Engine V2 shell at 1440 / 1024 / 760 / 640 / 390 and compare against the work item checklist.
---

## Reference
- Jira: SD-3719 · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-15:** Footer top and bottom padding made equal (red bar excluded).
- **2026-12-14:** Website footer on every dashboard page (full footer; short footer for cobranded accounts, SD-3733).
- **2026-12-14:** Engineer scope adds the pages SD-3732 brings into the shell.
- **2026-12-11:** Rewritten to full depth.
