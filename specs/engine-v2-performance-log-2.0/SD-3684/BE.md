# BE — Actions model (types, owners, priority, status)
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.


Backend specification for **SD-3684**. The CX follow-up record behind the Actions tab, alert "Action" buttons and client-card "Action" buttons.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Depends on SD-3683. Consumed by SD-3690, SD-3694, SD-3695, SD-3716.

---

## 1. Data model — `pl2_actions`

| column | type | notes |
|---|---|---|
| `id` | uuid PK | |
| `type` | enum | `rating` · `approval` · `checkin` |
| `engineer_id` | FK, nullable | null for `checkin` (bench-level) |
| `client_id`, `bench_id` | FK | |
| `criterion_id` | FK, nullable | required for `rating`, null otherwise |
| `review_id` | FK, nullable | review the action was raised from (rating / approval) |
| `source_alert_id` | FK, nullable | |
| `title` | text, 1–140 chars | wraps in UI |
| `owner_id` | FK → internal user | |
| `priority` | enum | `high` · `medium` · `low` |
| `status` | enum | `open` · `in_progress` · `resolved` · `disregarded` |
| `text` | text, required | the action description |
| `baseline_value` | smallint, nullable | criterion rating on the latest review at creation (Rating actions) |
| `disregarded_at` | timestamptz, nullable | |
| `created_by`, `created_at`, `updated_at`, `resolved_at` | | |

### Criterion slot by type
| `type` | Criterion shown | Issue chip | Default priority |
|---|---|---|---|
| `rating` | the criterion label + group | the rating value in its band | Medium |
| `approval` | `Review pending approval` | `Pending approval` (amber); outcome `Awaiting approval` → `Approved` | Medium |
| `checkin` | `Client Check-in` | the check-in rating in its colour | High for Immediate Attention, Medium otherwise |

### Manager shown on an action
Only the manager whose review raised it: the latest approved / pending review on (engineer, bench) dated **on or before `created_at`**, else the stored reviewer. `checkin`: the responding manager. Returned as `{ id, name, avatarUrl, email, phone }`.

---

## 2. Rules
- One **open or in-progress** action per (type, engineer, bench, criterion). Creating a second → `409 action_exists` with the existing id; the UI switches the button to **Edit action**.
- `approval` actions auto-set `outcome: "Approved"` and `status: resolved` when the review is approved; `disregarded` when withdrawn.
- Status changes are free between all four values; `resolved_at` set on entering `resolved`, cleared on leaving.
- **Outcome is derived, never entered** (shown for active and resolved actions): Rating actions compare the criterion on the first approved 2.0 review dated after `created_at` with `baseline_value` → `Improved` / `No change` / `Declined`, or `Awaiting next review`. Approval → `Awaiting approval` / `Approved`. Check-in → `Awaiting next check-in` / `Resolved`. Disregarded → `Disregarded`.
- **Disregarded** actions collapse to one line, stay restorable for **7 days** from `disregarded_at`, then drop out of the log. They are not measured and free the criterion for a new action.
- Every change writes a "last activity" entry (Created · Moved to <status> · Marked as resolved · Disregarded · Reassigned to <name> · Edited) with timestamp.
- Never shown on the Manager dashboard.
- **Mark all as resolved**: resolves every action matching the current filters that is `open` or `in_progress`. Requires confirm in UI; returns the count.
- Reassigning `owner_id` to someone other than the editor sends **#07** (SD-3716). Creating for someone else also sends #07.

---

## 3. Endpoints

### `GET /api/internal/pl2/actions?type=rating,approval&owner=all|{id},{id}&status=open,in_progress,closed&engineer=&client=&bench=&sort=created|priority|status&limit=10&offset=0`
Multi-value `type`, `owner` and `status` (status buckets: open · in_progress · closed = resolved + disregarded; default open + in_progress). Sort: `created` (newest first, default) · `priority` (High → Low, then newest) · `status` (Open → In progress → Resolved → Disregarded, then newest). **Batches of 10** ("See more").
```json
{ "page": 1, "pageSize": 20, "total": 31,
  "items": [ { "id": "ac-1", "type": "rating", "title": "Follow up on communication with Elena",
               "engineer": { "id": "e-1", "name": "Aham Dean", "trustRating": 4.2, "avatarUrl": "…" },
               "client": { "id": "c-1", "name": "Amazon" }, "bench": { "id": "b-1", "name": "AWS" },
               "criterion": { "label": "Communication", "secondary": "Core Capability" },
               "issueChip": { "label": "2", "band": 2 },
               "manager": { "name": "Elena Kovač", "avatarUrl": "…", "email": "…", "phone": "…" },
               "owner": { "id": "u-3", "name": "Sara Vella" },
               "priority": "high", "status": "in_progress", "text": "…", "outcome": "Awaiting next review", "lastActivity": { "label": "Moved to In progress", "at": "2026-11-20" },
               "createdAt": "2026-11-18" } ] }
```

### `POST /api/internal/pl2/actions` · `PATCH …/actions/{id}` · `POST …/actions/resolve-all`
Validation (§G3 order): required `type`, `client`, `bench`, `title`, `owner`, `priority`; `criterion` required iff `rating`; `engineer` required iff not `checkin`; engineer has a placement on bench (`422 engineer_not_on_bench`).

---

## 4. Test cases worth writing first
1. Create from a `recurring_low` alert → rating action, alert shows `action.status`.
2. Second action same key → `409 action_exists`.
3. Approval action → review approved → action resolved with outcome Approved.
4. Reassign to another user → #07 sent once; reassign to self → none.
5. Resolve-all with filter `owner=u-3` touches only u-3's open / in-progress actions.
6. Manager shown = reviewer of the latest review before creation, not a later one.

## Reference
- Jira: SD-3684 · Brief: PL-BE-06, PL-BE-13
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §2 Actions; change log 25 Nov

## Change log
- **2026-12-12:** Checked against the prototype: description field (not issue / outcome inputs); outcome derived; disregarded 7-day window; sort Created / Priority / Status; status buckets incl. Resolved / closed; See more ×10; owner multi-select.
- **2026-12-11:** Rewritten to full depth.
