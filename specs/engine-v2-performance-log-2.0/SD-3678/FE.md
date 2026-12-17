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

- Trigger: `How it's calculated` (35px tertiary) at the right of each tab card header on the Engineer dashboard (Analytics, Reviews, References). Mobile: header stacks, button full width beneath.
- Opens **centred**; header = engineer avatar, name, ★ Trust Rating. Greys only, except amber stars.

**References-only engineers** (no approved reviews): a grey note card at the top (info icon) — title `Based on your vetting references for now`, body `Once managers on your Virtual Benches approve performance reviews, client reviews start to count: 40% after 1 review, rising to 80% client reviews and 20% references from 4 reviews.` The Client reviews card is not shown.

**Client reviews card** (white, 1px `#E5E5E5`, 12px, padding 20):
- Header row: `Client reviews` (Bricolage 600 17px) + info tooltip ("Performance reviews from managers on your Virtual Benches. Each is scored on the criteria it was given under, then all are averaged." + up to 3 latest reviewer avatars, stacked) · count line beneath (e.g. "53 reviews") · ★ + score (20px) · weight pill (28px, fully round, white, 1px ink, e.g. `60%`).
- **Criteria 2.0** (shown when the engineer has 2.0 reviews): label + info tooltip ("Current review criteria, weighted by category." + count). Weight list: Delivery Track Record **50%** · Core Capability **30%** · Sectorial Performance **20%**.
- **Criteria 1.0 · historic** (shown only with historic reviews): label + tooltip ("Performance Log reviews given before Criteria 2.0. Each skill group counts equally." + count). Weight list: Technical **⅓** · Job-specific **⅓** · Interpersonal **⅓**.

**Vetting references card** — same header pattern: `Vetting references` + tooltip ("The professional references that got you vetted, averaged." + up to 3 referee avatars) · count note · ★ + score · weight pill. **Each reference** list: Technical ⅓ · Job-specific ⅓ · Interpersonal ⅓ (tooltip "Each reference rates three skill groups, a third each.").

**Weight list** (`#FAFAFA`, 1px `#EDEDED`, 10px corners): each row = name (Montserrat 500 14px) + weight (Bricolage 700 15px); hover `#F2F2F2`; hover / tap shows a tooltip with the name · weight, a one-line description and the count. Above mobile the rows run horizontally (one equal column per item, weight on top, name beneath, hairline between); on mobile they stack (name left, weight right, hairline between rows).

No accordions, no bars, no "Rating by category" section (category overalls live on the Reviews and References tabs). Sentence case throughout.

## 5. States

| State | UI |
|---|---|
| Loading breakdown | modal opens with skeleton cards at final size |
| Error | inline "We couldn't load this. Try again." + retry; modal stays open |

---

## 6. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

| Open | State | Compare |
|---|---|---|
| Engineer dashboard → any tab → How it's calculated | **Paolo Torres** | Ramp %, Criteria 2.0 list only |
| same | **Aham Dean** | 80 / 20, Criteria 2.0 and 1.0 · historic lists |
| same | **References only** | Note card, no Client reviews card |
| Internal → Inbox, Performance Log; Manager → Performance; Engineer Finder | any | Star size, colour, gap to name, null case |
| Profile header | Internal / Manager | Star tooltip copy |
| Modal at ≤640 | | Cards stack full width |

---

## Reference
- Jira: SD-3678, SD-3679 · Brief: PL-BE-03, PL-BE-04, PL-FE-03
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5a; change log 2–3 Dec

## Change log
- **2026-12-12:** Modal section rewritten from the prototype: weight lists (not bars), card headers with weight pill, exact tooltip and note copy.
- **2026-12-11:** Rewritten to full depth.
