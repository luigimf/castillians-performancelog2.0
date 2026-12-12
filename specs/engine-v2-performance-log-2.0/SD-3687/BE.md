# BE — Historical ratings comparison report (pre-launch)

Backend specification for **SD-3687**. A dry run, before launch, of every engineer's new Trust Rating next to their current vetting score. Nothing is published.

Depends on SD-3680, SD-3678, SD-3679.

## 1. Output — one row per engineer

| Column | Source |
|---|---|
| `engineer_id`, `name` | |
| `current_vetting_score` | today's combined score |
| `references_only_score` | SD-3680 `R` |
| `pl_v1_average` | historic Performance Log mean |
| `approved_reviews_2_0` | count |
| `reference_count`, `review_count_1_0` | |
| `weighting_applied` | `historic_80_20` · `ramp_w=0.4` … · `references_only` |
| `new_trust_rating` | SD-3678 / SD-3679 |
| `difference` | `new − current`, 1 dp |
| `band_change` | `true` when the rounded band differs |
| `flag` | `true` when `abs(difference) ≥ 0.3` **or** `band_change` |
| `unclassified_rows` | from the SD-3680 audit |

## 2. Rules
- Computed from live data with the launch rules; **read-only**, writes nothing back.
- Re-runnable; each run stored with `run_at`, kept as the audit record.
- Download as CSV (UTF-8, comma, header row) by internal Admins: `GET /api/internal/pl2/reports/trust-comparison?runId=latest` → `text/csv`.
- Launch proceeds once every flagged row is explained; unexplained shifts are treated as data issues (e.g. a review attributed to the wrong source).

## 3. Test cases
1. Engineer with history: weighting `historic_80_20`, difference matches SD-3679 example.
2. |difference| 0.29 → not flagged unless band changed.
3. Unclassified rows appear and the engineer is flagged.

## Reference
- Jira: SD-3687 · `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` change log 10 Dec

## Change log
- **2026-12-11:** Rewritten to full depth. Flag threshold 0.3 or band change (handoff log 10 Dec).
