# FE — Internal: Performance page shell, tabs and side panel

Angular handoff for **SD-3688**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Components
| Component | Status |
|---|---|
| `SidePanel` (collapsible rail / expanded) | ⬜ shared across dashboards |
| `PageTabs` | ⬜ shared |
| `Dropdown` (tabs ≤640) | ✅ |

## 2. Side panel
| Item | Target |
|---|---|
| Performance | this page |
| Manage V Benches | existing page, shown **inside the shell** (same tab, side panel beside it) — see §2a |
| Vetting · Managers & Clients | **redesigned** to the design system, inside the shell: SD-3738 (Vetting), SD-3739 (Managers & Clients) |
| Channel & Billing · Engagements | Engine V2 pages |
| Admin (bottom) | SD-3698 |
| User row | avatar + full name |
| Log out | same colour as other items |

- Fixed under the top bar, full remaining height, never scrolls with the page.
- ≤1024px viewport: desktop rail hidden; **60px top bar** (toggle + logo, left-aligned with the page margin) and an overlay drawer filling the viewport height.

## 2a. Existing pages inside the shell
Manage V Benches (`/admin/virtual-benches`), Vetting (`/admin/vetting`) and Managers & Clients (`/admin/managers-clients`) are not redesigned in this release, but they are **placed inside the new shell**, like the Engineer pages in SD-3732:
- Same tab; the side panel stays beside them and highlights the item. The old top menubar never shows.
- Content, data, actions and permissions unchanged.
- Responsive to the side panel: the content reflows when the panel is expanded / collapsed (no horizontal scroll, clipping or overlap); ≤1024px top bar + drawer overlays the content.
- Links inside these pages to other internal pages stay in the shell; back / forward, refresh and deep links land on the same page inside the shell.
- Prototype: each opens as an empty page with a **DEV note** to insert the existing page.

## 3. Page
- Title `Performance` (42px, Bricolage 700) + subtitle from the prototype; page background `#F9F9FB`; website footer at the end (PL-FE-06).
- Tabs: **Clients · Engineers · Alerts · Actions** — no counts on Clients / Engineers; Inbox unread and Alerts new as badges where the prototype shows them.
- Every tab card: 24px padding, 16px gaps (16 / 14px ≤640). **Card header in the identical position on every tab** — switching tabs must not move the header (no jitter).

## 4. Breakpoints
| Width | Tabs |
|---|---|
| > 1024 | large tabs |
| ≤ 1024 | one row, tabs share the width, 19px |
| ≤ 640 | full-width design-system dropdown, 48px, 18px bold current tab; options show badges e.g. `Alerts · 16 new` |

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → Performance, each tab | header position identical across tabs |
| resize 1100 → 1024 → 640 | tabs → shared row → dropdown with badges |
| ≤1024 | top bar + drawer, logo alignment |
---

## Reference
- Jira: SD-3688 · Brief: PL-FE-01, PL-FE-02, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-15:** Vetting and Managers & Clients are now redesigned (SD-3738, SD-3739); only Manage V Benches stays an existing page inside the shell.
- **2026-12-14:** Manage V Benches, Vetting and Managers & Clients open inside the shell (§2a), not in a new tab. Prototype shows empty pages with a DEV note.
- **2026-12-11:** Rewritten to full depth.
