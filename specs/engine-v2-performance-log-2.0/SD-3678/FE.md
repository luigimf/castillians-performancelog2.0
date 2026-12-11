# FE — Trust Rating (display and "How it's calculated")

Angular handoff for **SD-3678** (shared with SD-3679). The star everywhere it appears, its tooltip, and the "How it's calculated" modal.

> Read **§S** of `../ENGINEERING-BRIEF.md` first. The Engineer dashboard uses a **How it's calculated** button + modal (SD-3711); there is no Breakdown tab.

---

## 1. Design-system components

| Component | Used for | Status |
|---|---|---|
| `StarScore` | ★ `#F5B301` + score 1 dp | ⬜ new shared |
| `InfoTooltip` | Explanations in the modal | ⬜ shared |
| `Modal` (35px ×, hover darkens) | How it's calculated | ✅ |
| `Button` 35px tertiary | `How it's calculated` | ✅ |
| `AvatarStack` | Latest 3 reviewers / referees | ⬜ new |

---

## 2. Models

```ts
export interface TrustBreakdown {
  trustRating: number | null;
  weighting: { clientReviews: number; references: number; basis: 'ramp' | 'historic_80_20' | 'references_only' };
  clientReviews: { score: number | null; count: number; count20: number; count10: number;
                   latestReviewers: { name: string; avatarUrl: string }[] };
  references: { score: number | null; count: number; latestReferees: { name: string; avatarUrl: string }[] };
  nextStep: { reviewsToNextWeight: number; nextWeight: number } | null;
}
```

---

## 3. The star (PL-FE-03)

- One filled star + score, 1 dp, beside the engineer's name. **No** "Trust rating" text, **no** pills, never `0.0`.
- `trustRating: null` → render nothing (no star, no dash).
- Where: profile and review headers, Inbox rows, Performance Log cards, Manager Performance cards, Virtual Bench engineer cards, Engineer Finder, engineer search options + selected chips, Compare headers, Rankings rows (in the hover card only), hover cards, Actions engineer pickers, Review removed page.
- Tooltip on the star (Internal / Manager): "Trust Rating: the engineer's overall rating across performance reviews for all Virtual Benches they've serviced, and their qualifying references. Based on n reviews and m references." **Not** shown on Engineer dashboard headers.

---

## 4. "How it's calculated" modal

- Trigger: `How it's calculated`, 35px tertiary, right of each tab card header on the Engineer dashboard (Analytics, Reviews, References).
- Opens **centred**, 480px wide; greys only except stars (amber).

```
[avatar] Name  ★ 4.0
How your Trust Rating is calculated

┌ Client reviews ─────────────┐  ┌ Vetting references ────────┐
│ ★ 3.8   [60%]   (i)          │  │ ★ 4.4   [40%]   (i)         │
│ 2 reviews                    │  │ 3 references                │
│ ▬▬▬▬▬ ▬▬▬ ▬▬  Criteria 2.0   │  │ ▬▬▬ ▬▬▬ ▬▬▬                 │
│ ▬▬▬ ▬▬▬ ▬▬▬  Criteria 1.0 *  │  │                             │
└──────────────────────────────┘  └─────────────────────────────┘
```

| Element | Rule |
|---|---|
| % chips | `weighting` × 100, whole numbers |
| Strip greys | `#A8A8A8` / `#C9C9C9` / `#E3E3E3` |
| Criteria 2.0 strip | 50 · 30 · 20; shown only when `count20 > 0` |
| Criteria 1.0 strip | thirds; shown only when `count10 > 0` |
| References strip | thirds |
| (i) tooltip | how that side is scored + `AvatarStack` of latest 3 (newest first), no names |
| Segment hover | name, weight, one-line description, "From n reviews on Criteria 2.0" / "From n references" |
| No reviews (`references_only`) | Client reviews card hidden; note: client reviews start to count once managers approve reviews — 40% after 1, rising to 80/20 from 4 |
| Labels | sentence case, no uppercase |

No accordions. No "Rating by category" section (lives on the tabs — SD-3709 / SD-3710).

---

## 5. States

| State | UI |
|---|---|
| Loading breakdown | modal opens with skeleton cards at final size |
| Error | inline "We couldn't load this. Try again." + retry; modal stays open |

---

## 6. Prototype parity

| Open | State | Compare |
|---|---|---|
| Engineer dashboard → any tab → How it's calculated | **Paolo Torres** | Ramp %, 2.0 strip only |
| same | **Aham Dean** | 80 / 20, 2.0 and 1.0 strips |
| same | **References only** | Client card hidden + note |
| Internal → Inbox, Performance Log; Manager → Performance; Engineer Finder | any | Star size, colour, gap to name, null case |
| Profile header | Internal / Manager | Star tooltip copy |
| Modal at ≤640 | | Cards stack full width |

---

## Reference
- Jira: SD-3678, SD-3679 · Brief: PL-BE-03, PL-BE-04, PL-FE-03
- `repo/specs/performance-log-2.0/HANDOFF-LOG.md` §5a; change log 2–3 Dec

## Change log
- **2026-12-11:** Rewritten to full depth.
