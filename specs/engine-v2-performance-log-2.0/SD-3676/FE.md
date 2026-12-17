# FE — Performance Log 2.0: criteria and weighting

Angular handoff for **SD-3676**. How 2.0 and 1.0 criteria, categories, weights and sectors are labelled and grouped everywhere they appear. The review **form** itself is SD-3696 (Internal) and SD-3700 (Manager); this story owns the shared models, labels and the category / criteria presentation they and every profile reuse.

> Rules `PL-FE-nn` / `PL-S*` are in `../ENGINEERING-BRIEF.md`. Read **§S (prototype ↔ spec sync)** first.

---

## 1. Design-system components

| Component | Used for | Status |
|---|---|---|
| `RatingPills` (5-segment bar + score) | Individual review ratings, bench ratings | ⬜ shared, confirm exists |
| `StarScore` (★ + score) | Overall skill averages, Trust Rating | ⬜ new shared component |
| `InfoTooltip` (16px outline "i") | "About these criteria" | ⬜ shared |
| `Dropdown` (design system) | Sector / vertical pickers where shown | ✅ |

---

## 2. Models

```ts
export type CategoryId = 'delivery' | 'core' | 'sectorial';

export interface Category {
  id: CategoryId;
  label: 'Delivery Track Record' | 'Core Capability' | 'Sectorial Performance';
  weight: number;               // 0.5 / 0.3 / 0.2 — from the API, never a literal
  criteria: Criterion[];
}

export interface Criterion {
  id: string;
  label: string;
  description: string;
  sectorScoped: boolean;
}

export interface RatedValue {
  score: number | null;         // 1 dp from the API; null = no data
  band: 1 | 2 | 3 | 4 | 5 | null;
}

export interface SectorScore extends RatedValue { sectorId: string; label: string; }

export type Group10 = 'technical' | 'job_specific' | 'interpersonal';
export interface Group10Block extends RatedValue {
  group: Group10;
  vertical: string | null;      // job_specific only
  skills: { label: string; score: number; band: number }[];
}
```

`band` always comes from the API (PL-BE-06). The client never rounds a score to pick a colour.

---

## 3. Labels — exact copy

| Thing | Copy |
|---|---|
| 2.0 categories | `Delivery Track Record` · `Core Capability` · `Sectorial Performance` |
| 1.0 groups | `Technical Skills` · `Job-Specific Skills` · `Interpersonal Skills` |
| Secondary text, job-specific | `Job-specific skills: <Vertical>` (e.g. `Job-specific skills: Cloud & DevOps`) |
| Secondary text, sectorial | `Sectorial Performance: <Sector>` (e.g. `Sectorial Performance: Fintech`) |
| Weight chip (2.0) | `50% of 2.0 score` · `30% of 2.0 score` · `20% of 2.0 score` |
| Weight chip (1.0) | `⅓ of 1.0 score` |
| 1.0 tooltip | Copy from the prototype info icon next to the 1.0 heading — the earlier criteria; the platform has since moved to criteria that better reflect market performance. |

- **No vertical / sector tags or chips in criteria lists** (26 Nov). The vertical or sector is secondary text only.
- **No 1.0 / 2.0 switcher anywhere** (25 Nov). Both sets show together where the engineer has 1.0 data.

---

## 4. Sector rules in the UI

- Multi-sector engineer, headline beside per-sector figures: show `4.6 / 4.3` (each in its band colour) with **no** pill bar. Never an average.
- Single-sector: normal `RatingPills` / `StarScore`.
- The secondary text names the sector on every sectorial line, even when there is only one.
- **Sector names are sample data in the prototype.** Fintech, Telecommunications etc. are examples. The real sector is the client's Zoho **Industry** value (BE.md §3a), shown exactly as it comes from the API; never hard-code a sector list.
- **Client with no Industry:** the review can't be submitted. On `422 client_sector_missing`, keep the form as filled in and show the **error toast** (UI-STANDARD §4.6): title "Can’t submit yet", message "This client has no industry set yet. Ask the CX team to add it in Zoho, then submit again." The locked **Sector** field reads "Not set" with a red line under it: "No industry set for this client in Zoho. Ask the CX team to add it."
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- **Prototype:** on the review page, **Insight** stands in for a client with no Industry (its sample sector is kept elsewhere). Try it: Manager dashboard → signed in as Sinead Doyle → View & Approve Review → Publish review.

---

## 5. Overall figures

- Show the overall to 1 dp exactly as returned. Never recompute `0.5·D + 0.3·C + 0.2·S` in the client.
- Ratings are always **out of 5**. No percentages on any rating (emails included).

---

## 6. Prototype parity

| Open | State | Compare |
|---|---|---|
| Internal → Engineers → Create Review | any activated engineer | Category order, criterion labels + descriptions, weight chips |
| Engineer dashboard → Analytics | Signed in as **Aham Dean** | 2.0 categories row, then 1.0 groups row; secondary text format; tooltip on the 1.0 heading |
| Engineer dashboard → Analytics | **Paolo Torres** | No 1.0 row at all |
| Any profile → Reviews tab → bottom | Aham Dean | "skills, rated by clients": sectorial per sector, job-specific per vertical |
| Any of the above at ≤760 / ≤640 | | Category cards stack; criteria not boxed on mobile (SD-3709) |

---

## Reference
- Jira: SD-3676 · Brief: PL-FE-03, PL-FE-05, PL-BE-01, PL-BE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5, §5a; change log 25–26 Nov

## Change log
- **2026-12-17:** No-Industry state added to the prototype (Sector "Not set" + red line; error toast on submit).
- **2026-12-17:** Sector names in the prototype are sample data; real values from Zoho Industry. No-Industry client: submit blocked, error toast, form kept.
- **2026-12-11:** Rewritten to full depth.
