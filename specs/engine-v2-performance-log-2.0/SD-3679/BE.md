# BE — Trust Rating: engineers with Performance Log history
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.


Backend specification for **SD-3679**. The fixed 80 / 20 path for engineers who already have historic Performance Log (1.0) reviews. Same function and storage as SD-3678.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Depends on SD-3680 (reviews split from references), SD-3678.

---

## 1. Who takes this path

`hasHistoric(e)` = the engineer has **≥1 historic Performance Log review** after the SD-3680 split. Decided per engineer at each recompute; once true it stays true (historic reviews are never deleted).

## 2. Calculation

```
P     = mean( overall of each historic 1.0 review   (equal thirds, PL-BE-02)
            ∪ overall of each approved 2.0 review  (50/30/20,     PL-BE-01) )
R     = references-only score (SD-3680)
Trust = 0.8·P + 0.2·R          // basis 'historic_80_20', no ramp
```

- Each review is scored **on its own scheme first**, then all review overalls are averaged **per review** (not per bench). This differs deliberately from SD-3678, where P is a mean of bench ratings.
- No references → `Trust = P`. No reviews possible here by definition.

### Worked example
| Source | Overalls | |
|---|---|---|
| Historic 1.0 | 4.0, 4.3, 3.7 | |
| Approved 2.0 | 4.5 | |
| P | (4.0 + 4.3 + 3.7 + 4.5) ÷ 4 | 4.125 |
| R | | 4.6 |
| Trust | 0.8·4.125 + 0.2·4.6 | 4.22 → **4.2** |

## 3. Launch impact

Historic Performance Log reviews used to sit inside the vetting score. After SD-3680 they leave it, so `R` changes and many Trust Ratings move. The pre-launch comparison report (SD-3687) lists every movement before go-live.

## 4. Breakdown payload

Same endpoint as SD-3678 §4 with `basis: "historic_80_20"`, `count10 > 0`, `nextStep: null`.

## 5. Criteria presentation (data the UI needs)

Profiles and analytics for these engineers return both sets: 2.0 categories **and** 1.0 groups (Technical · Job-specific per vertical · Interpersonal), averaged across client reviews only (SD-3682). No switcher.

## 6. Test cases worth writing first

1. Worked example → 4.2.
2. Engineer with history and 0 approved 2.0 reviews → 0.8·(1.0 mean) + 0.2·R, basis `historic_80_20` (never the ramp).
3. Approving a 2.0 review adds one more overall to the per-review mean.
4. Engineer without history never takes this path even with 10 reviews.

## Reference
- Jira: SD-3679 · Brief: PL-BE-02, PL-BE-03
- Prototype persona **Aham Dean** (Engineer dashboard → How it's calculated shows 80 / 20 and a Criteria 1.0 strip)
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5a (B)

## Change log
- **2026-12-11:** Rewritten to full depth.
