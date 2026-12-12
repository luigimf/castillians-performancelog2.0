# BE — Separate reference ratings from Performance Log ratings

Backend specification for **SD-3680**. Today historic Performance Log reviews (from clients) are counted inside the vetting score. This story splits them so references feed only the references part of the Trust Rating and Performance Log reviews feed only the client-reviews part.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Blocks SD-3678, SD-3679, SD-3682, SD-3687.

---

## 1. Target model

| Collection | Contents | Source | Feeds |
|---|---|---|---|
| `reference_ratings` | One row per submitted **vetting reference** (professional referee), 1.0 criteria | Zoho | References part (`R`) of Trust Rating; "skills, rated by references" |
| `performance_ratings` | One row per **client review**: historic Performance Log (1.0) + Performance Log 2.0 | Performance Log store + `pl2_reviews` | Client-reviews part (`P`); "skills, rated by clients"; analytics |

Never pooled into one figure anywhere (PL-BE-02).

### `reference_ratings` (view or table, refreshed from Zoho)
`engineer_id, reference_id, referee_name, referee_company, role, period_from, period_to, submitted_at, technical jsonb, job_specific jsonb (keyed by vertical), interpersonal jsonb, overall numeric(5,4)`

### `performance_ratings_v1` (historic, read-only)
`engineer_id, review_id, client_id, bench_id nullable, manager_name, reviewed_at, technical, job_specific, interpersonal, overall`

---

## 2. Migration

One idempotent job, safe to re-run.

1. For every engineer, read the current vetting score and its contributing rows.
2. Classify each row by **source**: `reference` (Zoho reference record) or `performance_log` (Performance Log review). A row that can't be classified is **not guessed** — it goes to `migration_unclassified` and blocks that engineer's switch-over.
3. Write `performance_log` rows to `performance_ratings_v1`; leave `reference` rows in the reference collection.
4. Recompute `R` (references only) and the Trust Rating (SD-3678 / SD-3679).
5. Write an audit row per engineer: `engineer_id, old_vetting_score, new_references_score, moved_count, unclassified_count, run_at`.

- **No deletes.** Historic reviews stay readable on profiles.
- Running twice produces the same result (keyed on source ids).
- The audit table is the input to the comparison report (SD-3687).

---

## 3. Read paths that change

| Consumer | Before | After |
|---|---|---|
| Vetting score / references part `R` | references + Performance Log | **references only** |
| Trust Rating `P` (historic engineers) | — | historic 1.0 + approved 2.0 (SD-3679) |
| References tab ("skills, rated by references") | mixed | references only |
| Reviews tab ("skills, rated by clients") | — | client reviews only (SD-3682) |
| Engineer Vetting References tab list | Zoho | unchanged |

Any query that still reads the old combined score after the switch is a defect — grep for it.

---

## 4. Test cases worth writing first

1. Engineer with 3 references + 2 Performance Log reviews → `R` uses 3 rows; `performance_ratings_v1` has 2.
2. Re-run migration → no duplicates, same audit numbers.
3. Unclassifiable row → engineer stays on the old score, listed in `migration_unclassified`.
4. Engineer with references only → `R` unchanged, `moved_count 0`.
5. Engineer with Performance Log only → `R` null, Trust = `P` (SD-3679 §2).

---

## Reference
- Jira: SD-3680 · Brief: PL-BE-02, PL-BE-03, §A1
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5a (B, "BE / work item needed")

## Change log
- **2026-12-11:** Rewritten to full depth.
