# BE — Review lifecycle, statuses and approval log

Backend specification for **SD-3677**. The review state machine, the append-only event log every dashboard reads, and the rules that decide which reviews count.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`. `BE-nn`, §G → `specs/PLATFORM-BRIEF.md`.

Depends on SD-3676. Consumed by SD-3681, SD-3683, SD-3691, SD-3696, SD-3700, SD-3713 – SD-3715.

---

## 1. Data model

### `pl2_reviews`
| column | type | notes |
|---|---|---|
| `id` | uuid PK | |
| `engineer_id`, `bench_id`, `client_id` | FK | `client_id` denormalised for scope queries |
| `manager_id` | FK, nullable | the manager it is addressed to (CX-created) or who wrote it (manager-created) |
| `created_by_type` | enum | `internal` · `manager` |
| `created_by_id` | FK | |
| `status` | enum | see §2 |
| `period_month` | date (1st of month) | month the review covers |
| `overall`, `delivery`, `core`, `sectorial` | numeric(5,4) | SD-3676 |
| `sector_snapshot` | jsonb | |
| `assignment_details`, `written_review` | text | |
| `shared_criteria` | text[] | criterion ids ticked under Client Awareness ("Shared with manager") |
| `submitted_at`, `decided_at` | timestamptz | |

### `pl2_review_events` — append-only
`id, review_id, event, actor_type ('internal'|'manager'|'system'), actor_id, message, created_at`.
Immutable at the storage layer (no UPDATE / DELETE grant). Inbox, profile chips and audit read from here.

---

## 2. State machine (PL-BE-08)

```
            CX Submit                     Manager Publish (approve mode)
  (none) ───────────────▶ submitted_to_manager ─────────────────────────▶ approved_by_manager
                               │   │
                               │   └── CX "Approve on behalf" (manual, confirm) ─▶ approved_by_cx
                               │
                               └── CX Withdraw (message required) ─▶ withdrawn

  (none) ── Manager Publish (create mode) ──▶ submitted_by_manager
```

| From | Action | Actor | To | Event label | Email |
|---|---|---|---|---|---|
| — | Submit | internal | `submitted_to_manager` | — (no Inbox chip) | #01 → manager |
| `submitted_to_manager` | Publish | manager (addressee) | `approved_by_manager` | `Approved by manager` | #02 → customerexperience@ |
| `submitted_to_manager` | Approve on behalf | internal | `approved_by_cx` | `Approved by CX team` | #05 → manager |
| `submitted_to_manager` | Withdraw | internal | `withdrawn` | — | #04 → manager |
| `submitted_to_manager` | Send reminder | internal | (unchanged) | — | #03 → manager |
| — | Publish (create) | manager | `submitted_by_manager` | `Submitted by manager` | #06 → customerexperience@ |

Every other transition → `409 invalid_transition`.

### Rules
- **No automatic approval.** No scheduled job touches review status. The 14 days exists only as copy in #01.
- **Counting:** only `approved_by_manager`, `approved_by_cx`, `submitted_by_manager` count toward bench rating, Trust Rating, analytics and alerts. `submitted_to_manager` and `withdrawn` never count.
- **One pending per (engineer, bench, manager).** A second Submit → `409 review_pending`. The review form's bench dropdown shows that bench disabled with a "Pending approval" chip (SD-3696).
- **Managers cannot withdraw.** Any manager-scoped call to withdraw → `403`.
- Manager Publish in approve mode may change ratings; store the final values and an `edited_by_manager: true` flag on the event when any rating differs from the CX submission.
- Withdrawn reviews: links from #01 / #03 resolve to the **Review removed** page (`GET /api/pl2/reviews/{id}/public-state` → `{ "state": "withdrawn" }`).

---

## 3. Endpoints

### `POST /api/internal/pl2/reviews` — CX Submit
```json
{ "engineerId": "e-12", "benchId": "b-7", "managerId": "m-3", "periodMonth": "2026-11-01",
  "ratings": [ { "criterionId": "delivery.on_time", "value": 4 } ],
  "sharedCriteria": ["core.communication"],
  "assignmentDetails": "…", "writtenReview": "…" }
```
`201` → review with `status: "submitted_to_manager"`. Validation per SD-3676 §6, plus: engineer has an **active placement** on the bench (`422 engineer_not_on_bench`), manager holds a Manager/Admin role on the bench (`422 manager_not_on_bench`).

### `POST /api/manager/pl2/reviews/{id}/publish` — approve mode
Body: final `ratings`, `writtenReview`. Caller must be the addressee → else `403`. Status must be `submitted_to_manager` → else `409`.

### `POST /api/manager/pl2/reviews` — create mode
Same body as CX Submit minus `managerId`/`sharedCriteria`. → `submitted_by_manager`. Create is refused (`409 all_benches_pending`) when every active bench of the engineer the manager sees already has a pending review addressed to them — the UI shows Create Review disabled with a tooltip in that case.

### `POST /api/internal/pl2/reviews/{id}/approve-on-behalf`
No body. → `approved_by_cx`, #05.

### `POST /api/internal/pl2/reviews/{id}/withdraw` · `…/reminders`
Body `{ "message": "…" }` — PL-BE-09 (required, 1–500 chars, 24 h reminder cooldown).

### `GET /api/{dash}/pl2/reviews/{id}`
Full review + `events[]` (newest last). Manager scope per PL-BE-10.

```json
{ "id": "r-9", "status": "approved_by_manager",
  "overall": { "score": 4.2, "band": 4 },
  "categories": { "delivery": {"score":4.3,"band":4}, "core": {"score":4.0,"band":4}, "sectorial": [ … ] },
  "eventChip": "Approved by manager",
  "events": [ { "event": "submitted", "actorType": "internal", "actorName": "Castillians CX Team", "at": "…" },
              { "event": "approved_by_manager", "actorType": "manager", "actorName": "Elena Kovač", "at": "…" } ] }
```

### Actor naming
| `actorType` | Display |
|---|---|
| `internal` | **Castillians CX Team** — never the individual's name |
| `manager` | the manager's full name |
| `system` | **Castillians System** (not used for status changes in this release) |

---

## 4. Concurrency (§G5)
- Publish, approve-on-behalf and withdraw on the same review: first wins, the rest get `409 invalid_transition` with the current status. Use `SELECT … FOR UPDATE` on the review row.
- Submit vs Submit for the same (engineer, bench, manager): unique partial index `WHERE status = 'submitted_to_manager'`.

---

## 5. Test cases worth writing first

1. Submit → Publish → status `approved_by_manager`, events [submitted, approved_by_manager], #01 then #02 sent.
2. Submit → wait 15 days → status still `submitted_to_manager` (no job exists).
3. Submit → Approve on behalf → `approved_by_cx`, #05 sent, counts toward bench rating.
4. Submit → Withdraw with empty message → `422`; with message → `withdrawn`, #04 body = message.
5. Manager calls withdraw → `403`.
6. Second Submit same (engineer, bench, manager) → `409 review_pending`.
7. Publish and Withdraw race → exactly one succeeds.
8. Pending review never changes bench rating / Trust Rating; approving it does.
9. #01 link after withdrawal → Review removed state.

---

## Reference
- Jira: SD-3677 · Brief: PL-BE-08, PL-BE-09, PL-BE-10
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Internal → Engineers → Inbox / Performance Log pending rows; Manager → Performance → View & Approve Review; prototype bar → Review removed page
- Emails: `prototype/engine-v2-performance-log-2.0/emails.html` #01–#06
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §2 Inbox, §3, §7; change log 11 Dec (no auto-approval)

## Change log
- **2026-12-11:** Rewritten to full depth.
