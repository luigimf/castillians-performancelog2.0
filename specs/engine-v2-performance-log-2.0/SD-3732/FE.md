# FE — Engineer: existing pages open inside the new shell

Angular handoff for **SD-3732**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What changes
Today the Engineer side panel items below take the engineer away to the existing pages, which show the logged-out website navbar or the old logged-in engineer menubar. From this release they open **inside the new Engineer dashboard shell**: the side panel stays beside them and the page content fills the content area.

| Side panel item | Existing page(s) | Opens in |
|---|---|---|
| Specialist Work | `/specialist-work` **and every work description page under it** (`/specialist-work/<work>`) | shell content area |
| Work Tracker | `/engineer-dashboard/my-work` | shell content area |
| User row → My Profile | `/engineer-dashboard/my-profile` (and its sub-pages / edit states) | shell content area |

Same tab — **no new tab** (replaces the "new tab" rule in SD-3707 §1).

## 2. Rules
- The **logged-out website navbar** and the **old engineer menubar** never show on these pages when reached from the Engineer dashboard. The new side panel is the only navigation.
- The page's own content, data and actions are unchanged (no redesign in this story; SD-3719 standards apply where listed there).
- Side panel active state: Specialist Work stays active on any work description page; My Profile highlights the user row.
- Links inside these pages that lead to other engineer pages (e.g. a work description, back to the list) stay inside the shell.
- Browser back / forward and deep links (refresh, shared URL while signed in) land on the same page inside the shell.
- Website footer at the end of every page (HANDOFF-LOG §1).

## 3. Responsive
- **Panel expanded / collapsed (desktop):** the content area reflows to the remaining width on toggle, with no horizontal scroll, clipped content or overlap; the page re-lays out exactly as at that width.
- **≤1024px:** side panel → 60px top bar + full-height drawer (PL-FE-02); page content sits below the top bar; the drawer overlays it.
- **Mobile:** page frame 24px top / 18px sides, like the other Engineer pages.

## 4. QA checklist
| Open | Check |
|---|---|
| Side panel → Specialist Work | list inside shell, no old navbar / menubar |
| Specialist Work → open a work description | still inside shell, Specialist Work active, back returns to list |
| Side panel → Work Tracker | inside shell |
| User row → My Profile (view + edit) | inside shell, user row active |
| Toggle panel open / closed on each page | content reflows, nothing clipped |
| 1440 / 1024 / 760 / 390 | top bar + drawer ≤1024; frame padding on mobile |
| Refresh on each page | still inside shell |

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineer Dashboard → Specialist Work | empty page inside the shell with a DEV note: insert the existing Specialist Work page (and its work description pages) |
| Engineer Dashboard → Work Tracker | empty page inside the shell with a DEV note: insert the existing Work Tracker page |
| Engineer Dashboard → user row | empty page inside the shell with a DEV note: insert the existing My Profile page; user row active |
| Toggle panel / ≤1024 / 390 | the page area reflows; top bar + drawer |

The prototype does not redraw these pages: DEV inserts the existing pages, content unchanged.
---

## Reference
- Jira: SD-3732 · Related: SD-3707 (side panel), SD-3719 (UI standard) · Brief: PL-FE-01, PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Engineer Dashboard

## Change log
- **2026-12-14:** Prototype updated: the three items open inside the shell as empty pages with a DEV note to insert the existing page; no outside links.
- **2026-12-14:** Created. Specialist Work (incl. work description pages), Work Tracker and My Profile open inside the new shell; old navbars never shown.
