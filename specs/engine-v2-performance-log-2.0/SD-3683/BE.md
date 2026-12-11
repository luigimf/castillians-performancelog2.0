# BE — Alert rules

Backend specification for **SD-3683**. What raises an alert, its payload, and the per-user pin / dismiss state. The Alerts tab UI is SD-3694.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Depends on SD-3677, SD-3681. Consumed by SD-3684, SD-3690, SD-3694, SD-3716 (#08).

---

## 1. Alert kinds

| `kind` | Raised when | Group (tab) | Chip |
|---|---|---|---|
| `low_rating` | A criterion on a newly approved review is **1–3** | Reviews | band of the value |
| `recurring_low` | The same criterion, same engineer + bench, rated **1–2** in consecutive months (≥2) | Trends | "Rated 1 for n months running" (same value) or "Rated 1–2 for n months running" (mixed) |
| `declining` | A criterion drops vs the previous approved review on the same bench | Trends | 1–2 `Significant decline` (red) · 3 `Moderate decline` (amber) · 4–5 `Slight decline` (green) — coloured by the **new** value |
| `needs_improvement` | A criterion rises **to 3** from 1–2 | Trends | `Needs improvement (up from n)` amber |
| `improved` | A criterion rises to **4–5** from ≤3 | Trends | `Improved` green |
| `approval_pending` | A review is `submitted_to_manager` | Manager approvals | `Pending approval` amber + days waiting |
| `client_checkin` | A weekly satisfaction response rates a bench **Attention Required** or **Immediate Attention**, or **On Track** that improves on the previous week | Client feedback | `Immediate attention` (red) · `Attention required` (amber) · `On track` (green) |
| `reminder_sent` | CX sends #03 (receipt only) | Manager approvals | `Reminder sent` grey |

- Never sends anything to clients or engineers. No reminder is ever automatic.
- One alert per (kind, engineer, bench, criterion, review). Several responders on one check-in = one alert each.
- `approval_pending` is resolved automatically when the review leaves `submitted_to_manager`.

### Check-in colours (from the check-in email)
| Rating | Dot | Tag fill / text |
|---|---|---|
| On Track | `#10B77F` | `#E7F8F1` / `#0B7A55` |
| Attention Required | `#F59F0A` | `#FEF6E7` / `#7A5A12` |
| Immediate Attention | `#EF4343` | `#FDE9E9` / `#B42323` |

---

## 2. Data model

### `pl2_alerts`
`id, kind, engineer_id nullable (null for client_checkin), client_id, bench_id, review_id nullable, criterion_id nullable, value smallint nullable, previous_value nullable, months_running nullable, checkin jsonb nullable, title text, created_at, resolved_at nullable`

### `pl2_alert_user_state`
`alert_id, user_id, read_at, pinned_at, dismissed_at` — **per internal user**.

Titles are rendered server-side, e.g. `"Elena Kovač hasn't approved the review"`, `"<Manager> marked <Bench> as immediate action"`.

---

## 3. Endpoints

### `GET /api/internal/pl2/alerts?group=all|reviews|approvals|trends|checkins&q=&when=7d|30d|all&showDismissed=false&page=1`
```json
{ "page": 1, "pageSize": 20, "total": 46,
  "counts": { "all": 46, "reviews": 18, "approvals": 6, "trends": 17, "checkins": 5, "new": 16 },
  "pinned": [ /* alert */ ],
  "items": [ { "id": "a-1", "kind": "recurring_low", "title": "…",
               "engineer": { "id": "e-1", "name": "Aham Dean", "trustRating": 4.2, "avatarUrl": "…" },
               "client": { "id": "c-1", "name": "Amazon" }, "bench": { "id": "b-1", "name": "AWS" },
               "criterion": { "id": "…", "label": "…", "secondary": "Delivery Track Record" },
               "chip": { "label": "Rated 1–2 for 2 months running", "tone": "red" },
               "createdAt": "…", "read": false, "pinned": false, "dismissed": false,
               "action": { "id": "ac-3", "status": "in_progress" } } ] }
```
- `q` matches engineer, client and bench names.
- `counts` respect `q` and `when`, not `group`.

### `POST …/alerts/{id}/pin` · `…/unpin` · `…/dismiss` · `…/read`
### `POST …/alerts/dismiss-all` — body `{ "group": "…", "q": "…" }`; dismisses what the current filter shows. Confirm in UI.

---

## 4. Test cases worth writing first

1. Approve a review with a criterion at 2 → `low_rating`; second month at 1 → `recurring_low` "Rated 1–2 for 2 months running".
2. 2 → 3 → `needs_improvement (up from 2)`, never `improved`.
3. 3 → 4 → `improved`.
4. Pending review → `approval_pending`; manager publishes → alert resolved.
5. Check-in On Track with no change → no alert; On Track after Attention Required → green alert.
6. Dismiss by user A doesn't hide it for user B.

---

## Reference
- Jira: SD-3683 · Brief: PL-BE-06, PL-BE-08, PL-BE-13
- `repo/specs/performance-log-2.0/HANDOFF-LOG.md` §2 Alerts, §5; change log 18, 25 Nov

## Change log
- **2026-12-11:** Rewritten to full depth.
