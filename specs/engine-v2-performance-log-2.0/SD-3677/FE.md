# FE — Review lifecycle, statuses and approval log

Angular handoff for **SD-3677**. How review status and the approval log appear: event chips, pending markers, CTA labels and the Review removed page. Screens that host these (Inbox, profiles, review pages) are their own stories; this story owns the shared pieces.

> Read **§S** of `../ENGINEERING-BRIEF.md` first.

---

## 1. Design-system components

| Component | Used for | Status |
|---|---|---|
| `Chip` (white, 1px `#E5E5E5`, 22px, 11px/600) | Event chip | ⬜ shared |
| `Chip` (amber) | `Pending approval` | ⬜ shared |
| `Button` 35px tertiary / primary | Review CTAs | ✅ |

---

## 2. Models

```ts
export type ReviewStatus =
  'submitted_to_manager' | 'approved_by_manager' | 'approved_by_cx' | 'submitted_by_manager' | 'withdrawn';

export type EventChip = 'Submitted by manager' | 'Approved by manager' | 'Approved by CX team';

export interface ReviewEvent {
  event: 'submitted' | 'approved_by_manager' | 'approved_by_cx' | 'submitted_by_manager' | 'withdrawn' | 'reminder_sent';
  actorType: 'internal' | 'manager' | 'system';
  actorName: string;            // 'Castillians CX Team' comes from the API
  at: string;
}
```

The chip text comes from `eventChip` on the API; the client never maps status → label itself.

---

## 3. Event chip

- Shown after the **bench name** on: Inbox review cards, profile review cards, **Find a review** results — Internal and Manager dashboards only. Not on the Engineer dashboard.
- Manager dashboard wording for CX approval: `Approved by Castillians CX Team`. Internal: `Approved by CX team`.
- Pending reviews show no event chip; they show the amber `Pending approval` chip instead.

---

## 4. CTA labels — exact

| Dashboard | Context | Button | Review page title |
|---|---|---|---|
| Internal | engineer card | `Submit Review` | `Submit a performance review` |
| Internal | form footer | `Submit to manager for approval` | |
| Manager | own review | `Create Review` | `Create a performance review` |
| Manager | review sent to them | `View & Approve Review` | `Approve a performance review` |
| Manager | form footer, both modes | `Publish review` | |

- Manager **Create Review** is shown **disabled with a hover tooltip** (not hidden) when every active bench of that engineer already has a review awaiting this manager. Copy from the prototype tooltip.
- Managers never see a Withdraw control.

---

## 5. Review removed page

Reached from #01 / #03 links when the review was withdrawn. Card with engineer avatar, name and ★ Trust Rating, and the prototype copy. No actions. Website footer below (PL-FE-06).

---

## 6. States

| State | UI |
|---|---|
| Loading a review | skeleton card, same height as loaded (§G2) |
| `409 invalid_transition` on any action | toast with the current status ("This review was already approved by …"), then refetch the card |
| Withdrawn while open | review page swaps to the Review removed content |

---

## 7. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

| Open | State | Compare |
|---|---|---|
| Internal → Engineers → Inbox | default | Chip text, position after bench, size 22px / 11px 600 |
| Manager → Performance | Rachel Ortiz | `View & Approve Review` on pending cards; Create Review disabled + tooltip where all benches pending |
| Manager → review page | approve mode / create mode | Titles and `Publish review` |
| Prototype bar → Review removed page | | Layout, Trust Rating beside name |
| Any profile → Find a review | Internal and Manager | Event chip after bench name |

---

## Reference
- Jira: SD-3677 · Brief: PL-BE-08, PL-FE-01, PL-FE-05
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §2, §3; change log 20 Nov (CTA wording), 11 Dec

## Change log
- **2026-12-12:** Internal footer button is "Submit to manager for approval" (prototype).
- **2026-12-11:** Rewritten to full depth.
