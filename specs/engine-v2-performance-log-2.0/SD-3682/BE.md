# BE — Skill averages by source (references vs clients, 1.0 and 2.0)

Backend specification for **SD-3682**. The "skills, rated by references" and "skills, rated by clients" collections on every profile, and the Top performing / Needs improvement lists.

> `PL-BE-nn` → `../ENGINEERING-BRIEF.md`.

Depends on SD-3676, SD-3680. Consumed by SD-3693, SD-3697, SD-3702, SD-3709, SD-3710, SD-3720.

---

## 1. Rules

- Two collections, **never pooled**: `byReferences` (Zoho references only) and `byClients` (approved client reviews only).
- Every figure is a **mean of individual ratings** for that skill across the source's reviews / references, 1 dp, with `band` (PL-BE-06) and `count`.
- **Sectorial:** one block per sector (PL-BE-01). **Job-specific:** one block per vertical (PL-BE-02).
- `byClients` 1.0 groups are returned **only** when the engineer has historic Performance Log reviews (SD-3679).
- Viewer scoping of `byClients` (`byReferences` is never scoped):

| Viewer | Reviews included |
|---|---|
| Internal | all approved |
| Engineer (self) | all approved |
| Manager dashboard | approved reviews on visible benches only (PL-BE-10) |
| Public vetted profile | approved reviews on benches the engineer is **no longer activated on** (PL-BE-10a) |

---

## 2. Endpoint

### `GET /api/{dash}/engineers/{id}/skills`
```json
{
  "byReferences": {
    "count": 3,
    "groups": [
      { "group": "technical", "label": "Technical Skills", "vertical": null, "score": 4.4, "band": 4,
        "skills": [ { "label": "Kubernetes", "score": 4.7, "band": 5, "count": 3 } ] },
      { "group": "job_specific", "label": "Job-Specific Skills", "vertical": "Cloud & DevOps", "score": 4.2, "band": 4, "skills": [ … ] },
      { "group": "interpersonal", "label": "Interpersonal Skills", "vertical": null, "score": 4.5, "band": 5, "skills": [ … ] }
    ]
  },
  "byClients": {
    "count": 7,
    "categories20": [
      { "id": "delivery", "label": "Delivery Track Record", "score": 4.1, "band": 4, "criteria": [ … ] },
      { "id": "core", "label": "Core Capability", "score": 3.9, "band": 4, "criteria": [ … ] },
      { "id": "sectorial", "label": "Sectorial Performance", "sector": "Fintech", "score": 4.6, "band": 5, "criteria": [ … ] }
    ],
    "groups10": [ /* same shape as byReferences.groups; [] when no historic reviews */ ]
  }
}
```
- Skills within a block sorted **high → low**, ties by label A–Z.
- Empty collection → `count: 0` and empty arrays (never omitted).

### `GET /api/{dash}/engineers/{id}/skills/ranked?order=top|needs_improvement`
Flat list across **every** 2.0 criterion and 1.0 skill (both sources' 1.0 skills come from clients only here — references are not in rankings), each with `group` secondary text (`Job-specific skills: <Vertical>`, `Sectorial Performance: <Sector>`). Used by Top performing / Needs improvement on Internal Clients, Internal Analytics, Manager Performance, Engineer Analytics.

---

## 3. Test cases worth writing first

1. References and client reviews never appear in the same figure.
2. Manager seeing 1 of 3 benches → `byClients` from that bench only; `byReferences` unchanged.
3. Public profile, engineer still on bench A, left bench B → only bench B reviews in `byClients`.
4. Two sectors → two sectorial entries, no pooled sectorial.
5. Engineer without historic reviews → `groups10: []`.
6. Ranked list includes 1.0 job-specific skills with vertical secondary text.

---

## Reference
- Jira: SD-3682 · Brief: PL-BE-01, PL-BE-02, PL-BE-10, PL-BE-10a
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §4a, §5a; change log 25 Nov, 3 Dec

## Change log
- **2026-12-11:** Rewritten to full depth. Public profile scope per PL-BE-10a.
