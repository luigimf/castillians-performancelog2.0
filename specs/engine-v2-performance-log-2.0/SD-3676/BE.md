# BE — Performance Log 2.0: criteria and weighting

Backend specification for **SD-3676**. The 2.0 criteria set, its weights, how a review is scored, and how the 1.0 criteria (references + historic Performance Log) are kept separate.

> **`PL-BE-nn` / `PL-FE-nn` are numbered rules in `../ENGINEERING-BRIEF.md`** (this release). `BE-nn` and §G are in `specs/PLATFORM-BRIEF.md` (platform).

Depends on nothing. Blocks SD-3677, SD-3678, SD-3679, SD-3681, SD-3682.

---

## 1. Data model

### `pl2_categories`
| column | type | notes |
|---|---|---|
| `id` | text PK | `delivery` · `core` · `sectorial` |
| `label` | text | `Delivery Track Record` · `Core Capability` · `Sectorial Performance` |
| `weight` | numeric(3,2) | `0.50` · `0.30` · `0.20` — **config**, sum must equal 1.00 (check constraint) |
| `sort` | int | 1, 2, 3 |

### `pl2_criteria`
| column | type | notes |
|---|---|---|
| `id` | text PK | stable key, e.g. `delivery.on_time` |
| `category_id` | FK → `pl2_categories` | |
| `label` | text | as shown on the review form |
| `description` | text | helper copy under the label |
| `sector_scoped` | bool | `true` only for Sectorial criteria |
| `client_awareness_default` | bool | pre-ticks "Share with manager" on the internal form |
| `active` | bool | retired criteria stay for history, never shown on new forms |
| `sort` | int | |

Seed the exact labels and order from the prototype review form (Internal → Engineers → Create Review). Do not rename.

### `pl2_review_ratings`
| column | type | notes |
|---|---|---|
| `review_id` | FK | |
| `criterion_id` | FK | |
| `sector_id` | FK, nullable | required when `sector_scoped`, else null |
| `value` | smallint | **1–5**, check constraint |
| PK | (`review_id`, `criterion_id`, `sector_id`) | |

`pl2_reviews.sector_snapshot` stores the client's sector(s) at submission, so later client edits never rewrite history.

---

## 2. Scoring (PL-BE-01)

```
categoryScore(c) = mean(value of every rating in category c)          // sectorial: per sector, see §3
overall          = Σ categoryScore(c) × weight(c)
```

- Compute and **store full precision** (`numeric(5,4)`). Round **half-up to 1 dp** only in the response's `display` fields.
- Every response that returns an overall also returns the three category figures used to produce it, so the client never recomputes.
- **Invariant (test it):** `round1(overall) == round1(0.5·round1(D) + 0.3·round1(C) + 0.2·round1(S))` for every review and every aggregate. The 20 Nov audit found per-sector figures outside the pooled figure (4.6 / 4.3 against 4.1) because two code paths averaged differently. One function, used everywhere.

### Worked example
| Category | Ratings | Score | × weight |
|---|---|---|---|
| Delivery | 4, 5, 4 | 4.333 | 2.167 |
| Core | 4, 3 | 3.500 | 1.050 |
| Sectorial (Fintech) | 4, 4 | 4.000 | 0.800 |
| **Overall** | | | **4.017 → 4.0** |

---

## 3. Sectors

- A review is for one bench → one client → that client's sector(s) at submission.
- A client with **one** sector: Sectorial criteria are rated once.
- A client with **several** sectors: each sector-scoped criterion is rated **per sector**; the Sectorial category score for the review is the mean across all its sector ratings (it is still one review).
- **Engineer-level** sector figures (profiles, analytics) are **per sector, never pooled**. Response shape:

```json
"sectorial": [
  { "sectorId": "fintech", "label": "Fintech", "score": 4.6, "band": 5 },
  { "sectorId": "telco",   "label": "Telecommunications", "score": 4.3, "band": 4 }
]
```
- Per-sector figures use **only the engineer's active placements** (PL-BE-11). An engineer whose other sectors' benches have all ended is single-sector.

---

## 3a. Client sector field in Zoho (new — dev task)

Zoho has **no sector field or tag** on clients today, so Sectorial ratings have nothing to read. This story creates it.

- **Create** a field **Sector** on the Zoho client (Account) record: **multi-select picklist** (a client can be in several sectors).
- **Values** = the platform sector list (`pl2_sectors`, the same list the Analytics sector filter uses, e.g. Fintech, Telecommunications, Healthcare, Retail, Public Sector, Manufacturing). Zoho and the platform share one list: adding a sector is done in both, by id.
- **Sync** Zoho → platform client record on create / update (same sync path as other client fields); the platform stores sector ids, not labels.
- **Backfill** before launch: every client with an active bench has at least one sector. Export the list of active clients without a sector for the team to fill in Zoho.
- **History:** reviews keep `sector_snapshot` (§1); changing a client's sector later never rewrites past reviews.
- **No sector on a client:** behaviour to be confirmed with product before build (proposed: the review page shows Sectorial as unavailable and submit returns `422 client_sector_missing`, so CX fills the field first).
- **Test:** client with 0 / 1 / 2 sectors in Zoho → platform record, review form and `sector_snapshot` match.

---

## 4. Criteria 1.0 (PL-BE-02)

Kept in their existing stores; nothing in this story migrates them.

| Group | Source | Weight in 1.0 overall |
|---|---|---|
| Technical | Zoho references / historic Performance Log | ⅓ |
| Job-specific (per vertical) | same | ⅓ |
| Interpersonal | same | ⅓ |

- Job-specific skills come from the **job title → vertical** mapping in the existing 1.0 configuration. An engineer may hold several verticals; each is its own block, never pooled.
- The prototype's job-specific skills are **dummy data**. Use the real mapping.
- 1.0 and 2.0 scores are never combined into one category or overall (Trust Rating combines **overalls** only — SD-3678 / SD-3679).

---

## 5. Endpoint

### `GET /api/pl2/criteria?clientId={id}`
Form definition for a review on a bench of this client.

```json
{
  "categories": [
    { "id": "delivery", "label": "Delivery Track Record", "weight": 0.5,
      "criteria": [ { "id": "delivery.on_time", "label": "…", "description": "…", "sectorScoped": false } ] },
    { "id": "sectorial", "label": "Sectorial Performance", "weight": 0.2,
      "criteria": [ { "id": "sectorial.domain", "label": "…", "description": "…", "sectorScoped": true } ] }
  ],
  "sectors": [ { "id": "fintech", "label": "Fintech" } ]
}
```
- Active criteria only, in `sort` order.
- Weights are returned so the form's live overall preview uses server values.

---

## 6. Validation (on review submit / publish — consumed by SD-3696, SD-3700)

| Rule | Error |
|---|---|
| Every active criterion has a value (per sector when sector-scoped) | `422 ratings_incomplete` + `missing: [criterionId, sectorId?]` |
| Value is an integer 1–5 | `422 rating_out_of_range` |
| Criterion unknown or inactive | `422 criterion_invalid` |
| Sector not one of the client's sectors | `422 sector_invalid` |

Validation order per §G3: auth → scope → shape → business rules.

---

## 7. Test cases worth writing first

1. Weights sum ≠ 1.00 → migration fails (check constraint).
2. Worked example in §2 returns `overall 4.0`, categories `4.3 / 3.5 / 4.0`.
3. Invariant in §2 holds over 1,000 random reviews.
4. Two-sector client: Sectorial rated per sector; engineer profile returns two sector figures, no pooled sectorial.
5. Engineer's second-sector bench ends → profile returns one sector figure.
6. Missing one sector-scoped rating → `422 ratings_incomplete` naming the criterion and sector.
7. Value `0`, `6`, `3.5` → `422 rating_out_of_range`.
8. Retired criterion still renders on an old review; absent from `GET /criteria`.

---

## Reference
- Jira: SD-3676 · Brief: PL-BE-01, PL-BE-02, PL-BE-06, PL-BE-11
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Internal → Engineers → Create Review (form), any profile → Performance card (category figures)
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5, §5a; change log 20 Nov (consistency audit), 25 Nov (1.0 in tools)

## Change log
- **2026-12-14:** §3a added: create the client Sector field in Zoho (multi-select), sync, backfill; Zoho has none today.
- **2026-12-11:** Rewritten to full depth.
