# BE — Analytics aggregation
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.


Backend specification for **SD-3686**. One aggregation layer behind every graph, average and ranked list, so every figure agrees with the reviews a viewer can open.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Depends on SD-3681, SD-3685. Consumed by SD-3689, SD-3690, SD-3693, SD-3701, SD-3708.

---

## 1. Definitions (approved reviews only)

| Level | Value for a period |
|---|---|
| Placement (engineer × bench) | mean of that placement's approved review overalls in the period |
| Engineer | mean of their placements' values |
| Bench | mean of its engineers' placement values |
| Client | mean of its placements' values |
| All | mean of all placements' values in scope (equivalent to weighting each client by its engineer count, as in the prototype note) |

Placement windows (PL-BE-11) bound which periods a placement contributes to. Ended benches stop at their end date; history stays.

## 2. Periods

`range = month | quarter | year`. Series runs from the earliest period with data in scope to the current period. A period with no approved reviews → `null` point (line breaks / bridges as in the prototype, never 0).

## 3. Endpoint

### `GET /api/{dash}/pl2/analytics/series?scope=engineer|bench|client|all&id=&range=month&criterion=`
```json
{ "range": "month",
  "points": [ { "period": "2026-10", "label": "Oct 2026", "score": 3.9, "band": 4,
                "contributors": [ { "engineerId": "e-1", "name": "Aham Dean", "score": 4.1, "band": 4 } ] } ],
  "latest": { "score": 4.0, "band": 4 },
  "monthAverage": { "score": 4.0, "previous": 3.8 },
  "quarterAverage": { "score": 3.9, "previous": 4.0 } }
```
- `contributors` = the per-engineer values that make up that point (drives the hover / lock view).
- `criterion` optional → same series for one criterion / skill.
- Manager scope per PL-BE-10; Engineer = own placements.
- **Change chips per PL-BE-07b.** Return the latest and previous period values at full precision (`latest`, `previous` on each range); the client computes the difference (2 dp) and % (1 dp). `previous` is `null` when that period had no reviews.

### Previously subscribed clients
`finalRating` = client value in the month the **last** bench ended. Read-only.

## 4. Test cases worth writing first
1. Bench with two engineers 4.0 and 3.0 → bench 3.5, not the mean of all reviews.
2. Pending review never appears in any point.
3. Manager scope: client value excludes hidden benches.
4. Month with no reviews → `null` point.
5. Ended bench contributes up to its end month only.
6. Same engineer value appears identically on profile, analytics and Inbox (consistency across views).

## Reference
- Jira: SD-3686 · Brief: PL-BE-05, PL-BE-10, PL-BE-11
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §6

## Change log
- **2026-12-12:** "No % growth" replaced by PL-BE-07b: the graphs show the period change as a difference and a % (agreed with product).
- **2026-12-11:** Rewritten to full depth.
