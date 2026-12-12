# Engine V2: Performance Log 2.0 — Jira plan (draft for review)

Status: **created in Jira 11 Dec** — keys in `JIRA-KEYS.md` (epics SD-3674 core logic, SD-3675 Platform Engine enhancements; stories SD-3676 – SD-3720). Rebuilt 11 Dec from `HANDOFF-LOG.md`, `UI-ENHANCEMENTS.md` and `ENGINE-UI-WORK-ITEM.md`.

- **Release:** one release, **"Engine V2: Performance Log 2.0"**; every story below is tagged with it.
- **Assignee:** Patrick Udochukwu. Story format as SD-3453 / SD-3455 / SD-3464 / SD-3465.
- **Spec folders:** `repo/specs/<dashboard>/<SD-key>/FE.md` + `BE.md`, named by key only.
- Work Log changes brought into V2 (Hours type, calendar-month billing, report columns) are already covered by **SD-3665** and **SD-3670**: referenced, not duplicated.

## A. Core logic and data — new epic SD-3674 "Performance Log 2.0 — Core logic"
1. Performance Log 2.0 criteria and weighting (Delivery 50 · Core Capability 30 · Sectorial 20; 1–5 scale; sector per client)
2. Review lifecycle and statuses (Draft → Submitted by manager / Submitted to manager → Approved by manager / Approved by CX team / Published; Withdrawn)
3. Trust Rating calculation — new engineers (0–4+ review ramp: 0/40/60/70/80% bench)
4. Trust Rating calculation — engineers with historic Performance Log data (references 20% / performance 80% from launch)
5. Separate reference ratings from Performance Log ratings in the data (BE work item flagged in §5a)
6. Bench-specific rating (per bench, approved reviews only) and rating-band colours (1 red · 2 red-amber · 3 amber · 4–5 green), applied to all historic ratings
7. Historic 1.0 criteria alongside 2.0 (Technical · Job-specific per vertical · Interpersonal); skill averages per source, never pooled
8. Alert rules (low rating 1–3, recurring low, declining, Needs improvement up from n, manager approval overdue, client check-in from the weekly satisfaction report)
9. Actions model (types Rating · Approval · Check-in; owner, priority, status Open / In progress / Resolved / Disregarded)
10. Manager-dashboard visibility and permissions (client scope + channel lineage + bench role), enforced server-side
11. Analytics aggregation (engineer / bench / client / all; month · quarter · year; ended benches)
12. Historical ratings comparison report (pre-launch dry run: new Trust Rating next to current vetting score)

## B. Internal dashboard — SD-3721
13. Performance page shell, tabs (Clients · Engineers · Alerts · Actions) and side panel
14. Clients tab — overview cards, segmented views (All subscribed · Action Required · Top Performers · Previously subscribed)
15. Clients tab — client cards, flagged engineer rows, Action / Ignore / Review
16. Engineers tab — Inbox (events feed, review cards, Unread only, Mark all as read, See more ×10)
17. Engineers tab — Performance Log (Activated / Non-Activated / All, Approval required only, engineer cards)
18. Engineers tab — Analytics (graph, engineer search, ratings by skill, compare engineers)
19. Alerts tab (types, pinned / other, search, dismiss, reminder receipts)
20. Actions tab (table, create action, filters type / owner / status, Mark all as resolved)
21. Conduct a Review (internal: Submit to manager for approval) + Send reminder / Withdraw with required message
22. Engineer profile (internal) — header, Trust Rating, tabs, Breakdown, skills rated by references / clients
23. Admin page (team members, roles, teams, invite)

## C. Manager dashboard — SD-3722
24. Performance page — engineer list, Virtual Bench filter, Approval required only, pending-review cards
25. Create / Approve review and Publish Review
26. Analytics (graph, engineer search, bench rows)
27. Engineer profile (manager) — visible benches only, Find a review, review approval log chips
28. Virtual Bench page engineer cards — Trust Rating star, chip row, bench rating
29. Engineer Finder — restyle, Trust Rating, chip row
30. Engineer Finder — Request to Add (**enhancement: replaces the current Add to Virtual Bench**)
31. My profile (manager) + password change

## D. Engineer dashboard — SD-3723
32. Performance page shell — tabs Analytics · Reviews · References · Breakdown; Request a Review
33. Analytics — overall rating graph and bench rows (one bench rating per bench)
34. Reviews tab — review cards and skills rated by clients
35. References tab — reference states (Reference request sent · Verified · Not verified), Send reminder, skills rated by references
36. Breakdown tab — Trust Rating 80 / 20 breakdown cards
37. Engineer profiles — retire Colleague Reviews and the Skills tab (side panel order folded into 32)

## E. Email notifications — SD-3724
38. #01 Review ready for approval + #03 Gentle reminder (message from CX)
39. #02 Review approved by manager + #06 Review submitted by manager
40. #04 Review withdrawn (message from CX) + #05 Approved on your behalf
41. #07 Action assigned to you + #08 Weekly summary (Mondays)
42. #09 Invite to the internal dashboard + #10 Password changed
43. Reference review reminder (engineer → referee) + Request to Add emails (manager receipt; humancapital@castillians.com)

## F. Changes to existing platform pages — new epic SD-3675 "Engine V2: Platform Engine enhancements"
44. Platform Engine UI enhancements (`ENGINE-UI-WORK-ITEM.md`, 25 criteria: 1px / 12px standard, button and field sizes, design-system dropdowns, tooltips, responsive layouts)
45. Existing engineer profile pages (Manager dashboard + public vetted profile) take the Performance Log 2.0 layout (§4a), incl. Vetting References / Request / Remove button sizes

## Change log
- **2026-12-11:** Draft rebuilt for review. Release "Engine V2: Performance Log 2.0"; group F under a new epic, all items in the release.
- **2026-12-11:** Created in Jira (SD-3674 – SD-3720). Story 37 retitled: retire Colleague Reviews + Skills tab; side panel order moved into 32.
- **2026-12-12:** New epics SD-3721 – SD-3724 replace SD-3460 / SD-3469 / SD-3452 / SD-3492 for this release; SD-3674 / SD-3675 renamed. All 51 items Highest + P1.
