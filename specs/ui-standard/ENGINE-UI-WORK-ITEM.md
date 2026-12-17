# Work item (to raise): Platform Engine UI enhancements from the Performance Log 2.0 build

**Status:** to be raised in Jira with the Engine V2 stories (group F — Changes to existing platform pages). Not created yet.
**Source of truth:** `UI-STANDARD.md` (this folder) — sections 1–17 describe each standard; this file lists what changes on the **existing Engine pages** so nothing is missed.
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

**Prototype:** `Engine V2: Performance Log 2.0.dc.html` (shell) embedding `Engine V2 - Platform Pages.dc.html`. Every change below is visible there.

## User goal
As any platform user, I want the existing Engine pages to look and behave like the new Performance Log pages, so the platform feels like one product on desktop, tablet and mobile.

## Scope — existing Engine pages
Internal: Channel & Billing, Channel page, Engagements (Virtual Benches + Work Logs), Admin.
Manager: Virtual Benches + bench page, Engineer Finder, Organisation, Subscriptions, My profile.
Engineer: Work Log pages; Specialist Work (incl. work description pages), Work Tracker and My Profile shown inside the new shell — no old navbar / menubar, responsive to panel open / closed (SD-3732).
All modals on these pages.

## Acceptance criteria

**Platform standard (all pages)**
1. Cards, fields, buttons, tabs, toggles and member rows use a **1px `#E5E5E5` stroke and 12px corners** (replacing 2px / 4–8px).
2. Page-header and filter-row actions are **40px**; card, row and modal actions are **35px**, `padding: 0 12px`, Bricolage 600 14px. Tertiary fill `#F8F8F8`, hover `#F2F2F2` over 300ms; primary ink fill, white text.
3. Fields, filters and dropdown triggers are **40px**, `padding: 0 14px`, Bricolage 500 15px. Search bars keep the 41px left inset for the magnifier.
4. Every dropdown is the **design-system dropdown** (40px trigger + chevron; white panel, 1px stroke, 12px corners, 8px row corners, selected row `#F2F2F2` / 600). No native `<select>` (incl. member Manager / Viewer role selects). Closes on outside click.
5. Tooltip triggers use the **outline info icon** (16px, 1.4px `#787878` stroke) everywhere, replacing the filled grey "i" dot.
6. Every modal close (×) is a **35px square**, `#F8F8F8`, 1px inset, 12px corners, 12px glyph, hover `#F2F2F2`.
7. All elements have subtle hover states; tab switches cause no layout shift.
8. Client avatars are rounded squares (~22% radius); people stay round.
9. The website footer appears at the bottom of every page.

**Page specifics**
10. **Engagements:** "Download Engineer Invoicing" sits on the tab row, right-aligned and centred on the Virtual Benches / Work Logs tabs.
11. **Channel & Billing:** "Download a Report" sits on the search row, right of the search bar, same 40px height.
12. **Manager → Virtual Benches header:** intro text wraps (no fixed width); title matches the Performance page.
13. **Manager → bench page:** member role selects and remove (×) are 35px, matching Add an existing member / Invite a new member; Need help? and Change capacity plan are 40px.
14. **Manager → bench page engineer cards / Engineer Finder:** Trust Rating star + standard chip row; Activated cards add the bench rating (see UI-STANDARD §14).
15. **Side panel:** pages not rebuilt (Vetting, Managers & Clients, and any future item) open their existing live page.

**Responsive (≤1024 / ≤760 / ≤640 / ≤600px)**
16. Side panel becomes a 60px top bar + overlay drawer that **fills the screen height** below the bar.
17. Page titles step 42px → 30px and header cards to 20px padding at ≤600px; intro text stays 16px.
18. Download buttons (items 10–11) wrap onto their own line under the tabs / search bar on mobile.
19. Dropdown panels open at exactly the trigger's width on mobile; long names wrap.
20. Subscriptions → Monthly Capacity Plans: 16px outer gutters and 16px bench-card padding at ≤600px.
21. Modals at ≤600px: 12px screen margin, 22px / 20px inner padding, 24px title, tighter field spacing.
22. Tooltips open on tap on touch devices; tapping again or elsewhere closes them. On mobile they pin to 16px side margins so none open off-screen.
24. Subscriptions → Monthly Billing History (mobile): period nav spans the row; each bench row is a 2-column grid (Capacity plan · Overage rate / Overages), labels above values, left-aligned; Billing sits full width under a hairline with its figure right-aligned. Same 16px gutters as Monthly Capacity Plans.
25. Organisation (mobile): "Change Account Admin" moves out of the card corner to a full-width 40px button above the card (it overlapped the "Brands & Members" title); brand names 18px; member rows: avatars 28px (from 36px), 14px card padding; remove (×) pinned top-right with space reserved only on cards that have one; emails shown in full (wrap only at a natural break, never mid-word), role chips 11px.
23. Virtual Benches → pending bench request: "Requested …" chip text 12px (was 10px); dismiss (×) uses the 1px / 12px standard.

## Integration & sync
UI only — no data, API or permission changes. Route and permissions of every page are unchanged.

## Dependencies
Design-system dropdown (`Dropdown.dc.html`) and the shared info icon asset.

## Reference
- `specs/ui-standard/UI-STANDARD.md` (standards + dated change log)
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §1, §1a (navigation, responsive rules)
- Prototype: Internal / Manager side panel → each page above, at desktop, tablet and mobile widths.

- **2026-12-12:** Design-system components (Button, Input, Card, Checkbox, Toast, Pagination, StatusBadge, Avatar) are overridden to the standard — see `specs/engine-v2-performance-log-2.0/ENGINEERING-BRIEF.md` PL-FE-07. Section dividers 1px `#EDEDED`.
