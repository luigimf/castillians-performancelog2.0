# Engine V2: Performance Log 2.0 — Engineering Brief

Release **Engine V2: Performance Log 2.0** (Jira version 10436). Stories SD-3676 – SD-3720, one folder each in this directory (`FE.md` + `BE.md`).

> **`PL-BE-nn` / `PL-FE-nn` are numbered rules in this file.** Story specs cite them instead of restating them. Platform-wide interaction patterns (pagination contract, empty / loading / error states, validation order, concurrency, money and dates) are **§G of `specs/PLATFORM-BRIEF.md`** and apply unchanged.

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

**Prototype:** `prototype/engine-v2-performance-log-2.0/index.html` (emails: `emails.html`). Source file in the design project: `Engine V2: Performance Log 2.0.dc.html`.
**Living docs:** `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` (current state + dated change log) · `specs/ui-standard/UI-STANDARD.md` (UI standards).

---

# S. Prototype ↔ spec sync — read first

The largest bug class in the Engine V1 build (~25–29%) was **prototype / spec desync**: icons, type hierarchy, layout and styling that drifted from the design, and elements that were never specified (phantom chips, notes, lines). These rules exist to stop it.

### PL-S1 — Precedence
1. **Jira acceptance criteria** decide *what* is built.
2. **The prototype** decides *how it looks and behaves* — every value (size, colour, copy, order, breakpoint) not written in a spec is read from the prototype, never invented.
3. **`FE.md` / `BE.md`** add implementation detail and the exact values most likely to be got wrong.
4. If two of these disagree, **stop and raise it** on the story — do not pick one.

### PL-S2 — Nothing that is not in the prototype
No chip, note, divider, icon, tooltip, empty-state line or label is built unless it is in the prototype or a spec. "It looked like it needed one" is a bug.

### PL-S3 — Parity checklist per story
Every `FE.md` ends with a **Prototype parity** table: the screens to open, the state to put them in, and the exact values to compare. QA signs a story off against that table, at every breakpoint listed in PL-FE-02.

### PL-S4 — Change control (design side)
Any change made to the prototype after handoff is, in the same change: (a) re-bundled to `prototype/engine-v2-performance-log-2.0/`, (b) written into the affected `FE.md` / `BE.md` with a dated change-log line, (c) logged in `HANDOFF-LOG.md`, (d) if criteria changed, the Jira story is updated and moved back to **To Do** with a comment saying what changed. A prototype change without (b)–(d) is not a change.

**Before development starts** (now): criteria and specs are **replaced in place** with the current version — no "Outdated" text is kept. **Once a story is in progress:** the old criterion is kept as *Outdated on <date>* beside the new one, per the Jira conventions.

### PL-S5 — Prototype-only devices (never build)
The dark prototype bar (dashboard switcher, "Signed in as", "Review removed page" link), Tweaks panels, fixture data, derived stand-in phone numbers and placeholder URLs.

### PL-S6 — Product questions still open
None. Resolved 11 Dec: public profile review visibility (PL-BE-10a).

Resolved 11 Dec (Jira and specs replaced in place): Engineer dashboard uses **How it's calculated** button + modal, no Breakdown tab (SD-3707, SD-3711); email #01 notice "Please review and approve within 14 days…" (SD-3713); Inbox review-to-review % chip **stays** as in the prototype (PL-BE-07); profile tabs **Reviews · References · CV Summary · About**, default Reviews (SD-3697, SD-3702).

---

# A. Backend rules

## A1. Sources of truth

| Data | System | Notes |
|---|---|---|
| Vetting references (1.0 ratings, referee, role, company, period) | **Zoho** | Read-only from the platform. Never re-entered. |
| GT Status (Vetted / not) | **Zoho** | Drives reference Verified / Not verified (PL-BE-12). |
| Historic Performance Log reviews (1.0) | Existing Performance Log store | Read-only history; feeds Trust Rating 80% (PL-BE-03). |
| Performance Log 2.0 reviews, review events, alerts, actions, reminders, withdrawals | **New** Performance Log 2.0 tables | This release. |
| Clients, channel lineage (parent → child), benches, bench roles, placements (from / to) | Existing platform (Channel & Billing / Engine) | Lineage resolved transitively. |
| Client sector | **Zoho** client (Account) → existing **Industry** field (one value per client), synced to the client record (SD-3676 §3a). CX fills any missing Industry for clients with subscriptions. | Snapshotted onto each review at submission. |
| Internal users, role, team | Internal Admin (SD-3698) | |

## A2. Ratings

### PL-BE-01 — Criteria 2.0 and the review score
- Three categories, weights in config (`pl2_weights`): **Delivery Track Record 0.50 · Core Capability 0.30 · Sectorial Performance 0.20**. Never hard-coded in a screen or query.
- Every criterion is an **integer 1–5**. No half points, no 0, no N/A.
- Category score = mean of its criteria. Review overall = Σ(category × weight).
- **Store full precision; round half-up to 1 dp only for display.** Every displayed overall must equal 0.5·D + 0.3·C + 0.2·S of the category figures shown beside it (20 Nov audit — this was a real bug).
- Sectorial criteria are rated **per client sector**; the sector is snapshotted on the review. Sector figures are never pooled: a multi-sector engineer shows "4.6 / 4.3", not an average.

### PL-BE-02 — Criteria 1.0 (references + historic Performance Log)
- Technical · Job-specific · Interpersonal, **equal thirds**. 1.0 overall = mean of the three group averages.
- Job-specific skills belong to a **vertical** via the job title → vertical mapping; an engineer can hold several verticals. Display: secondary text `Job-specific skills: <Vertical>`. Never pooled across verticals.
- The prototype's job-specific skills and mapping are **dummy data** — use the existing 1.0 configuration.

### PL-BE-03 — Trust Rating
Global, one value per engineer, **never scoped to a viewer**.

```
hasHistoric = engineer has ≥1 historic Performance Log (1.0) review
n           = approved 2.0 reviews across all benches
w           = hasHistoric ? 0.8 : [0, 0.4, 0.6, 0.7, 0.8][min(n, 4)]
P           = hasHistoric
                ? mean(overall of every historic 1.0 review and every approved 2.0 review)   // each on its own scheme
                : mean(bench-specific rating of each bench with ≥1 approved review)
R           = references-only score (Zoho, 1.0 equal thirds)
Trust       = (w = 0) ? R : P·w + R·(1 − w)
```
- Example (no history): R 4.4, n = 2, P 3.8 → 3.8·0.6 + 4.4·0.4 = 4.04 → **4.0**.
- No references and no reviews → `null` (UI shows no star, never "0.0").
- Recompute on: review approved, review withdrawn, reference added / changed, GT Status change. Cache on the engineer record with `trust_computed_at`.
- Response also carries the **breakdown** used by the "How it's calculated" modal (PL-BE-04).

### PL-BE-04 — Trust Rating breakdown payload
```json
{
  "trustRating": 4.0,
  "weighting": { "clientReviews": 0.6, "references": 0.4, "basis": "ramp" },
  "clientReviews": { "score": 3.8, "count": 2, "count20": 2, "count10": 0,
                     "latestReviewers": [{ "name": "Elena Kovač", "avatarUrl": "…" }] },
  "references":    { "score": 4.4, "count": 3,
                     "latestReferees": [{ "name": "Mark Hill", "avatarUrl": "…" }] }
}
```
`basis` ∈ `ramp` | `historic_80_20` | `references_only`. `latestReviewers` / `latestReferees` max 3, newest first.

### PL-BE-05 — Bench-specific rating
- Per (engineer, bench): mean of **approved** 2.0 review overalls on that bench, display 1 dp; with `reviewCount` and `lastReviewAt`.
- No approved review → `null` (UI: hidden / "No reviews on this bench yet").
- Pending, withdrawn and draft reviews never count.

### PL-BE-06 — Rating bands (colours) — all ratings, historic to today
Band = rating **rounded to the nearest whole number**.

| Band | Pill / chip | Bar segment |
|---|---|---|
| 1 | `#C9301F` | `#C62F1F` |
| 2 | `#E0662E` | `#DD632D` |
| 3 | `#EDAF05` | `#E3A70C` |
| 4 | `#6ACC5A` | `#5BC957` |
| 5 | `#0BC498` | `#19BF97` |

Applies on every surface where a rating is shown **or entered**, including client and third-party reference review forms and emails. Return the integer `band` with every rating so the client never derives it.

### PL-BE-07 — Review-to-review change (Inbox strip only)
`round(((this − previous) ÷ previous) × 100)` using the 1-dp overalls shown; previous = the engineer's previous **approved** review on the **same bench**; `null` when none. Never across benches; never vs the Trust Rating.

### PL-BE-07b — Period change on analytics graphs
Applies to the four analytics graphs (Internal → Clients, Internal → Engineers → Analytics, Manager → Analytics, Engineer → Analytics) and the Clients overview averages. It shows how the **overall rating moved between two periods** of the selected range. It is not the review-to-review change (PL-BE-07).

- **Period value** = average of the approved reviews in that period for the series in view (client, bench, engineer or all). Month = that month; quarter = mean of the months in it that have reviews; year = same over the year. A period with no reviews is `null` (a gap), never 0.
- **Headline figure** = latest period value, 2 dp, `/ 5`.
- **Difference chip** = `latest − previous period`, signed, 2 dp: `+0.05 on last month` (`quarter` / `year` with the range). Green up, red down. When there is no pair to compare the chip is grey text instead (`month` / `quarter` / `year` to match the range), checked against the **full history**, not only the periods on screen:
  - latest period `null` (e.g. the bench has ended) → `No ratings this month`
  - previous period `null`, earlier ratings exist → `No ratings last month`
  - previous period `null`, no earlier ratings → `Nothing to compare yet`
  - no ratings at all → `No ratings yet`
- **Worked example.** Month view, Aug 3.80 → Sep 3.82: difference chip `+0.02 on last month`; % chip `(3.82 − 3.80) ÷ 3.80 × 100 = 0.53` → `↗ +0.5%`. If Aug had no reviews: `No ratings last month` and no % chip; Sep is never compared with Jul. Prototype: Engineer Dashboard → signed in as Paolo Torres → Performance → Analytics (or Manager Dashboard → Analytics → Paolo Torres) — he has no reviews in Aug 2026.
- **% chip** = `(latest − previous) ÷ previous × 100`, **1 dp**, with ↗ / ↘ (green up, red down, grey flat): `+1.5%`. Same pair as the difference chip; hidden whenever the difference chip shows grey text (either period `null`). Tooltip: `Change on last month: 3.71 → 3.76`.
- **Empty periods on the graph**: a `null` period between two rated periods is bridged — the line and fill run on to the next rated point, so there is no visible gap. No marker on it, grey x-axis label, hover tooltip `No ratings in Aug` (`No ratings yet` before the first rating). The bridge is visual only: the chips above still never compare across it.
- **Point tooltip** (hover / locked point): that point's value (2 dp), plus its difference (2 dp) and % (1 dp) vs the point before it; both omitted when the point before is `null`. On ≤640 the tooltip shows the difference only.
- **Clients overview** (SD-3689): Month average and Quarter average, each with a difference chip (1 dp); its tooltip gives the whole-number % (`+3% on last month`, `+2% on last quarter`). Quarter = mean of the three months.
- Compute on full precision; round for display only. These, and PL-BE-07, are the only percentages in the product. A rating itself is always out of 5, never a %.

## A3. Reviews

### PL-BE-08 — Review states and events
| `status` | Set by | Counts toward ratings |
|---|---|---|
| `submitted_to_manager` | CX Submit | No |
| `approved_by_manager` | Manager Publish (approve mode) | Yes |
| `approved_by_cx` | CX approve on behalf (manual) | Yes |
| `submitted_by_manager` | Manager Publish (create mode) | Yes |
| `withdrawn` | CX Withdraw (only from `submitted_to_manager`) | No |

- Every transition writes an immutable `pl2_review_events` row: `review_id, event, actor_id, actor_type ('internal'|'manager'|'system'), message?, created_at`.
- **Nothing is ever approved automatically.** There is no 14-day job. The 14 days is copy in email #01 only.
- Managers cannot withdraw. One `submitted_to_manager` review per (engineer, bench, manager) at a time — a second Submit is rejected `409 review_pending`.
- Event chip labels: `Submitted by manager` · `Approved by manager` · `Approved by CX team` (Manager dashboard: `Approved by Castillians CX Team`).

### PL-BE-09 — Reminder and withdraw messages
- Both require a **message, 1–500 chars after trim**; the prototype pre-fills the email body copy. Empty → `422 message_required`.
- Stored on `pl2_review_reminders` / `pl2_review_withdrawals` (who, which manager, review, text, sent_at) and rendered verbatim as the body paragraph of #03 / #04.
- Reminder cooldown: **24 h per (manager, bench)**. Inside it → `429 reminder_cooldown` with `retryAt`.
- Each sent reminder writes an Alerts receipt row (SD-3694).

## A4. Visibility

### PL-BE-10 — Manager-dashboard scope (server-side only)
A bench is visible iff **client in scope** (Manager / Viewer: own client; Admin: own client + all descendants in channel lineage) **and** role on bench (Admin: all benches on in-scope clients; Manager / Viewer: benches where they hold that role).
- Applies to every endpoint: lists, filters, profile, reviews, Find a review, analytics, search, counts.
- Out-of-scope data is **never sent**; filtering in the UI is a defect.
- No hints of hidden benches: no counts, no "+n more".
- Exception: Trust Rating (PL-BE-03) is always the full global value.
- Internal: unrestricted. Engineer: own benches only.

### PL-BE-10a — Public vetted profile
Client reviews on the public profile are **hidden while the engineer is still activated on that bench**. Once the placement ends (engineer left, or the bench ended), that bench's approved reviews are published to the public profile. "Skills, rated by clients" on the public profile is averaged over published reviews only. Trust Rating is always the full global value. This matches the review consent copy.

### PL-BE-11 — Placements
An engineer's placement on a bench has `from` and optional `to`, independent of the bench subscription. "Active" checks, analytics periods and review eligibility use the placement window. Left benches stay visible for history with a "Left Mon YYYY" chip.

## A5. References

### PL-BE-12 — Reference states
`request_sent` (referee hasn't rated; engineer dashboard only) · `verified` (engineer GT Status = Vetted in Zoho) · `not_verified` (submitted, GT Status ≠ Vetted). Verification is **per engineer** — all submitted references share it. Retired: Review pending check, Review unsuccessful, Review not verified (Proxycurl). Migration: derive every existing reference's state from GT Status.

## A6. Alerts, actions, emails

### PL-BE-13 — Emails are event-driven, never scheduled — except #08
Only **#08 Weekly summary** is scheduled (Mondays 08:00 Europe/Malta (CET/CEST), skipped when nothing is open). Every other email fires on a user action. Engineers receive **no** Performance Log emails. All ratings in emails are out of 5, never percentages. Email CTAs follow platform **BE-30** (deep link → sign-in hop → redirect back).

---

# B. Frontend rules

### PL-FE-01 — Visual standards (from `UI-STANDARD.md`)
- Cards, fields, buttons: **1px `#E5E5E5` inset stroke, 12px radius**. Page background `#F9F9FB`.
- Buttons: page-header / filter-row actions **40px**; card / row / modal actions **35px**, `padding 0 12px`, Bricolage 600 14px, fill `#F8F8F8`, hover `#F2F2F2`; primary = ink fill, white text.
- Fields and dropdown triggers 40px, `padding 0 14px`, Bricolage 500 15px. Every dropdown is the design-system dropdown — **no native `<select>`**; closes on outside click.
- Client avatars rounded squares (~22% radius); people round.
- Transitions `300ms cubic-bezier(0.35, 0, 0.25, 1)`.
- Info icon: 16px outline circle, 1.4px stroke, `#787878`. Padlock: 14px outline, 1.5px stroke. No solid variants.
- Tooltips / hover cards: white, 1px `#E5E5E5`, radius 12, `0 8px 30px rgba(0,0,0,.10)`, top layer; on touch devices tap opens / tap elsewhere closes.
- Modal close: 35px square ×, hover darkens.

### PL-FE-02 — Breakpoints (container queries on the content column)
**≤1100 · ≤1024 (viewport: side panel → 60px top bar + drawer) · ≤1000 · ≤760 · ≤640.** Segmented tab rows become a full-width design-system dropdown at ≤760; page tabs become a dropdown at ≤640. Every story's parity table lists the widths that change its layout.

### PL-FE-03 — Trust Rating vs bench rating rendering
| | Trust Rating | Bench-specific rating |
|---|---|---|
| Glyph | one filled star `#F5B301` + score 1 dp | **Figure only**, "Bench rating 4.2" (Montserrat 500 12px `#787878` + Bricolage 700 ink): Manager Performance pending / bench cards, Internal Inbox strips, Alerts, Find a review, review headers. **Label + pills + figure:** Manager Virtual Bench engineer cards (Activated), Virtual Bench dropdowns, analytics bench lists |
| Never | pills, "Trust rating" label text, 0.0 | stars |
| Null | hidden | "No reviews on this bench yet" or hidden (per story) |

Overall skill averages (rated by references / clients, Rankings, Compare) are **stars**; individual review ratings are **pills**; bench ratings per the row above. Criteria averages scoped to benches or clients (**Manager → Analytics** "Rating by performance criteria", **Internal → Clients** "Rating by criteria") are **pills + score**, never stars: they are bench-review figures, not the global Trust Rating.

### PL-FE-04 — Shared hover cards
- **Engineer card** (avatar or name): 40px avatar + vetted badge, name + Trust Rating, email, phone, Based in + round flag.
- **Manager card**: 40px avatar, name, email and phone rows with icons.

### PL-FE-05 — Dates and copy
en-GB, 3-letter month: `18 Sep 2026` (never "Sept"). "Reviewed on" prefix not used on cards. Copy is taken from the prototype verbatim; do not paraphrase.

### PL-FE-07 — Design-system components: override to the standard
The bound Castillians Design System bundle still ships older values. Build with its components, but override them to `specs/ui-standard/UI-STANDARD.md`. The prototype applies these overrides with injected CSS that matches on inline styles — **do not copy that CSS**; set the values on the components (props, theme tokens or a component wrapper).

| DS component | Ships today | Build with |
|---|---|---|
| `Button` | 45px, 2px `#E5E5E5` border, 4px corners, Bricolage 16px; red primary | 40px (header / filter) or 35px (card / row / modal); 1px inset `#E5E5E5`; 12px; Bricolage 600 15 / 14px; ink primary |
| `Input` | 50px, 2px border, 6px, Montserrat 14–16px | 40px, 1px inset `#E5E5E5` (hover `#CFCFCF`, focus `#BDBDBD`), 12px, Bricolage 500 15px; search icon inset 15px, text 41px |
| `Select` | native select, 50px, 2px, 6px | **Not used.** Design-system dropdown only (`Dropdown.dc.html` values, UI-STANDARD §2.3) |
| `Card` | 2px border, 8px corners, 30px padding | 1px inset `#E5E5E5`, 12px; 30px padding (tab cards 24px) |
| `Checkbox` | 2px border, 4px | 1px border, 4px (checkbox only keeps 4px) |
| `Toast` | 15px corners, DS colours | Engine SuccessToast (UI-STANDARD §4.6) |
| `Pagination` | DS numbered pager | Arrow pager: 40px square buttons, "Page N of M" between (UI-STANDARD §2.6) |
| `StatusBadge`, `SkillTag` | 6px / 1px | Status chips 22px fully round; skill tags `#F8F8F8` / 1px `#EDEDED` |
| `Avatar` | round | People round; **clients rounded squares** (~22%) |

Section dividers inside cards: 1px `#EDEDED`, inset to the card padding.

### PL-FE-06 — Website footer
Every page ends with the existing castillians.com footer, even where the prototype omits it.

---

# C. Test personas (prototype "Signed in as")

| Persona | Use it to check |
|---|---|
| **Aham Dean** (Engineer) | Historic 1.0 + 2.0 → Trust 80/20 from launch; 1.0 categories shown beside 2.0 |
| **Paolo Torres** (Engineer) | 2.0 only → ramp |
| **References only** (Engineer) | 0 reviews → 100% references; no Reviews tab |
| **Rachel Ortiz** (Manager, Admin on Amazon) | Lineage Amazon → TD SYNNEX visibility |
| **James Whitmore** (Manager, Admin on TD SYNNEX) | Single-client scope; Admin sees Subscriptions and Organisation; TD SYNNEX is cobranded, so he also sees the cobranded panel |
| **Elena Kovač** (Manager, TD SYNNEX, cobranded) | Cobranded side panel and short footer (SD-3733) |

In the prototype these three managers are listed first in Manager Dashboard → Signed in as, labelled by type (Multi-client Admin, Single-client Admin, Cobranded), with "Welcome screen · after log in" right after them. The other managers are sample data only.

---

## Change log
- **2026-12-12:** PL-BE-07b added (period change chips on analytics graphs: difference + %, defined). PL-FE-03: criteria lists on Manager Analytics and the Internal Clients tab are pills.
- **2026-12-11:** Created. Sync protocol (§S) added after the Engine V1 bug analysis.
- **2026-12-12:** PL-FE-07 added (design-system overrides). PL-FE-03: bench rating format by surface — figure only on Performance / Inbox / Alerts cards and strips; pills on Virtual Bench engineer cards, dropdowns and analytics lists.
- **2026-12-11:** Four Jira ↔ prototype gaps resolved by replacing Jira and specs in place (pre-development: no Outdated text kept). Public profile visibility resolved (PL-BE-10a).
