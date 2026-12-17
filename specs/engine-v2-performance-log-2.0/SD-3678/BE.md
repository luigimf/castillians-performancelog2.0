# BE — Trust Rating: engineers without Performance Log history
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.


Backend specification for **SD-3678**. The ramp calculation, when it recomputes, and the breakdown the UI shows. The historic 80/20 path is SD-3679; both share one function.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Depends on SD-3680 (references-only score), SD-3681 (bench ratings). Blocks SD-3687.

---

## 1. Calculation (PL-BE-03)

```ts
function trustRating(e): TrustResult {
  const R = referencesOnlyScore(e);                 // SD-3680; null if no references
  if (hasHistoric(e)) return historic8020(e, R);    // SD-3679
  const benches = benchRatings(e).filter(b => b.score !== null);   // SD-3681, approved only
  const n = approvedReviewCount(e);                 // across ALL benches, all clients
  const w = [0, 0.4, 0.6, 0.7, 0.8][Math.min(n, 4)];
  const P = benches.length ? mean(benches.map(b => b.score)) : null;
  if (P === null && R === null) return { trust: null, basis: 'none' };
  if (P === null || w === 0)   return { trust: R, basis: 'references_only', w: 0 };
  if (R === null)              return { trust: P, basis: 'ramp', w: 1 };   // see §3
  return { trust: P * w + R * (1 - w), basis: 'ramp', w };
}
```

| Approved reviews (all benches) | w (bench) | 1 − w (references) |
|---|---|---|
| 0 | 0 | 1.00 |
| 1 | 0.40 | 0.60 |
| 2 | 0.60 | 0.40 |
| 3 | 0.70 | 0.30 |
| 4+ | 0.80 | 0.20 — permanent |

- `n` counts **approved reviews**, not benches. Two reviews on one bench = n 2.
- `P` is the mean of **bench ratings** (each bench = mean of its approved reviews), not the mean of all reviews.
- Ramp weights live in config (`pl2_trust_ramp`), not code.

### Worked examples
| R | Bench ratings | n | w | Trust |
|---|---|---|---|---|
| 4.4 | — | 0 | 0 | **4.4** |
| 4.4 | 3.0 | 1 | 0.4 | 3.0·0.4 + 4.4·0.6 = 3.84 → **3.8** |
| 4.4 | 3.8 (2 reviews) | 2 | 0.6 | 4.04 → **4.0** |
| 4.4 | 3.5, 4.5 (1 + 2 reviews) | 3 | 0.7 | 4.0·0.7 + 4.4·0.3 = 4.12 → **4.1** |
| 4.4 | 2.0 (5 reviews) | 5 | 0.8 | 2.0·0.8 + 4.4·0.2 = 2.48 → **2.5** |

---

## 2. Recompute triggers

Event-driven, idempotent, same function for every trigger:

| Trigger | Source |
|---|---|
| Review → `approved_by_manager` / `approved_by_cx` / `submitted_by_manager` | SD-3677 |
| Review → `withdrawn` (only matters if it ever counted — it never does, but recompute anyway) | SD-3677 |
| Reference added / rating changed | Zoho sync |
| GT Status changed | Zoho sync (affects reference state, not the score) |
| Placement ended | does **not** change Trust Rating — ended benches still count |

Store on the engineer: `trust_rating numeric(5,4)`, `trust_basis`, `trust_weight`, `trust_computed_at`. Reads never compute live.

---

## 3. Edge cases

| Case | Result |
|---|---|
| No references, no reviews | `null` → UI shows no star |
| No references, ≥1 review | bench mean alone (`w` treated as 1) — rare; flag in the comparison report (SD-3687) |
| References, reviews all pending | `references_only` |
| Withdrawn review | never counted |
| Engineer left every bench | unchanged; history still counts |

---

## 4. Endpoints

`trustRating` (1 dp) is included on every engineer payload in the release: cards, lists, search options, tooltips, profile headers. Never recomputed per viewer (PL-BE-10 exception).

### `GET /api/{dash}/engineers/{id}/trust`
The breakdown for the "How it's calculated" modal (PL-BE-04).

```json
{
  "trustRating": 4.0,
  "weighting": { "clientReviews": 0.6, "references": 0.4, "basis": "ramp" },
  "clientReviews": { "score": 3.8, "count": 2, "count20": 2, "count10": 0,
                     "latestReviewers": [ { "name": "Elena Kovač", "avatarUrl": "…" } ] },
  "references": { "score": 4.4, "count": 3,
                  "latestReferees": [ { "name": "Mark Hill", "avatarUrl": "…" } ] },
  "nextStep": { "reviewsToNextWeight": 1, "nextWeight": 0.7 }
}
```
`nextStep` is `null` at 4+ reviews. On the Manager dashboard `latestReviewers` lists only reviewers on visible benches; the scores stay global.

---

## 5. Test cases worth writing first

1. Each row of the worked-examples table.
2. Approving the 4th review moves w 0.7 → 0.8; the 5th leaves it at 0.8.
3. A pending review changes nothing.
4. Manager viewer with 1 visible bench of 3 sees the same `trustRating` as Internal.
5. Ending a placement does not change the value.
6. Two triggers at once produce one consistent stored value (idempotent recompute).

---

## Reference
- Jira: SD-3678 · Brief: PL-BE-03, PL-BE-04, PL-BE-05
- Prototype: `trustFor` in the source file; persona **Paolo Torres** (ramp) and **References only** (w = 0)
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5a (A)

## Change log
- **2026-12-11:** Rewritten to full depth.
