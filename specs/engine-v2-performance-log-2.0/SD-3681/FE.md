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

| Dashboard | Surface | Empty state |
|---|---|---|
| Manager | Virtual Bench engineer cards (Activated tab only): pills + score + "<Bench> · Based on n reviews", after a divider | line hidden |
| Manager | Performance cards (nothing pending): one card per visible bench | "No reviews on this bench yet" |
| Manager / Internal | Profile Virtual Bench dropdown: rating beside each bench | option shows no rating |
| Engineer | Performance → Analytics: one per bench | "No reviews on this bench yet" |
| Internal | Inbox / Alerts / Actions review strips: under the bench name | hidden |

Never stars for a bench rating; never pills for the Trust Rating (PL-FE-03).

On narrow cards (container ≤520px) the bench rating moves onto its own line as a chip under the avatar, `compact` size.

---

## 3. Prototype parity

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
- `repo/specs/performance-log-2.0/HANDOFF-LOG.md` §5a; change log 25 Nov, 3 Dec

## Change log
- **2026-12-11:** Rewritten to full depth.
