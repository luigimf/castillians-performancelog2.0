# FE — Actions model

**SD-3684** owns the action model and the **Create / Edit action modal** used from Alerts, Clients and the Actions tab. The Actions tab list is SD-3695.

> Read **§S** of `../ENGINEERING-BRIEF.md` first.

## 1. Models
```ts
export type ActionType = 'rating' | 'approval' | 'checkin';
export type ActionStatus = 'open' | 'in_progress' | 'resolved' | 'disregarded';
export type Priority = 'high' | 'medium' | 'low';
```

## 2. Create / Edit action modal

| Field | Control | Rule |
|---|---|---|
| Engineer | design-system search dropdown (avatar, name, ★ Trust Rating) | hidden for Check-in; prefilled + locked when opened from an alert / client card |
| Client | dropdown (client tile) | filtered to the engineer's clients |
| Virtual Bench | dropdown | filtered to engineer + client |
| Criterion | dropdown, criteria grouped by category, secondary text | Rating only; Approval shows locked `Review pending approval`, Check-in `Client Check-in` |
| Title | text, 140 max | required |
| Owner | dropdown of internal users | default = current user |
| Priority | dropdown High / Medium / Low | defaults per type (BE §1) |
| Status | dropdown | Edit only |
| Action | textarea (description), required | error under the field when empty |

- Buttons 35px: `Cancel` (tertiary) · `Create action` / `Save changes` (primary).
- Server errors render under the field (§G3). `409 action_exists` → close and open the existing action in Edit.
- Toast on success: `Action created` / `Action updated`.
- Source buttons: **Action** becomes **Edit action** once an open / in-progress action exists for that alert or driver.

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → Alerts → Action on a review alert | prefilled engineer / bench / criterion, locked |
| Alerts → client check-in → Action | no engineer field, criterion `Client Check-in`, priority High for Immediate attention |
| Alerts → pending approval → Action | criterion `Review pending approval` |
| Actions → Create action | all fields empty, owner = me |
| Modal at ≤640 | fields stack full width, buttons full width |

## Reference
- Jira: SD-3684 · Brief: PL-FE-01

## Change log
- **2026-12-12:** Single required description field (prototype); Outcome is derived and shown on the row, not entered.
- **2026-12-11:** Rewritten to full depth.
