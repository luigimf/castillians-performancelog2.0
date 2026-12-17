# FE — Bench-specific rating and rating band colours

Angular handoff for **SD-3681**. The `RatingPills` component and where bench ratings appear.

> Read **§S** of `../ENGINEERING-BRIEF.md` first.

---

## 1. `RatingPills` — shared component

```ts
@Input() score: number | null;
@Input() band: 1 | 2 | 3 | 4 | 5 | null;   // from the API — never computed here
@Input() size: 'card' | 'compact' = 'card';
@Input() showScore = true;
```

| Size | Segment | Gap | Score text |
|---|---|---|---|
| `card` | 14 × 7px, radius 2 | 3px | Bricolage 700 15px, 8px after bar |
| `compact` (narrow cards ≤520px container) | 12 × 6px | 3px | 13px |

- Segments filled = `band`; fill colour = bar colour for that band; unfilled `#EDEDED`.
- Score text `#141313`, 1 dp.
- `score: null` → component renders nothing; the host decides the empty copy.

### Colours (PL-BE-06)
| band | Pill / chip | Bar |
|---|---|---|
| 1 | `#C9301F` | `#C62F1F` |
| 2 | `#E0662E` | `#DD632D` |
| 3 | `#EDAF05` | `#E3A70C` |
| 4 | `#6ACC5A` | `#5BC957` |
| 5 | `#0BC498` | `#19BF97` |

Review-page rating buttons switch colour instantly on hover — no fade between colours.

---

## 2. Where bench ratings appear

| Surface | Format | Empty state |
|---|---|---|
| Manager → Virtual Bench engineer cards (Activated tab), after a 1px divider | label "Bench rating" + `RatingPills` + figure (20px); tooltip "<Bench> · Based on n reviews" | hidden |
| Manager → Performance pending-review and bench cards, under the bench name | **figure only** (tooltip "Bench rating: from approved reviews on this Virtual Bench only. Based on n reviews.") | "No reviews on this bench yet" |
| Internal → Inbox review strips, Alerts, Find a review, review headers | **figure only**, under the bench name | hidden |
| Manager / Internal profile → Virtual Bench dropdown | `RatingPills` + figure beside each bench | no rating |
| Analytics bench lists (Manager, Engineer, Internal Engineers tab, Clients bench engineers) | `RatingPills` + figure (number close to the pills) | "No reviews on this bench yet" |

Never stars for a bench rating; never pills for the Trust Rating (PL-FE-03).

Figure-only label: "Bench rating" Montserrat 500 12px `#787878`, figure Bricolage 700 12px ink, 6px gap. On narrow Virtual Bench cards (container ≤520px) the pills line moves onto its own line under the avatar, styled as a chip, pills scaled to fit.

---

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

| Open | State | Compare |
|---|---|---|
| Manager → Virtual Benches → bench → Engineers → Activated | Rachel Ortiz | Divider, pills, "Based on n reviews"; hidden when 0 |
| same at ≤520px container | | Chip on own line, compact pills |
| Manager → Performance | James Whitmore (nothing pending) | Bench cards, empty copy |
| Engineer → Analytics | Paolo Torres | One rating per bench |
| Review page | any | Pill colours per value; instant hover |

---

## Reference
- Jira: SD-3681 · Brief: PL-BE-05, PL-BE-06, PL-FE-03
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5a; change log 25 Nov, 3 Dec

## Change log
- **2026-12-12:** Format by surface, checked against the prototype: figure only on Manager Performance cards, Inbox strips, Alerts, Find a review and review headers; pills on Virtual Bench engineer cards, dropdowns and analytics lists.
- **2026-12-11:** Rewritten to full depth.
