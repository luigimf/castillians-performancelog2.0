# BE — Bench-specific rating and rating band colours

Backend specification for **SD-3681**. The per-bench rating, and the band colour rule applied to every rating on the platform.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Depends on SD-3676, SD-3677. Consumed by SD-3678, SD-3683, SD-3686, and every card / profile story.

---

## 1. Bench-specific rating (PL-BE-05)

```
benchRating(engineer, bench) = mean(overall of approved reviews on that bench)
approved = approved_by_manager | approved_by_cx | submitted_by_manager
```
- Full precision stored; `score` 1 dp in responses.
- `null` when no approved review exists on the bench.
- Computed over the **whole history** of the placement, including after the engineer has left the bench.

### Response shape (embedded wherever a bench appears)
```json
"benchRating": { "score": 3.8, "band": 4, "reviewCount": 2, "lastReviewAt": "2026-11-18" }
```
`null` when there are no approved reviews.

### Recompute
On every review status change into or out of the approved set (SD-3677). Stored per (engineer, bench) — reads never aggregate live.

---

## 2. Rating bands (PL-BE-06)

`band = round(score)` using half-up, clamped 1–5. Returned as an integer **with every rating** — reviews, criteria, categories, bench ratings, Trust Rating, skill averages, email payloads — so no client derives it.

| band | Pill / chip | Bar segment |
|---|---|---|
| 1 | `#C9301F` | `#C62F1F` |
| 2 | `#E0662E` | `#DD632D` |
| 3 | `#EDAF05` | `#E3A70C` |
| 4 | `#6ACC5A` | `#5BC957` |
| 5 | `#0BC498` | `#19BF97` |

Examples: 2.4 → 2, 2.5 → 3, 3.6 → 4.

### Scope — historic to today
The colours apply to **every** rating shown or entered on the platform, including surfaces outside this release:
- engineer profile pages (all dashboards, public vetted profile)
- review pages (Internal submit, Manager create / approve)
- **client and third-party manager reference review forms** (vetting references)
- charts, lists, emails

If any of those surfaces hard-code colours today, they move to `band`.

---

## 3. Test cases worth writing first

1. Two approved reviews 3.5 and 4.1 → `{ score: 3.8, band: 4, reviewCount: 2 }`.
2. One approved + one pending → only the approved counts.
3. Withdrawn review never counts.
4. No approved reviews → `benchRating: null`.
5. `band` for 2.45 → 2; 2.5 → 3; 4.96 → 5.
6. Engineer leaves the bench → rating unchanged, still returned on history views.

---

## Reference
- Jira: SD-3681 · Brief: PL-BE-05, PL-BE-06
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5a; change log 25 Nov (colours)

## Change log
- **2026-12-11:** Rewritten to full depth.
