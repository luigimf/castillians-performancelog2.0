# Performance Log 2.0 — handoff log

Running record of every design and logic decision in the **Performance Log 2.0** prototype (design page "Engine V2: Performance Log 2.0"; bundle `prototype/engine-v2-performance-log-2.0/index.html`). It is the source for the FE/BE specs written at handoff. Newest entries at the top of the change log; the sections above it describe the current state.

Cross-cutting UI standards (field/button heights, chips, avatars, spacing) are also logged in `specs/ui-standard/UI-STANDARD.md`.

---

## 1. Dashboards and navigation

| Dashboard | Who | Notes |
|---|---|---|
| Internal | Castillians CX team | Collapsible side panel: Performance, Manage V Benches, Channel & Billing, Engagements, Vetting, Managers & Clients; Admin at the bottom; user avatar + full name. Only Performance, Channel & Billing and Engagements are linked. |
| Manager | Client-side Manager / Admin users | Sees only the Virtual Benches of **their own client account** where they hold the Manager or Admin role. Same collapsible side panel as Internal: **Performance**, **Virtual Benches**, **Engineer Finder**, and for client Admins only **Organisation** and **Subscriptions** (the Platform Engine Manager pages; hidden for Managers and Viewers); avatar + full name at the bottom. |
| Engineer | The engineer | Their own profile, performance card, References and Performance Reviews. Cannot create reviews for themselves. |

- **Website footer on every page (all three dashboards).** Every page — including those not drawn with one in the prototype (Performance tabs, profiles, review pages, Admin, My profile, embedded platform pages, the Review removed page) — ends with the existing castillians.com website footer, unchanged. The prototype omits it for space; it is still required.
- The dark prototype bar (dashboard switcher, "Signed in as", "Review removed page") is a **testing aid only — not developed**.
- Page background is always `#F9F9FB`.

## 1a. Responsive layouts (FE — read before building any screen)

The prototype is the reference for **every breakpoint**, not just desktop. Many components change layout, not just size, as the content area narrows. FE must check each screen at the widths below in the prototype and reproduce the layout shown, rather than letting desktop layouts wrap naturally.

**Breakpoints** (measured on the **content area** — use container queries on the main column, not the viewport, so the side panel width is accounted for): **≤1100px**, **≤1024px** (viewport, side panel), **≤1000px**, **≤760px**, **≤640px**.

**Known layout changes (non-exhaustive — always confirm in the prototype):**
- **Side panel (≤1024px viewport):** 60px top bar (toggle + logo) and an overlay drawer; desktop rail/expanded panel hidden.
- **Page tabs (Clients / Engineers / Alerts / Actions, and profile tabs):** desktop = large tabs. ≤1024px = one row, tabs share the width (19px). ≤640px = full-width design-system **dropdown** (48px, 18px bold current tab; options include badges, e.g. "Alerts · 16 new").
- **Segmented tabs (≤760px):** every segmented tab row (Clients views, month/quarter/year, sort toggles, Inbox/Performance Log, Alerts tabs, criteria areas, Engineer Finder location) becomes a full-width design-system dropdown.
- **Actions rows, expand control (≤640px):** chevron button becomes full-width "See more / See less" + chevron.
- **Actions rows (≤1100px):** column headers hidden, cells labelled inline; chip + title + client • bench + manager on one centred row; Issue under Owner, Outcome under Priority. ≤640px: two columns, buttons full width; Create action / Mark all as resolved left-aligned.
- **Alerts (≤1100px):** CTAs drop to their own line under the alert, left-aligned with the text (flush left ≤640px).
- **Clients → flagged engineer rows (≤1000px):** Bench / Engineer / Criteria blocks span full width; Issued + status + buttons share one row below. ≤560px: buttons on their own row.
- **Filter / search bars:** split into stacked halves with uppercase field titles; fields fill their row.
- **Cards and grids:** multi-column grids collapse to 2 then 1 column; tooltips/popovers re-anchor to stay on-screen.

**Rule:** if a component's layout differs between two widths in the prototype, that difference is part of the spec. Raise any screen where the prototype and the build diverge at a breakpoint as a bug.

## 2. Performance page — Internal

Tabs: **Clients · Engineers · Alerts · Actions** (no counts on Clients/Engineers). Tab cards share one rhythm: 24px padding, 16px gaps (16/14px at ≤640px).

### Clients
- Tabs (grouped segmented control): All subscribed clients · Action Required · Top Performers · Previously subscribed.
- Previously subscribed = every Virtual Bench of the client has ended; read-only history (final rating = client average in the month the last bench ended; no alerts/actions).
- Client cards list driver criteria with **Action / Ignore / Review** on one line on desktop (wrap ≤760px).
- Engineer avatar + name anywhere on the cards opens the **engineer profile tooltip** (see §7).

### Engineers
Grouped tabs: **Inbox (n unread)** · **Performance Log**.

**Performance Log tab** (renamed from "Activated Engineers", no count)
- Sorter: **Activated** (default) · **Non-Activated** · **All**.
  - Activated = on at least one Virtual Bench that hasn't ended. Non-Activated = no active bench.
  - Non-Activated engineers get **no Create Review button** (not even disabled) — they aren't on a subscribed bench.
- "Approval required only" toggle (40px field style; amber when on).
- Engineer card header: avatar vertically centred with name + rating; name opens the profile tooltip; ↗ opens the profile in a new tab (first tab).
- **Latest Performance Scores** = review cards (same as Manager dashboard): client tile + **client name (bold) over bench**, date top right, manager avatar + name, score bar + score. Up to 3 per row, wrapping.
- Email removed from the card.

**Inbox tab**
- Feed of manager review events, newest first; "Unread only" toggle; Mark all as read (confirm modal); See more in batches of 10.
- Event chip mix (prototype): ~70% **Approved by manager**, ~25% Submitted by manager, ~5% Approved by CX team. Session-created reviews keep their real status.
- Each row: avatar (profile tooltip on avatar and name) · name · ↗ · event chip, then a **review card**:
  - Row 1 (one line, no wrap): client tile + client/bench · manager avatar + name · date · score bar + score + % change. Thin dividers between groups. Sizes match the Performance Log review cards (32px client tile, 22px manager avatar, 14/12/13/12/15px text, card score bar, 16×18px padding).
  - When the row's own width is < 520px (container query) it becomes two lines and dividers hide.
  - Row 2 (inside the same card, under a 1px divider): low / declining / improving flag chips.
  - Manager avatar + name → **manager tooltip**: avatar, name, email.

### Alerts
- Filter row 1: type tabs (All · From reviews · Manager approvals · From trends). Row 2: search (engineer, client, bench) filling the row; When / Show dismissed / Dismiss all + info tooltip on the right.
- Pinned / Other section headers: 13px, 16px pin icon, 14×30px padding.
- Alert row:
  - Avatar (40px) vertically centred on the name line; avatar and name open the **engineer profile tooltip**; ↗ after the name opens the engineer profile in a new tab.
  - Name 17px/700 (same as Engineers tab cards); kind chip; **time chip** (white, 1px `#E5E5E5`, 22px tall, 11px/600 — same shape as the kind chip).
  - Title line: when it opens with a manager's name (e.g. "Elena Kovač hasn't approved the review") the name is dark 600 with a dotted underline and opens the **manager tooltip** (avatar, name, email).
  - Client line: 20px client tile before "Client • Bench".
  - Vertical rhythm: title +6px, client line +8px, See more +12px.

### Actions (CX follow-up)
- Table rows: skill, then engineer (avatar, name, profile tooltip, ↗), client tile + Client • Bench.
- **Manager shown = only the manager whose review the action was raised from**: the latest review on that engineer + bench dated on/before the action's creation (or the action's stored reviewer). Shown as 20px avatar + full name (no underline); hover shows avatar, name, email.
- Create action (engineer → client → bench → criterion), owner, priority, status (Open / In progress / Resolved / Disregarded), Mark all as resolved (confirm).

## 3. Performance page — Manager
- Single container for header + engineers list.
- Filters: Virtual Bench dropdown (own client's benches only, labelled Client • Bench) + **Approval required only** (engineers with a review waiting for *this* manager).
- **No Activated / Non-Activated / All sorter** — managers only ever see activated engineers.
- Engineer cards use the same review cards as Internal; **Approve Review** (yellow) replaces Create Review when a review awaits this manager.

## 3a. Visibility and permissions (Manager dashboard) — source of truth

Applies to **every** Manager-dashboard surface: Performance page engineer list + filters, Analytics (graph, engineer search, bench rows), engineer profile (header, Virtual Bench dropdown, review cards, Find a review, bench cards, rating by criteria), Awaiting your approval, Engineer Finder bench context, and every count/average derived from them.

**Rule — a bench (and everything on it) is visible to the signed-in account only if BOTH hold:**
1. **Client scope** — the bench's client is in the account's visible clients:
   - **Manager / Viewer:** their own client only.
   - **Admin:** their own client **plus every client below it in its channel lineage** (e.g. Amazon Admin with lineage Amazon → TD SYNNEX sees Amazon + TD SYNNEX). Never clients above it, never other lineages.
2. **Role on the bench** — **Admin:** every bench on the clients in scope. **Manager / Viewer:** only benches where they hold that role (Engine bench roles).

**Consequences**
- An engineer appears on the Manager dashboard only if they have ≥1 visible bench.
- Engineer profile shows **only** visible benches: the Virtual Bench dropdown, bench cards, review cards and Find a review results. Benches for other clients, or same-client benches without a role, are never shown or hinted at (no counts, no "+n more").
- All aggregates are computed from visible benches only: "All Virtual Benches" totals, review counts, bench ratings, graph averages, "n activated engineers, averaged", rating by criteria.
- **Trust Rating** (star) is the one exception: it is global by definition and always shows the engineer's full value; it is not recomputed from visible benches.
- Ended benches: visible for history (reviews, ratings) but excluded from "active" lists (Analytics engineer search, Awaiting approval).
- Internal dashboard: no restriction (all clients, all benches). Engineer dashboard: the engineer sees all their own benches.

**BE:** enforce server-side on every endpoint (list, profile, reviews, analytics aggregates, search). Never send out-of-scope benches/reviews to the client and filter in the UI. Channel lineage comes from the existing Channel & Billing data (parent → child); resolve "below" transitively.

**Prototype reference:** `myClients()`, `myBenches(e)`, `visibleBenches(e)`, Analytics `maAll` in the prototype (`prototype/engine-v2-performance-log-2.0/index.html`). Sample data: lineages Amazon → TD SYNNEX, Dell → Insight; Admins Rachel Ortiz (Amazon), James Whitmore (TD SYNNEX).

## 4. Engineer profile / Engineer dashboard
- Tabs: References · Performance Reviews (Skills Overview content folded into both). Performance card after the header (overall rating chart, bench rows, rating by criteria).
- Manager dashboard shows only reviews on the manager's own client benches.

## 4a. Engineer profile pages on the existing platform (Manager dashboard + public vetted profile)

**Scope:** the existing engineer profile page reached from the live Manager dashboard (Engineer Finder, bench pages, shortlists) **and** the public vetted profile page (shared link) must take the same layout and content as the Performance Log 2.0 prototype profile. This is an existing-product change shipping with the P Log release (same exception as the Vetting References buttons).

**Header**
- Avatar (round, vetted badge), name, **Trust Rating as one star + score** (★ 4.2). No pill bar, no "Trust rating" text.
- Chip row identical to the engineer card: Available · seniority (with icon) · AI Ready (icon + tooltip) · Based in <flag> <country> · UTC±n · Work from Anywhere (icon + tooltip). Flags are perfect circles.

**Tabs:** Reviews · References · CV Summary · About (default Reviews). **No Skills tab.** Any link that opened Skills opens Vetting References.

**Vetting References tab**
- Reference cards as today (with "View full review").
- Ends with **"<Name>'s skills, rated by references"** (References tab): Technical skills · Job-specific skills (one block per vertical; secondary text "Job-specific skills: <Vertical>") · Interpersonal skills. Each skill = average across the engineer's references only; stars, 3 shown per block + "See more (n)".

**Performance Reviews tab**
- Review cards per bench (bench-specific rating in pills).
- Ends with **"<Name>'s skills, rated by clients"**: 2.0 categories (Delivery Track Record · Core Capability · Sectorial Performance, one block per sector) then, only if the engineer has historic Performance Log reviews, the 1.0 categories (Technical · Job-specific per vertical · Interpersonal). Each = average across approved client reviews only.
- Client and reference ratings are **never pooled** into one skill figure.

**Visibility per surface**
| Surface | Performance Reviews tab | Skills rated by clients |
|---|---|---|
| Manager dashboard (existing profile) | Only reviews on benches the viewer can see (§3a) | Averaged over those visible reviews only |
| Public vetted profile | Reviews on benches the engineer is **still activated on are hidden**; once the engineer is no longer on a bench, its approved reviews are published | Averaged over published reviews only |
| Internal dashboard | All | All |

Vetting References tab and "skills, rated by references" show on all three surfaces.

**BE:** profile endpoint returns Trust Rating, reference skill averages (per vertical) and client skill averages (2.0 per sector, 1.0 per vertical) as separate collections, already scoped to the viewer. Public endpoint returns only approved reviews on benches the engineer has left.

**Prototype reference:** `prototype/engine-v2-performance-log-2.0/index.html` → Internal / Manager → Performance → any engineer → profile (`profTab`, `skRef`, `skPerf`).

## 5. Rating logic
- Vetting 2.0 scale 1–5; ratings 1–3 raise an alert for CX follow-up ("Action Required").
- A rating that **rises to 3** is tagged **Needs improvement (up from n)** — not Improved. Improved only when a rating reaches 4 or 5.
- Sectorial Performance is per client sector; multi-sector engineers show a sector chip per line, never averaged across sectors.
- Sort tabs on all "Rating by performance criteria" cards: **Top Performing · Needs Improvement**.

## 5a. Trust Rating and bench-specific ratings (agreed 2 Dec 2026)

**Why:** an engineer can sit on several Virtual Benches. A single averaged rating hides very different performance (1/5 on one bench + 5/5 on another = 3/5, misleading both managers). So there are two ratings, distinct in scoring and styling.

### Rating types
| Rating | Format | What it is | Where it shows |
|---|---|---|---|
| **Trust Rating** | One filled star (`#F5B301`) + score, one decimal | The engineer's single global rating across all benches and references | Always shown: profiles, profile/review headers, search, Engineer Finder, matching, shortlisting, Inbox rows, Performance cards, Virtual Bench cards |
| **Bench-specific rating** | Existing 5-segment pill bar + score (rating band colours) | How the engineer is doing on that bench only | **Manager:** bench profiles + Performance page (own benches only). **Engineer:** their Performance page, one per bench they are on. **Internal:** bench and Performance pages; drives that bench's analytics, alerts and actions |

Stars always mean overall trust; pills always mean progress on a bench. Never show a Trust Rating as pills or a bench rating as stars.

### Trust Rating calculation
**A. Newly vetted engineers / no Performance Log history.** Trust = Bench × w + References × (1 − w), where w depends on the number of **approved performance reviews across all benches**:

| Approved reviews | Bench-specific | References |
|---|---|---|
| 0 | 0% | 100% |
| 1 | 40% | 60% |
| 2 | 60% | 40% |
| 3 | 70% | 30% |
| 4+ | 80% | 20% (permanent split) |

- **Bench part** = the average of the engineer's bench-specific ratings (each bench = average of its approved reviews).
- **References part** = vetting references only (Zoho, 1.0 criteria, equal thirds Technical / Job-specific / Interpersonal).
- The ramp stops one review swinging the rating; delivery evidence takes over steadily without wiping out vetting.
- Example: References 4.4, two approved reviews averaging 3.8 → 3.8 × 0.6 + 4.4 × 0.4 = **4.04 → 4.0**.

**B. Engineers with historic Performance Log data (1.0 criteria).** No ramp: **References 20% / Performance 80%** from launch.
- The **80%** = existing Performance Log reviews (1.0) **plus** every new approved bench review (2.0), each scored on its own criteria and weighting (1.0: equal thirds; 2.0: Delivery 50 / Core Capability 30 / Sectorial 20), then averaged.
- The **20%** = vetting references only.
- **BE / work item needed:** today Performance Log reviews are counted inside the vetting score. Developers must separate each engineer's reference ratings from their Performance Log ratings so references take 20% and Performance Log + bench reviews take 80%. Expect some Trust Ratings to shift at launch as Performance Log reviews leave the reference score.

**Shared rules:** Trust Rating recalculates when a review is approved or withdrawn, or a reference changes. Shown to one decimal, out of 5. Pending reviews never count.

### Criteria presentation (historic data)
- 2.0 criteria shown as **Delivery Track Record · Core Capability · Sectorial Performance**.
- Engineers with legacy 1.0 data also show **Technical · Job-specific · Interpersonal**, both sets side by side, by default, because both feed the Trust Rating.
- Known trade-off: managers comparing an engineer with 1.0 data against one without may see different criteria sets. Accepted, since the 1.0 ratings contribute to the Trust Rating.

### Engineer cards by scenario (prototype)
| Card | Trust Rating | Bench-specific |
|---|---|---|
| Profile / review header | Star + score beside name | — (bench rows in the Performance card below) |
| Internal → Inbox row | Star + score beside name | That review's own score in the review strip |
| Manager → Performance card, review awaiting this manager | Star + score beside name | One card per pending review: that review's score + its chips; no bench cards |
| Manager → Performance card, nothing pending | Star + score beside name | One card per bench the manager sees: client, bench, bench rating, "Based on n reviews" |
| Manager → Virtual Bench engineer card | Star + score beside name | Pill bar + score + "<Bench> · Based on n reviews" after a divider; hidden if no reviews yet |
| Engineer Finder | Star + score beside name | — (no bench context) |
| Engineer dashboard → Performance | Star in header | One bench rating per bench they are on |
| New engineer, 0 approved reviews | Star = 100% references | Bench rating hidden ("No reviews on this bench yet") |

## 6. Data sync (prototype)
- All analytics are derived from the same reviews shown on profiles (rebuilt each render): engineer = mean of their placements; bench = mean of its engineers; client = mean of its placements; All = mean of all placements.
- Ended benches stop receiving reviews after their end date.

## 6a. Engineer Finder (Manager)
- Panel → Engineer Finder (all managers). Existing product, restyled only; search behaviour unchanged.
- Search card, two columns: **Core skills** (up to 3 searchable fields, Popular quick-add chips) and **Additional skills** (2, optional, used to rank) | **Availability** (Working globally only toggle), **Location** (All countries · Data regulated only segmented control — Data regulated reveals a country dropdown grouped EU and EEA / Data-safe (EU adequacy), default "All data regulated countries" — *or* a time zone group dropdown), **Search** (primary) + **Reset**.
- Results: engineer cards — 80px avatar + vetted badge, name, rating bar + score, "Based on n reviews", Available immediately · seniority · Based in + flag · time zone; Work from Anywhere label and Castillian badge top right; Top technical skills (chips + bars, +n more), Top interpersonal skills (bars, +n more); View Profile (primary) and Add to Virtual Bench (secondary).

## 6b. Admin (internal)
- Side panel → **Admin** (now linked). Page header "Admin" + subtitle; **Add new** (primary, 40px, person-plus icon).
- Card: search (name/email) + table — Full name (avatar; "Invite sent" chip until accepted), Email, Role, Team, Actions (Edit, Remove — 35px tertiary). You cannot remove yourself. Date added is not a column; the Edit modal shows "Added on …" under its subtitle.
- Add/Edit profile modal: First name, Last name, Castillians email, Role (Member default · Admin). The email field is a name input joined to a locked domain picker (@castillians.com default · @castilleresources.com) with a lock note "Only Castillians domains can be invited" — other domains can't be typed. Validation: required fields; name part letters/numbers/. _ % + -; no duplicates.
- Add sends invite email #09 and a toast "Invite sent to …"; Remove asks to confirm.
- Roles: **Admin** = full access + manage team members; **Member** = full access without the Admin page actions.
- **Team** (label only, no effect on permissions): HC Team · CX Team · Product Team. Shown as a table column and a modal field. BE: existing users have no team on file, so all default to **HC Team**.

## 7. Email notifications
Page: design page "Emails for Performance Log 2.0", bundled to `prototype/engine-v2-performance-log-2.0/emails.html`. #08 is sent automatically every Monday; everything else is triggered by an action. Manager reminders are always sent by the Castillians team. Engineers receive no Performance Log emails.

| # | Email | To | Trigger |
|---|---|---|---|
| 01 | Review ready for approval | Manager | CX: Submit to manager for approval |
| 02 | Review approved by manager | customerexperience@ | Manager: Approve review |
| 03 | Gentle reminder to approve | Manager | CX: Send reminder (24h cooldown per manager + bench) |
| | _Outdated on 2 Dec. Previously: "Send reminder sends #03 with fixed copy."_ | | |
| 03 (2 Dec) | Gentle reminder to approve | Manager | CX: Send reminder opens a **required** message field pre-filled with #03's body copy; the sent text becomes #03's body paragraph. Send disabled while empty. 24h cooldown per manager + bench unchanged |
| 04 | Review withdrawn | Manager | CX: Withdraw review (links in #01/#03 → Review removed); includes the optional CX message |
| | _Outdated on 2 Dec. Previously: "includes the optional CX message"_ | | |
| 04 (2 Dec) | Review withdrawn | Manager | CX: Withdraw opens a **required** message field pre-filled with #04's body copy; the sent text becomes #04's body paragraph (the separate optional "Message from …" block is removed). Withdraw disabled while empty |
| 05 | Approved on your behalf | Manager | CX approves a pending review for the manager |
| 06 | Review submitted by manager | customerexperience@ | Manager: Create Review → Submit review; lists flagged ratings |
| 07 | Action assigned to you | Action owner | Action created for / reassigned to someone else |
| 08 | Weekly summary | customerexperience@ | Mondays 08:00 CET; skipped when nothing is open |
| 10 | Password changed | Manager | Manager saves a new password on My profile |
| 09 | Invite to the internal dashboard | New team member | Admin: Add new on the Admin page (castillians / castilleresources domains only) |

All ratings out of 5, never percentages.

## 8. Shared hover cards
| Card | Trigger | Content |
|---|---|---|
| Engineer profile | Engineer avatar or name (Clients drivers, engineers under chart, Performance Log cards, Inbox rows, Alerts rows, Actions table) | 40px avatar + vetted badge, name, email, phone, "Based in" + flag |
| Manager | Manager name in alert titles; manager in Inbox review cards; manager in Actions | 40px avatar, name; email and phone rows with icons |

All tooltips: white, 1px `--gray-150`, radius 12, `0 8px 30px rgba(0,0,0,.10)`, top layer, hidden at rest (`display: none`).

---

## Change log
- 2026-12-12 — Manager → Performance: **Approval required only** toggle now shown on the Manager dashboard too (was hidden in the prototype). On = engineers with a review awaiting the signed-in manager; count in the label. SD-3699 FE updated; Jira already listed it.
- **2026-12-12:** References updated to the current prototype and email bundles (`prototype/engine-v2-performance-log-2.0/`).
- **2026-12-12:** Prototype ↔ Jira ↔ spec audit complete (45 / 45). Results and every fix in `specs/engine-v2-performance-log-2.0/_admin/AUDIT-2026-12-12.md`.
- **2026-12-12:** Emails: #03 notice → "Please review and approve within 14 days…" (no auto-approval wording); #07 due date removed. Templates and embedded preview updated.
- **2026-12-12:** 45px → 40px sweep (V2 + V3, Performance Log and Platform Pages); action modal buttons 35px. SD-3704 / SD-3719 specs and UI standard updated.
- **2026-12-12:** Jira SD-3681, SD-3691, SD-3699, SD-3703 aligned with the prototype on bench-rating format (figure only on Performance / Inbox / Alerts; pills on Virtual Bench cards, dropdowns, analytics). Replaced in place (pre-development).
- **2026-12-12:** Platform Pages: all modal close buttons → 35px square standard (`#F8F8F8`, 1px `#E5E5E5`, 12px, 12px ×, hover `#F2F2F2`). Mirrored to V3. Covered by SD-3719.
- **2026-12-12:** UI standard audit against the build. Prototype: section dividers inside profile tabs, skills and references 2px `#F2F2F2` → 1px `#EDEDED`; How it's calculated and reference review modal scrims → `rgba(20,19,19,.4)` (mirrored to V3). Specs: brief PL-FE-07 (design-system overrides) and PL-FE-03 (bench rating on cards = figure only) added; SD-3681, SD-3691, SD-3699, SD-3703 FE updated.
- **2026-12-11:** Public vetted profile: client reviews are hidden only while the engineer is still activated on that bench; once they leave (or the bench ends) its approved reviews are published, matching the review consent copy. "Skills, rated by clients" on the public profile uses published reviews only. Jira SD-3720 updated.
- **2026-12-11:** Jira created for release "Engine V2: Performance Log 2.0": epics SD-3674 (core logic) and SD-3675 (Platform Engine enhancements); 45 stories SD-3676 – SD-3720 across SD-3674, SD-3460, SD-3469, SD-3452, SD-3492, SD-3675. Keys: `JIRA-KEYS.md`.
- **2026-12-11:** Review form consent copy (manager Create / Approve): _Outdated on 11 Dec. Previously: "I agree that the above information is my honest and objective opinion of the engineer's performance during the specified period of service with my organisation. I'm also aware that this review will be published and accessible online for the Castillians manager network."_
  Now: "I agree this rating is my honest and objective opinion of the engineer's performance, and that this review will be published and accessible to the Castillians team and members of my organisation. Once the engineer is no longer on this Virtual Bench, the review will be published to their profile and accessible across the Castillians network."
- **2026-12-11:** **Spec: the existing website footer appears on every page of every dashboard** (Internal, Manager, Engineer), even where the prototype does not show it.
- **2026-12-11:** Engineer Finder, mobile (≤640px): Core and Additional skill search fields stack one per line. Manager → Virtual Benches header: intro text wraps (fixed 690px width removed); title matches the Performance page (42px).
- **2026-12-11:** Side panel: pages not rebuilt in this project are **linked to their existing live platform pages** (new tab; same route and permissions as today) instead of greyed "coming soon". Internal: Manage V Benches, Vetting, Managers & Clients. Manager: every item is already built. Prototype uses placeholder URLs (`castillians.com/admin/virtual-benches`, `/admin/vetting`, `/admin/managers-clients`) — FE to swap in the live routes.
- **2026-12-11:** **14-day window: no automatic approval; manual approval on the manager's behalf stays.** _Outdated on 11 Dec. Previously: "No response after 14 days: CX approves on the manager's behalf (email #05); logged as 'Approved by CX team'."_ _Outdated on 11 Dec. Previously (same day): "Removed: the CX Approve button, the 'Approved by CX team' event and email #05."_
  Now: the 14-day window is a guide to create urgency only (email #01). Nothing is approved automatically. CX can still approve a pending review on the manager's behalf **manually, whenever they choose** (Approve on the pending row → confirm), which logs "Approved by CX team" and sends #05. Otherwise the review stays pending until the manager publishes it or CX withdraws it. Email #01 notice: "Please review and approve within 14 days, so the rating is reflected on time and the engineer receives timely feedback."
- **2026-12-10:** **To spec (work item): Historical ratings comparison report.** Pre-launch dry run computing each engineer's new Trust Rating from live data next to their current vetting score (nothing published). Columns: engineer, current vetting score, new Trust Rating, difference, weighting applied (historic 80/20 or by review count), reference and review counts. Material change = |difference| ≥ 0.3 or a change of rating band → flagged for CX review before go-live; unexplained shifts treated as data issues (e.g. a review attributed to the wrong source). Launch proceeds once flagged changes are explained; report kept as an audit record. Optional: notify engineers whose rating drops materially. Added to scope doc §12.
- **2026-12-07:** Admin table: Role chips (Admin · Member) are neutral grey (#F8F8F8 fill, 1px #E5E5E5, ink text) — no colour coding. Team chips keep their label colours.
- **2026-12-07:** Admin: **roles/permissions per team are out of scope for this build** — Team stays a label only; access is set by Role (Admin · Member). Planned as a future improvement.
- **2026-12-07:** Admin page — **legacy email migration.** Existing internal users whose email is not on an allowed domain (@castillians.com, @castilleresources.com — e.g. @castillelabs.com or a personal address) keep access. Table: amber "Update email domain" chip under the email (tooltip explains). Edit profile: amber notice "Move to a Castillians domain" above the email field; the domain picker lists the two allowed domains plus the current one as "@<domain> (current)". Saving with the current address unchanged is allowed; choosing an allowed domain shows "From their next sign-in they'll use <new email>. Their role, team and history stay the same." and saves the migration (toast "Email updated to …"). Changing the name part while staying on the legacy domain is blocked ("Pick @castillians.com or @castilleresources.com to change this address"). New invites still accept allowed domains only. **BE:** on migration, update the login identity (SSO / email) in place — same user record, role, team and audit history; no new invite. Prototype examples of legacy domains: Gilbert Galea and Atikha Mall (@castillelabs.com, Atikha is an Admin), Rebecca Zammit (@castille.com), Samuel Test (@gmail.com), Kurt Borg (@outlook.com).
- **2026-12-07:** Admin Team label options: HC Team · CX Team · Product Team · Dev Team · SS Team · Other (label only; default HC Team).
- **2026-12-03:** Project is now **Engine V2: Performance Log 2.0** (second major release). "Castillians Platform Engine" is frozen as the V1 record; V2 embeds its own copy, "Engine V2 - Platform Pages". V2 platform pages, all dashboards: member role selects and remove (×) buttons are 35px (same as Add an existing member / Invite a new member) with 12px uppercase role text; modal buttons are 35px, 12px corners, Bricolage 600/14 — primary ink, secondary = tertiary grey (#F8F8F8, 1px #E5E5E5 inset, hover #F2F2F2); modal text fields 1px #E5E5E5 / 12px.
- **2026-12-03:** Manager → bench page engineer cards, **Activated tab only**: a "Rating on this Virtual Bench" line under the chips — bench-specific rating in pills + figure (average of approved reviews on this bench; tooltip explains). Available / Recommended cards show the ★ Trust Rating only. Embedded Engine pages in the P Log shell also adopt the 1px #E5E5E5 / 12px standard on remaining buttons, fields, tabs, toggles, member rows and role selects (page-header actions 40px, card actions 35px).
- **2026-12-03:** Manager dashboard → Virtual Benches → bench page → Engineers (Activated / Available / Recommended): engineer cards adopt the Performance Log 2.0 card — ★ Trust Rating beside the name (tooltip; no pill bar, no "Based on n reviews"), chip row Available · seniority (bar icon) · AI Ready (icon + tooltip) · Based in <flag> <country> · UTC · Working from Anywhere (icon + tooltip); the green WFA / orange AI Ready labels are removed; top skills show name + ★ score inline. Castillian badge and actions (View Profile / Request to Activate / Remove / Add) unchanged. Prototype: applied when the Platform Engine is embedded in the P Log shell.
- **2026-12-03:** "How it's calculated" modal: each category segment (bar + label) has a hover tooltip with its name, weight, a short description and the count it is based on (e.g. "From 42 reviews on Criteria 2.0", "From 2 references"). Criteria / Each reference headings and segment labels in black. Criteria 2.0 strip shows only when the engineer has 2.0 reviews.
- **2026-12-03:** Engineer dashboard: **Reviews tab shows only when the engineer has at least one approved bench review**; otherwise tabs are Analytics · References. New engineers (references only, 0 approved reviews) have a Trust Rating that is 100% references; "How it's calculated" hides the Client reviews card and shows a note: client reviews start to count once managers approve reviews (40% after 1 → 80/20 from 4). Prototype "Signed in as" is now a dropdown with a third persona, "References only" (2 references, no bench reviews).
- **2026-12-03:** "How it's calculated" modal: opens centred; header = engineer avatar, name, ★ Trust Rating (amber star) + "How your Trust Rating is calculated". Weighting bar removed (the 80/20 split shows as % chips on each card). Weight strips use graded greys (#A8A8A8 / #C9C9C9 / #E3E3E3); stars amber; no uppercase labels.
- **2026-12-03:** "How it's calculated" modal simplified: 480px wide, greys only. Header "How it's calculated" + Trust Rating. Weighting bar (client vs references, current split; info tip explains how the split grows). Two compact cards — Client reviews / Vetting references: rating, % chip, count; info tips hold the explanation + latest 3 reviewers/referees. Each card shows thin grey weight strips: Criteria 2.0 (Delivery 50 · Core 30 · Sectorial 20), Criteria 1.0 historic (thirds, only if the engineer has 1.0 reviews), references (thirds).
- **2026-12-03:** "How it's calculated" modal: no accordions. Opens with a "How your Trust Rating is made up" split bar (Client reviews, ink / Vetting references, amber; widths = current weighting, e.g. 80/20; 1 → 40/60 etc.) + legend, then both sections fully open (rating, % chip, how each is scored).
- **2026-12-03:** Engineer dashboard: **Breakdown tab removed** (tabs: Analytics · Reviews · References). "How it's calculated" (35px tertiary) returns on the right of each tab card header and opens the Trust Rating modal: Client reviews (80%) and Vetting references (20%) accordions with their scoring explanations. "Rating by category" removed from the modal — category overalls now live in "Your skills, rated by your clients / references" on the Reviews and References tabs.
- **2026-12-03:** Profile tabs on Internal and Manager dashboards (and the existing Manager-dashboard / public profile, §4a) = **Reviews · References · CV Summary · About**, default Reviews. Engineer dashboard unchanged (Analytics · Breakdown · Reviews · References).
- **2026-12-03:** Added §4a: existing Manager-dashboard engineer profile and the public vetted profile adopt the prototype profile — star Trust Rating header + engineer-card chips, no Skills tab, skills split into "rated by references" (Vetting References tab) and "rated by clients" (Performance Reviews tab); public profile hides client-review data.
- **2026-12-03:** Added §1a Responsive layouts: FE must reproduce the prototype layout at each breakpoint (container queries on the content area); lists the known per-component layout changes. Actions buttons row (Create action / Mark all as resolved) left-aligned ≤640px.
- **2026-12-03:** Added §3a Visibility and permissions (Manager dashboard): client scope (Manager = own client; Admin = own + channel lineage below) AND role on bench; aggregates from visible benches only; Trust Rating stays global; enforce server-side.
- **2026-12-02:** Inbox review cards (Internal → Engineers → Inbox): the % chip after the review score is the change from the **previous approved review by the same engineer on the same bench** — `(this review overall − previous review overall) ÷ previous review overall × 100`, both overalls rounded to 1 dp first (the figures shown), rounded to a whole %, signed ("+5%", "−3%", "0%"). Uses each review's overall score (2.0 weighted, 1.0 equal-weight average). Hidden when the engineer has no earlier approved review on that bench. Never compared across benches or against the Trust Rating. Tooltip: "Change from the previous review on this bench".
- **2026-12-02:** Manager → Awaiting your approval cards now use the Inbox card layout: client • bench (+ Bench rating) · Castillians CX Team · "Submitted for approval" · date · review pills + score, then View & Approve Review on a second row (no flag chips on this card). Full width per pending review.
- **2026-12-02:** Pending approval rows (Internal → Performance card): Send reminder and Withdraw each open an inline message field, pre-filled with the email body copy, max 500 characters, required (button disabled while empty). BE: store the sent message on the reminder / withdrawal record (audit: who sent what to which manager, when) and render it as the body paragraph of #03 / #04. Email templates `perflog/emails/03` and `04` updated (04 loses its optional message block).
- **2026-12-02:** Internal → Rankings rows: email removed; hovering the avatar or name shows the engineer contact tooltip (with Trust Rating); the skill rating is shown as star + score instead of pills (it is the engineer's overall rating for that skill). No Trust Rating beside the name in this list.
- **2026-12-02:** Compare engineers: header cards show the Trust Rating (star + score) beside the name instead of the pill bar. Domain averages and every criterion cell use a star + score instead of pills, because each figure is the engineer's overall rating for that skill across all benches and references, not a bench-specific rating. Best-in-row highlight unchanged.
- **2026-12-02:** Trust Rating (star + score) added beside the engineer name in: engineer search dropdown options and their selected field state (Analytics graphs, both dashboards), Internal → Rankings rows, Compare engineers (search options, selected chips, Quick add chips), Actions engineer filter options, Create action engineer picker.
- **2026-12-02:** Trust Rating (star + score) now sits beside the engineer's name in every engineer contact tooltip, and on each engineer row under the bench analytics graph (Internal → Clients bench graph). Rows keep the bench-specific pill bar + score for the hovered/locked point.
- **2026-12-02:** Trust Rating built into the prototype (`trustFor`): ramp for engineers without Performance Log history, 80/20 for engineers with it; drives the star on Inbox rows, Performance cards, Engineer Finder and profile/review headers. Profile header tooltip shows the live breakdown (e.g. "bench ratings 3.8 (60%, 2 reviews) + vetting references 4.4 (40%)").
- **2026-12-02:** §5a added: Trust Rating (stars, global, always shown) vs bench-specific rating (pills, per bench). Ramp for new engineers 0→100% refs, 1→40/60, 2→60/40, 3→70/30, 4+→80/20 permanent. Engineers with historic Performance Log data: references 20% / Performance Log 1.0 + new bench reviews 80% (BE must split references from Performance Log in the vetting score). 1.0 and 2.0 criteria shown side by side for legacy engineers. Card-by-scenario table added.
- **2026-11-26:** Criteria lists (Rating by performance criteria, Rankings, profile criteria cards): no sector/vertical tag. The vertical or sector goes in the secondary text as "<Category>: <Vertical/Sector>", e.g. "Job-specific skills: Cloud & DevOps", "Sectorial Performance: Fintech".
- **2026-11-25:** Actions board: each action carries a white type chip above its title — **Rating** (criterion actions), **Approval** ("Review pending approval", issue chip "Pending approval", outcome "Awaiting approval" → "Approved"), **Check-in** ("Client Check-in"). New **Type** filter (All types default · Rating · Approval · Check-in) before Status. Prototype seeds two check-in and three approval actions.
- **2026-11-25:** Alerts tabs renamed "Reviews" / "Trends" (no "From"). **Review pending approval** alerts get **Action** (→ Edit action), beside Send reminder: engineer + bench level, criterion field = "Review pending approval", chip "Pending approval" (amber), outcome "Awaiting approval" until resolved.
- **2026-11-25:** Client check-in alerts get **Action** (→ **Edit action** once one is open), opening the same action modal. The action is bench-level (no engineer): stored against client + Virtual Bench, criterion field = **Client Check-in**; default priority High for Immediate Attention, Medium otherwise. On the Actions board the engineer column shows the bench and client, the criterion reads "Client Check-in" and the issue chip shows the check-in rating in its colour. Counts in Clients (in progress / closed) include these.
- **2026-11-25:** Engineers analytics: "Ratings by skill" renamed **Rankings**; new **Sector** dropdown beside the skill search (default **All sectors**; options = every sector in the client database). Narrows the ranking to engineers active on a bench in that sector; Sectorial criteria then use that sector's rating only.
- **2026-11-25:** Profile Skills tab, Job-Specific Skills (from Vetting References): grouped by vertical with a vertical tag above each set (BE: reference position → vertical mapping); shown even for one vertical; no pooled group average when there are several. Prototype sample: Clara Whitfield = Cloud & DevOps, Tomás Ferreira = Software Development.
- **2026-11-25:** Sectorial Performance always carries its sector tag, even for a single sector — profile Skills tab (chip above each sector's criteria; no pooled group average when there are several sectors) and Engineer dashboard Analytics category summary (sector chip beside the headline and on each criterion).
- **2026-11-25:** Engineer profile tab "References" renamed **Vetting References** on all dashboards (Internal, Manager, Engineer). Deep links to the old Reviews / References tab resolve to it.
- **2026-11-25:** Rating 1 colour changed from crimson #BB3D42 to a deeper true red **#C9301F** (bars #C62F1F) — same family as the 2 red-amber #E0662E, clearly the worse score. Hover on review-page rating pills no longer fades between colours (instant switch).
- **2026-11-25:** Rating pill colours aligned with alert chips: 1 red #BB3D42 (unchanged), 2 red-amber #E0662E (new), 3 amber #EDAF05 (was the 2 colour; replaces lime #C6DE34), 4 #6ACC5A and 5 #0BC498 (unchanged). Rating bars (5 segments) take the band of the rating rounded to the nearest whole number — 1 #B93C45, 2 #DD632D, 3 #E3A70C, 4 #5BC957, 5 #19BF97 (e.g. 2.4 red-amber, 3.2 amber, 3.6 green) — the same rule as the pills and alert chips. **BE:** apply to every rating shown or entered on the platform, historic to today — profile pages, review pages (Internal, Manager create / approve), client and third-party manager review forms (vetting references), charts and lists.
- **2026-11-25:** Emails #01, #03, #06, #08: flag chips use the platform colour rule — rating now 1–2 red (#FDECEC / #C0362C), 3 amber (#FFF1E0 / #B4560B), 4–5 green (#EAF7EF / #1B7D44), declines still at 4–5 lime (#F4F9DA / #4F5E0A); pill radius. Check-in emails keep their On Track / Attention Required / Immediate Attention colours (the source for the platform tags).
- **2026-11-25:** Client check-in alerts also fire for **On Track** when it improves on the bench's previous rating (recovery, green tag); On Track with no change still creates none. Attention Required tag uses the app amber (#FFF1E0 / #B4560B). Prototype adds an On Track example (previously Attention Required).
- **2026-11-25:** Clients tab decline chips: wording follows the rating colour so one label never appears in two colours — now 1–2 **Significant decline** (red), 3 **Moderate decline** (amber), 4–5 **Slight decline** (green).
- **2026-11-25:** Client check-in alert tag and icon tile use the check-in email's three options and colours: On Track (green #10B77F → tag #E7F8F1 / #0B7A55), Attention Required (amber #F59F0A → #FEF6E7 / #7A5A12), Immediate Attention (red #EF4343 → #FDE9E9 / #B42323).
- **2026-11-25:** Client check-in alerts: title now "<manager> marked <bench> for <client> as <rating>"; the alert label shows the rating itself (Immediate Attention / Attention Required) instead of "Client check-in". Filter tab stays "Client check-ins".
- **2026-11-25:** New alert type **Client check-in** (Internal → Performance → Alerts) from the weekly satisfaction check-in (email #06; response = email #07). One alert per response rated **Attention Required** (amber) or **Immediate Attention** (red); **On Track** creates none. Title "<responder> rated <bench> <rating>"; shows a check-in table: Rating, Previous rating (coloured dots matching the email: On Track #10B77F, Attention Required #F59F0A, Immediate Attention #EF4343), Week, Capacity used (used / contracted h — %), Engineers activated. New filter tab **Client check-ins (n)**. Primary action **View client** opens Performance → Clients with that client and Virtual Bench selected. Several recipients rating one bench in a week = one alert each. Same read / pin / dismiss behaviour as other alerts. Prototype: three fixture responses on the first live benches.
- **2026-11-25:** Top Performing / Needs Improvement lists cover the full range — every 2.0 criterion plus every 1.0 skill (Technical, Job-specific per vertical, Interpersonal) — on all four: Internal Clients, Internal Engineers analytics, Manager Performance, Engineer dashboard Analytics.
- **2026-11-25:** 2.0 / 1.0 criteria switch removed everywhere. Overall rating chart stays 2.0; the criteria list on both analytics cards now shows the 2.0 criteria and the 1.0 skills (Technical, Job-specific per vertical, Interpersonal) together, each with its group as secondary text. Skill search and Compare unchanged (already include both).
- **2026-11-25:** 1.0 criteria brought into the tools so there is data at launch. Internal Engineers Analytics and manager Performance analytics get a **2.0 criteria / 1.0 criteria** switch (chart, bench rows and criteria list follow it). 1.0 = vetting references + Performance Log 1.0: Technical, Job-specific (set per vertical via position → vertical mapping; an engineer can have several, each labelled with its vertical) and Interpersonal skills. Ratings by skill search lists job-specific skills too, each result labelled 2.0 or 1.0 criteria. Compare engineers adds Job-specific (one section per vertical) and Interpersonal sections after Technical. 1.0 overall = mean of the three group averages of the listed skills; never combined with 2.0. **Dev note:** the prototype's job-specific skills and position → vertical mapping are dummy data — apply our own from the existing 1.0 configuration.
- **2026-11-20:** Consistency audit (all 12 engineers). Overall rating = Delivery 50% + Core 30% + Sectorial 20% of the category figures shown, exactly, for every engineer. Fixed: per-sector figures used ended Virtual Benches and a different averaging rule from every other figure, so they could sit outside the pooled figure (e.g. 4.6 / 4.3 against 4.1). Per-sector figures now use the same aggregation and only the engineer's active benches; an engineer whose other sector's benches have ended counts as single-sector.
- **2026-11-20:** Sectorial Performance is never pooled across sectors anywhere a headline sits beside per-sector figures. Engineer dashboard category summary (and its See more modal): for an engineer spanning sectors the headline lists each sector's figure ("4.6 / 4.3") with no rating bar, instead of a pooled average. Compare engineers: the Sectorial section average does the same per column. Single-sector engineers are unchanged.
- **2026-11-20:** Review CTA and page title wording by dashboard. Internal: **Submit Review** / "Submit a performance review" (the CX team submits to the manager for approval). Manager: **Create Review** / "Create a performance review" when writing their own; **View &amp; Approve Review** / "Approve a performance review" when approving one sent to them. The manager's button on the review page reads **Publish review** in both create and approve modes. Create Review is shown disabled (not hidden) with a hover tooltip when every active bench already has a review awaiting approval.
- **2026-11-18:** Email #08 alert chips now match email #01: 4px radius with a 1px border, coloured by the current rating — 1 red (#FBEAEB/#F2C4C6/#9E2A2F), 2 yellow (#FEF4D6/#F3D985/#7A5300), 3 lime (#F4F9DA/#D6E67F/#4F5E0A).
- **2026-11-18:** Email #08: due dates removed from High priority actions (due dates are no longer used).
- **2026-11-18:** Email #08 restructured into three sections separated by dividers, each with its own black CTA: Reviews awaiting manager approval → Go to Performance Log; New alerts last week → Go to Alerts; High priority actions → Go to Actions. "Needs attention" heading removed.
- **2026-11-18:** Email #08: secondary "Go to Performance Log" button under Reviews awaiting manager approval → Performance, Engineers, Approval required only on.
- **2026-11-18:** Email #08: Needs attention lists each item — reviews awaiting approval (engineer · manager, client • bench, sent date) and last week's new alerts (engineer · criterion, client • bench, date, main label chip; first 4 then "+ n more").
- **2026-11-18:** Email #08: "Due this week" removed from Needs attention; preheader updated.
- **2026-11-18:** Email #08 weekly summary: Overdue removed (no longer a filter). Lists high-priority open actions with owner and due date; subject/preheader updated.
- **2026-11-18:** Emails: manager rows (Submitted by, Manager, etc.) show the manager's email under their name, matching Approved by.
- **2026-11-18:** Emails 01–07: the Engineer detail row shows the engineer's email under their name (same format as Approved by).
- **2026-11-18:** Internal engineer cards: pending approvals are one row per review (client • bench | manager · sent date) with Approve, Send reminder (disabled 24h with tooltip) and Withdraw (inline confirm + optional message) inside each row. The three dropdown buttons are gone.
- **2026-11-18:** Side panel BE note: pages not rebuilt yet (Manage V Benches, Vetting, Managers & Clients, and any future item) link to their existing live-platform page with today's route and permissions until redesigned.
- **2026-11-18:** Work Type removed from the review page on every dashboard (field, validation and carry-forward). Review card chevrons use the standard SVG chevron. Engineer Overall rating: benches left show a grey "Left Mon YYYY" chip. Manager profile picture: BE note — same upload/crop/delete behaviour as today's platform.
- **2026-11-18:** Placements now have a window: an engineer joins a Virtual Bench (from) and may leave it (to) independently of the bench subscription ending. Reviews, analytics and every "active bench" check use that window. The engineer Overall rating card includes past benches; hovering a period lists only the benches the engineer was rated on then (left benches marked "left Mon YYYY"). Prototype: Aham — AWS throughout; Azure from Jun 2025; TD SYNNEX Jun 2025–Feb 2026; Cisco (Insight) Jun–Aug 2025; Red Hat OpenShift (HSE) from Apr 2026.
- **2026-11-18:** Repeated-low wording is explicit everywhere: "Rated 1 for n months running" (same score each month) or "Rated 1–2 for n months running" (mixed). The review page (Internal create / Manager create and approve) now shows this trend flag on each rating row from the bench's approved history, whatever is being entered.
- **2026-11-18:** Internal engineer cards: the pending approval box lists each pending review — client tile + Client • Bench | manager avatar, name and role · Sent date — instead of a generic line. Manager review page: "Flagged for your attention" (no count) with a View rating button that scrolls to the skill; flagged skills carry the same label on their rating row.
- **2026-11-18:** Review page Virtual Bench dropdown lists every bench of the client the engineer is on; a bench with a review already pending this manager's approval is shown greyed with a "Pending approval" chip and a one-line reason, and can't be selected. Manager Performance: "Approval required only" removed (pinning replaces it); pinned group header grey with a divider before "All engineers".
- **2026-11-18:** Manager Performance list: engineers awaiting your approval are pinned at the top under "Awaiting your approval (n)" (pin icon, yellow-ringed cards), then "All engineers" in the chosen sort.
- **2026-11-18:** Manager Performance: sort dropdown after the bench filter — A–Z (default) · Highest rated · Lowest rated. Engineers awaiting the manager's approval stay at the top in every order.
- **2026-11-18:** Manager Performance list order: engineers with a review awaiting the signed-in manager's approval (Approve review) first, then all others A–Z. Approval required only stays off by default.
- **2026-11-18:** Manager approving a review: the yellow banner is now "Flagged for your attention (n)" — lists the ratings the team shared under Client Awareness (same set as email #01), each with its main label and the current rating; subtitle explains they can still edit before approving.
- **2026-11-18:** Change password now asks for the Current password first (verified server-side), then New + Confirm; each field has a show/hide eye. Terms of Service and Privacy Policy open in a modal. Manager side panel: Organisation moved to last.
- **2026-11-18:** Manager My profile → Change password opens a modal (New password + Confirm, min 8 chars with a letter and a number, must match) → Save new password. Replaces any existing stored password for the manager and signs out other sessions; sends email #10 "Password changed". Profile picture: Crop/Delete and preview only after a photo is uploaded; upload box moved into the header card with a "Profile picture" label. Trends sections are expandable cards (closed by default).
- **2026-11-18:** Internal profile, pending reviews: each rating the team ticked under Client Awareness (sent to the manager with the approval request) carries a blue "Shared with manager" label alongside its flag labels. BE: store the shared criterion keys on the pending review so this is traceable after send.
- **2026-11-18:** Emails #01 (approval request) and #03 (reminder): "Flagged for your attention" box after the rating breakdown — every Client Awareness rating ticked by the team, with its review tags. Omitted when none ticked.
- **2026-11-18:** Profile review cards: line 1 = client tile (32px) + client name (17px bold) + bench + Latest/Pending chip; line 2 = reviewer avatar (24px) + name; line 3 = date. Score, change and chevron on the right. Pending chip now yellow. Find a review: client tiles and manager avatars in the dropdowns.
- **2026-11-18:** Prototype data: channels made realistic — Amazon (AWS) → TD SYNNEX (VAD, cloud distribution); Dell → Insight (VAR). Replaces the unrelated Northmill Bank and Vodafone sample clients; benches, managers and emails follow.
- **2026-11-18:** Manager access confirmed and documented: Admin → own client + clients downstream in the channel; Manager/Viewer → only benches where they hold that role. Viewer role added to bench roles (read-only, same scope as Manager).
- **2026-11-18:** Profile reviews: "Find a review" dropdown replaced by an expandable card under the filter row — filters Client, Virtual Bench, Period (All time · Last 3/6/12 months · 2026 · 2025) and Manager, a live result count, Clear filters, and the review list (opens the review modal). Manager Performance page: engineers search and results now sit above the analytics in the same card.
- **2026-11-18:** Manager Performance card: each engineer in the engineer picker shows the Virtual Bench(es) they're on that the manager can see — 16px client tile + "Client • Bench" under name and email.
- **2026-11-17:** Manager dashboard: account block at the foot of the side panel opens **My profile** — header card (avatar, name, position · client · role, photo upload), Personal details (first/last name, position, contact number; email read-only) with Save changes, and Account rows (Terms of Service, Privacy Policy, Change password, Delete account). Delete opens a confirm modal with a required reason dropdown (4 reasons; red outline + "Kindly select an option to proceed" if missing) and Yes, delete account / No, cancel.
- **2026-11-17:** Engineer Finder result cards now use the Platform Engine Virtual Bench engineer card: 56px avatar + vetted tick, name/bars/score/reviews row, grey chips (availability, seniority, Based in, time zone), WFA + AI Ready labels top-right with the Castillian badge, top technical/interpersonal skills, then View Profile and Add to Virtual Bench. Skill suggestions in the finder show as plain text.
- **2026-11-17:** Engineer Finder: skill fields are responsive searches of the skill tags database (suggestion list as you type); data regulated countries are a multi-select with flags and checkboxes, grouped EU and EEA / Data-safe (none ticked = all).
- **2026-11-17:** Manager Organisation and Subscriptions: page titles removed (the side panel names the page); Organisation's Change Account Admin moved to the top-right of its card. Applied as a style layer from this prototype — the Platform Engine pages themselves are unchanged.
- **2026-11-17:** Manager Performance and Engineer Finder: title + subtitle moved inside the main card (as on the Engine's Virtual Benches page), with a divider beneath; Performance icon removed.
- **2026-11-17:** Engineer Finder shows all available engineers on load; Search narrows the list and Reset returns to everyone.
- **2026-11-17:** Engineer Finder: Data regulated only reveals a country picker (EU/EEA and EU-adequacy countries); AI Ready label added to result cards.
- **2026-11-17:** Engineer Finder page added to the Manager dashboard (search card + result cards in this design system).
- **2026-11-17:** Manager panel pages switch without reloading: the embedded page loads once per dashboard (and role) and changes section by message; it fades in only once styled, so there is no unstyled flash.
- **2026-11-17:** Prototype: Manager dashboard now opens signed in as Rachel Ortiz (Admin on Amazon • AWS, Microsoft Azure and Red Hat OpenShift; 7 engineers), so Organisation and Subscriptions show by default. Two reviews seeded as pending her approval.
- **2026-11-17:** Manager side panel: Engineer Finder added for all managers (not linked yet — no page exists). Organisation and Subscriptions stay Admin-only, as in the Platform Engine.
- **2026-11-17:** Side panels (Internal and Manager) are fixed: they sit directly under the top bar at full remaining height and never move while the page scrolls.
- **2026-11-17:** Manager dashboard side panel added (Performance · Virtual Benches · Organisation and Subscriptions for Admins). The Engine pages load embedded; each dashboard remembers its own panel page. Platform Engine change (embed only): accepts `?embed=1&dash=manager&page=…&role=…` and a manager variant of the engine-nav message.
- **2026-11-17:** Admin table: Role and Team shown as coloured chips. Role uses the Manager dashboard bench-role palette — Admin blue (#F2F9FF / #BFE2FF / #0069B4), Member orange (#FFF7EC / #FFD6A3 / #DD6B1D). Teams: HC green, CX purple, Product rose.
- **2026-11-17:** Admin: Date added column removed; shown as "Added on …" in the Edit profile modal. Page header matches the other pages (42px title, 16px grey subtitle).
- **2026-11-17:** Admin: Team label added (HC / CX / Product Team) to the profile modal and table; defaults to HC Team.
- **2026-11-17:** Admin profile modal: email split into name + locked domain picker so only Castillians domains are possible. Admin table stacks into cards when its column is under 1000px.
- **2026-11-17:** Admin page added to the internal side panel (team members table, Add/Edit profile modal with domain check, Remove confirm) and invite email #09. Inbox strip fix: wraps below 760px container width, client/manager groups keep a minimum width.
- **2026-11-17:** Inbox: event filter dropdown first after the search — All reviews (default) · Submitted by manager · Approved by manager · Approved by CX team, with counts that respect search and Unread only. Event chip moved inside the review card after the manager. Row name line centred on the avatar. Alerts rows: spacing loosened (title +9px, client line +11px, See more +15px). Actions: Create action is 40px, matching its filter row.
- **2026-11-17:** Inbox rows: the review card now spans the full row width under the engineer avatar, left-aligned with the row content.
- **2026-11-17:** Withdraw review: tick the manager(s), then an optional "Message to …" field appears (max 500 characters, counter). The message is stored on the withdrawal and copied into email #04 as a quoted block with the sender's first name.
- **2026-11-17:** Confirmed: weekly summary (#08) is automatic. Engineers are not notified, so the engineer email was removed (8 templates).
- **2026-11-17:** Email notifications page created with 9 templates (6 new: withdrawn, approved on behalf, submitted by manager, action assigned, weekly summary, new review for engineer). Prototype BE notes now reference it.
- **2026-11-17:** "Approval required only" toggle keeps its on-screen position when the list shrinks or grows (FE: hold page height for a frame and re-anchor scroll on the toggle).
- **2026-11-17:** Review page textareas (Assignment Details, Written Review) restyled to the field standard: radius 4, 2px `#E5E5E5` inset stroke (red when required and empty), Bricolage 500 15px, 12×15px padding, vertical resize. Fixed a broken style binding that had left them unstyled (also on the Virtual Bench field text).
- **2026-11-17:** Manager hover cards (Alerts, Inbox, Actions) now list email and phone with icons, like the engineer card. BE: manager phone comes from the manager account; the prototype derives a stand-in number.
- **2026-11-17:** Actions rows: manager shown as 20px avatar + full name (no count, no underline); hover shows avatar, name, email.
- **2026-11-17:** All cards and inner card boxes use a 12px corner radius (was a mix of 6/8/10px), e.g. the "Pending an approval" box on engineer cards.
- **2026-11-17:** Created this log. Today: Performance Log tab rename + Activated / Non-Activated / All sorter (no Create Review for Non-Activated); Manager dashboard — sorter removed, Approval required only added (per signed-in manager); review cards unified (client above bench) across Internal and Manager; Inbox review strip (one line, card sizes, container query, flags inside card, manager tooltip); Alerts — profile tooltip on avatar + name, ↗ open-profile link, time chip, client tile, tighter rhythm, centred avatar, manager tooltip on titles (name + avatar + email); Actions — only the review's manager shown; Inbox event mix weighted to Approved by manager; email removed from engineer cards; Action/Ignore/Review on one line on desktop.

- 2026-11-20 — Review card header: overall score and % change chip moved inline after "Reviewed on" date, separated by the same 1px #E5E5E5 divider as client · manager · date. Chevron stays at the right edge.
- 2026-11-20 — Review card header: "Latest review for this bench" / pending pills moved from above the header into the header strip, directly after the score (vertically centred with the row).
- 2026-11-20 — Manager dashboard review cards now use the same header as the engineer profile: client tile + bench · manager · date · score + change · status pill, one strip with 1px dividers (wraps below 620px).
- 2026-11-20 — Review header strip wraps when crowded: manager keeps min 120px (name ellipsizes); the status pill drops to its own line instead of squeezing the manager.
- 2026-11-20 — Manager dashboard file brought in line with Performance Log 2.0 on the engineer view: Virtual Bench dropdown (All Virtual Benches default) + Status + Sort by on one row, replacing the stale wrapping bench tabs.
- 2026-11-20 — Review card header date abbreviated: "Reviewed on 21 Sep 2026" / "Sent for approval on 21 Sep 2026" (en-GB, short month), all dashboards.
- 2026-11-20 — Profile reviews on Manager and Internal now use the engineer-dashboard filter row (Virtual Bench dropdown with All Virtual Benches · Status · Sort by), replacing the bench tabs. Dates fixed to 3-letter months ("18 Sep 2026", never "Sept").
- 2026-11-20 — Manager dashboard profile: "Find a review" card + review modal restored under the reviews list (same component as Internal/Engineer). Single-bench engineers show that bench in the Virtual Bench dropdown (never "Select a Virtual Bench").

- 2026-12-03 — Engineer dashboard → Analytics: under the 2.0 category containers (Delivery Track Record / Core Capability / Sectorial Performance), engineers with historic data also get a separate "Historic ratings · 1.0 criteria" row: Technical Skills, Job-Specific Skills (per vertical, secondary text "Job-specific skills: <vertical>") and Interpersonal Skills, each with its average and a See more modal (tabs cover 2.0 and 1.0). **Dev note:** the prototype shows this for Aham Dean as the example of an engineer with Performance Log 1.0 history; engineers with no 1.0 data show only the 2.0 row. Job-specific skills in the prototype are dummy data — use the real job title → vertical mapping.
- 2026-12-03 — Review removed page: Trust Rating (star + score) shown next to the engineer's name.
- 2026-12-03 — Engineer dashboard: bench dropdown shows each bench's bench-specific rating; Performance Reviews header shows the Trust Rating beside the name.
- 2026-12-03 — Engineer dashboard → Analytics: new "How your Trust Rating is calculated" panel under the name: Trust Rating = Client reviews (w%) + Vetting references (100 − w%), live figures, a split bar, a one-line explanation (historic engineers: 80/20 from the start, each review scored on its own criteria then averaged; others: the 0/40/60/70/80 ramp), review/reference counts and a View references link. Category containers are now grouped under "Client reviews · Performance Log 2.0" and "Client reviews · Performance Log 1.0 (historic)"; chips read "50% of 2.0 score" / "⅓ of 1.0 score".
- 2026-12-03 — **Prototype reference profiles (Engineer dashboard, "Signed in as" switch in the prototype bar):** **Aham Dean** = engineer WITH historic Performance Log 1.0 reviews (Trust Rating 80% client reviews / 20% references from the start; Analytics shows the "Performance Log 1.0 (historic)" row; Skills lists the 1.0 groups). **Mariam Haddad** = engineer with Performance Log 2.0 reviews ONLY (Trust Rating follows the 0/40/60/70/80 ramp; no 1.0 row). Devs: use these two to check both calculation paths and layouts. The switch itself is prototype-only — not to be built.

- 2026-12-03 — **Platform-wide icon standard (BE/FE note):** the outline info icon (16px circle, 1.4px stroke, "i" glyph, #787878 on light UI) used for tooltips, and the outline padlock icon (14px, 1.5px stroke, #787878) used on locked fields, become THE icons for those purposes across the whole platform (Engineer, Manager and Internal dashboards, profiles, review pages, reference/vetting pages). Every existing tooltip/info icon and lock icon must be replaced with these; no solid-fill variants. SVG source: `Performance Log 2.0.dc.html` (search `aria-label="About these criteria"` for the info icon, `<title>Locked</title>` for the padlock).
- 2026-12-03 — Engineer dashboard: the on-page "Your Trust Rating, by category" section is removed. Its content now lives in the "How it's calculated" modal (button on every profile tab): header card (avatar, name, Trust Rating ★ x / 5); Client reviews and Vetting references as horizontal accordion cards (★ score, % of rating, info tooltip with counts + latest-3 reviewer avatars) that expand to "How client reviews / vetting references are scored"; then "Rating by category" — a segmented slider of every category (2.0, historic 1.0 when present, references) listing that category's criteria with stars, highest first. The Trust Rating hover tooltip is removed from Engineer dashboard headers.
- 2026-12-03 — Engineer dashboard: "How it's calculated" button and modal removed. The Trust Rating breakdown (header card, Client reviews / Vetting references accordions, Rating by category slider) now lives in a new profile tab, **Breakdown**, after Analytics (tabs: Analytics · Breakdown · Performance Reviews · Vetting References). Engineer dashboard only.
- 2026-12-03 — Prototype reference profile change: the "2.0 only" engineer is now **Paolo Torres** (2 active Virtual Benches, Performance Log 2.0 reviews only — historic 1.0 reviews are hidden for this profile in the prototype). Replaces Mariam Haddad, whose benches are all expired. Aham Dean remains the "1.0 + 2.0" example.
- 2026-12-03 — **Skills tab removed** from the engineer profile on the Internal and Manager dashboards (tabs now: Vetting References · Performance Reviews · CV Summary · About; default Vetting References). Skills are shown where they come from, as on the Engineer dashboard: "<Name>'s skills, rated by references" at the bottom of Vetting References (Technical / Job-Specific per vertical / Interpersonal, averaged across references only) and "<Name>'s skills, rated by clients" at the bottom of Performance Reviews (2.0 categories, then historic 1.0 categories, averaged across approved client reviews the viewer can see). Client and reference ratings are never pooled. Links that opened the Skills tab now open Vetting References.
- 2026-12-11 — Engineer dashboard side panel: My Work (live page, new tab) · My Performance Log · Work Log · Invoices (Platform Engine engineer pages) · user row = My Profile (live page, new tab) · Log out. BE/FE: replace placeholder URLs (castillians.com/my-work, /my-profile) with the live routes. Prototype note: the embedded Work Log / Invoices pages still use their own sample engineer (Maria Borg); in build they show the signed-in engineer.
- 2026-12-11 — **Vetting reference states revised.** Retired: Review pending check, Review unsuccessful, Review not verified (old Proxycurl LinkedIn cross-check). Now three states only:
  - *Reference request sent* (renamed 11 Dec from "Review request sent"; the References tab says "reference", never "review") — referee hasn't rated yet (Engineer dashboard only). Tooltip: "You've submitted a request to this manager to rate you. Once they do, the reference will display here." **Send reminder** (35px tertiary) emails the referee the new "Reference review reminder" email (perflog/emails/11-reference-review-reminder.html); never automatic. After sending it shows a "Reminder sent <date>" receipt; another can be sent 24 hours after the last (current live logic). No delete action.
  - *Not verified* — referee submitted, engineer's GT Status in Zoho is not Vetted.
  - *Verified* — engineer's GT Status = Vetted in Zoho. Verification is per engineer, not per reference: every submitted reference takes the engineer's state. BE: derive from GT Status (Zoho), drop the Proxycurl per-reference flag; migrate existing references to the derived state.
  - Engineer dashboard header: **Request a Review** (40px primary). DEV: link to the existing live Request a Review flow.
  - Prototype: Tweaks → "Engineer GT Status = Vetted" flips Verified / Not verified.
- 2026-12-11 — Engineer side panel renamed and reordered: Work Log · Invoices · Performance · Work Tracker. DEV links: Work Tracker → https://dev.castillians.com/engineer-dashboard/my-work ; user row (My Profile) → https://dev.castillians.com/engineer-dashboard/my-profile (both open the existing pages in a new tab). Supersedes the placeholder URLs logged earlier today.
- 2026-12-11 — References tab copy: "reference" replaces "review" — chip "Reference request sent", tooltip "…the reference will display here.", "View full reference", Verified / Not verified tooltips say "this reference".
- 2026-12-11 — Reference reminder cooldown: 24 hours (matches current live logic), not 7 days.
- 2026-12-11 — References: the role chip reads "Reference for <role> at <company> • <period>" and now also shows on Reference request sent rows (role, company and dates as entered on the request). Prototype only: on the Engineer dashboard the last reference shows Not verified beside Verified so the state is visible; in build all of an engineer's submitted references share the GT Status state.
- 2026-12-11 — **Colleague Reviews retired.** DEV: remove the "Colleague Reviews" section from every engineer profile type — Internal, Manager and Engineer dashboards, and the public vetted profile page — even for engineers who have some stored. Keep the data; don't show it and don't count it towards any rating (Trust Rating or bench ratings). The prototype has no Colleague Reviews section anywhere.
- 2026-12-11 — Engineer side panel: added **Specialist Work** after Work Tracker → https://castillians.com/specialist-work (existing page, new tab). Order: Work Log · Invoices · Performance · Work Tracker · Specialist Work.
- 2026-12-11 — Engineer side panel order updated: Work Log · Invoices · Performance · Specialist Work · Work Tracker.
- 2026-12-14 — **Engineer pages open inside the new shell (SD-3732).** Specialist Work (and every work description page), Work Tracker and My Profile no longer open in a new tab or as the old pages: they render in the Engineer dashboard content area with the new side panel beside them. The logged-out website navbar and the old engineer menubar never show. Responsive to the panel open / closed states and the ≤1024px top bar + drawer. Supersedes the "new tab" notes of 11 Dec for these items. Prototype updated the same day: all three open inside the shell as empty pages with a DEV note to insert the existing page; no outside links. Mirrored to Engine V3.
- 2026-12-11 — Engineer cards (Manager → Engineer Finder, Virtual Bench pages): Top interpersonal skills removed; Top technical skills shows the 6 highest-rated (sorted high → low) + "+n more". Prototype pads to 6 from a common pool where fixture data has fewer.
- 2026-12-11 — **Engineer Finder: Request to Add (enhancement — REPLACES the current Add to Virtual Bench function).** Card button "Request to Add" opens a modal: Virtual Bench (required; design-system dropdown listing the manager's own active benches, name + client) and Message (optional, 500 chars). Send request → toast; emails: manager receipt (perflog/emails/12-add-request-receipt.html) and internal request to humancapital@castillians.com (13-add-request-internal.html). Nothing is sent to the engineer; the engineer is not added to the bench until the team acts.
- 2026-12-11 — Engineer Finder country filter: DEV keep the same country list as the live filter today (all data-regulated countries, same groups and order); the prototype list is a sample. Only change: round flag icon (14px circle, cover-cropped) beside each country, in the list and on the trigger when one country is selected.
- 2026-12-14 — **Cobranded accounts (SD-3733).** Client "Cobranded platform = Yes": the side panel shows the client's uploaded logo (SVG, 157 × 56px) at the top in place of the Castillians logo, and "Powered by [Castillians]" between the profile row and Log out. Collapsed rail: toggle only. ≤1024px: client logo in the top bar, drawer as expanded. Replaces the old cobranded top menubar once signed in. Prototype: Manager Dashboard → Signed in as Elena Kovač · Cobranded (TD SYNNEX), with the Exertis logo as the placeholder upload. Mirrored to V3.
- 2026-12-14 — **Client sector field (SD-3676).** Zoho has no sector field or tag on clients, so Sectorial ratings had no source. DEV: create a multi-select **Sector** picklist on the Zoho client (Account) record using the platform sector list, sync it to the client record, and backfill every client with an active bench before launch. Behaviour for a client with no sector to be confirmed.
- 2026-12-14 — **Internal pages inside the shell (SD-3688).** Manage V Benches, Vetting and Managers & Clients no longer open the live pages in a new tab: they render inside the Internal dashboard shell with the side panel beside them (no old top menubar), content and permissions unchanged, responsive to the panel open / closed and the ≤1024px top bar + drawer. Prototype: empty pages with a DEV note to insert the existing page. Supersedes the "new tab" note of 11 Dec. Mirrored to V3 (Vetting, Managers & Clients; V3 replaces Manage V Benches with Subscriptions).
- 2026-12-14 — **Cobranded footer (SD-3733).** Cobranded manager accounts show the Castillians short footer (Figma castillians.com 9678:5965 / 9678:6081 / 9678:6216) at the end of every Manager dashboard page; breakpoints follow the content width. DEV: same links as the current site footer, synced with Sanity published pages. Non-cobranded accounts unchanged. Mirrored to V3.
- 2026-12-14 — **Website footer (SD-3719).** Every Internal, Manager and Engineer page ends with the castillians.com full footer (Figma Workspace 586:2; accordions below 1188px content width); cobranded accounts get the short footer instead. Slogan Bricolage 600. DEV: same links as the current site footer, synced with Sanity published pages. Mirrored to V3.
- 2026-12-14 — Footer breakpoint: desktop layout holds down to 1188px content width (the tightest fit of the bottom row); below that the tablet layout applies. Replaces 1000px.
- 2026-12-15 — **Welcome screens (SD-3734, SD-3735).** The post-login Welcome screens for engineers and managers are rebuilt inside the shell. Card icons = side panel icons, tiles keep the live colour coding. Engineer adds Work Log and Invoices cards; Manager adds Subscriptions and Organisation for client Admins. Engineer Vetted and Castillian modals redesigned to the design system. CV Summary and Brand Profile open as existing pages inside the shell (DEV note in the prototype). Prototype: "Signed in as" → Welcome screen · after log in, on each dashboard. Mirrored to V3.
- 2026-12-12 — Analytics period chips (PL-BE-07b, SD-3686): when a period has no ratings the % chip is hidden and the difference chip shows grey text — `No ratings this month` (latest empty), `No ratings last month` (previous empty, earlier ratings exist), `Nothing to compare yet` (no earlier ratings; replaces "First month on record"), `No ratings yet`. Checked against the full history, not only the periods on screen. The latest period is never compared with an older one across a gap. Prototype example: Paolo Torres has no reviews in Aug 2026 (fixture) — Engineer Dashboard → Paolo Torres → Analytics, or Manager Dashboard → Analytics → Paolo Torres.
- 2026-12-12 — Analytics graphs: an empty month (quarter, year) between two rated ones is **bridged** — line and fill run straight on to the next rated point, no break and no band. No marker on the empty period, grey x-axis label, hover tooltip "No ratings in Aug" ("No ratings yet" only before the first rating). Visual only: the headline chips still don't compare across it (Paolo Torres: "No ratings last month", no % chip). Supersedes this morning's "line breaks at the gap".
- 2026-12-15 — **Welcome screens (SD-3734, SD-3735), revised:** "Engineer account" / "Manager account" eyebrow removed; heading is "Welcome back, <first name>"; cards made compact — 20px padding, 40px icon tile (20px icon), title 17px, text 15px, grid min 260px with 16px gap.
- 2026-12-15 — **Welcome screens (SD-3734, SD-3735):** card grid capped at 3 columns (min 240px, drops to 2 / 1 when narrow), all cards equal height; cards follow the side panel order (Engineer: Work Log, Invoices, Performance Log, My Work, CV Summary, Profile · Manager: Performance Log, Virtual Benches, Engineer Finder, Subscriptions, Organisation, Brand Profile, Manager Profile).
- 2026-12-15 — **Manager Welcome (SD-3735) card copy:** Engineer Finder "Proactively search through our vetted engineering network." · Virtual Benches "View your ongoing benches of engineering capacity." · Performance Log "Rate and track the progress of engineers on your Virtual Benches."
- 2026-12-15 — Prototype only: guard added for a React focus error ("Failed to execute contains on Node") shown in the viewer overlay. Nothing for dev.
- 2026-12-15 — **Engineer Welcome (SD-3734) card copy:** Work Log "Log the hours you work on each Virtual Bench you service." · My Performance Log "View your performance on the Virtual Benches you service and request professional references." · My Work "View your saved work and the work you've applied for." (matches removed). Replaces the earlier "by requesting" copy fix.
- 2026-12-15 — **Welcome screens (SD-3734, SD-3735):** Engineer header drops the avatar and "Open to work" status. DEV note added: each card links to its page, which opens in the same screen inside the new shell (side panel beside it, matching item highlighted, no old menubar, no new tab).
- 2026-12-15 — **Welcome screens:** performance card title is now just "Performance" (Engineer: was "My Performance Log"; Manager: was "Performance Log"), matching the side panel.
- 2026-12-15 — **Engineer Welcome (SD-3734):** Vetted and Castillian cards made compact (236px column, 8px gap, 13px labels, 32px buttons). "My Work" card renamed **Work Tracker**; new **Specialist Work** card (side panel icon, #E5F4E2 / #4E9A45, "Browse specialist work that matches your skills and apply.") between Performance and Work Tracker, so all five panel items have a card.
- 2026-12-15 — Prototype: Manager "Signed in as" lists the spec reference managers first, labelled: Rachel Ortiz (Admin, multi-client Amazon + TD SYNNEX), James Whitmore (Admin, single client TD SYNNEX), Elena Kovač (Cobranded, TD SYNNEX). Elena added to the ENGINEERING-BRIEF persona table.
- 2026-12-15 — **Manager Welcome (SD-3735):** Brand Profile card removed (no longer offered); Admins see 6 cards. Prototype "Signed in as" (Manager): concise labels — Rachel Ortiz · Multi-client Admin, James Whitmore · Single-client Admin, Elena Kovač · Cobranded — then "Welcome screen · after log in"; dropdown widened to 290px so labels show in full.
- 2026-12-15 — Specs matched to the prototype: ENGINEERING-BRIEF now lists James Whitmore as Admin on TD SYNNEX (as in the prototype); SD-3733 FE gives Elena Kovač's current place in Signed in as (third).
- 2026-12-15 — **Engineer Welcome (SD-3734):** Vetted and Castillian status cards removed, with their two modals. The page is now the heading plus the seven cards, as on the Manager Welcome screen. BE needs only the first name.
- 2026-12-15 — **Internal Welcome screen (SD-3736, new).** Post-login landing page for the Castillians team inside the Internal shell: "Welcome back, <first name>" and one card per side panel item in panel order, Admin last (Performance, Manage V Benches, Channel & Billing, Engagements, Vetting, Managers & Clients, Admin). Same card style and grid as SD-3734 / SD-3735; each card opens its page inside the shell. Prototype: Internal Dashboard → Signed in as → Welcome screen · after log in.
- 2026-12-15 — **Loading skins (SD-3737, new).** Skeleton screens on every page and data section of all three dashboards: shown only after 300ms, kept at least 400ms, mirror the real layout, soft 1.6s pulse (static with reduced motion), shell stays usable, section skins fill in independently, error state + Retry on failure. Prototype: top bar → **Loading skins** (gallery of the four skins; "Simulate slow load" there adds a 1.2s load on every page change).
- 2026-12-15 — **Footer (SD-3719):** top and bottom padding equal below the red bar (104 / 110 / 62px desktop / tablet / mobile).
- 2026-12-15 — Prototype top bar widened to 1600px so every control fits; Internal "Signed in as" 220px.
- 2026-12-15 — **Loading skins (SD-3737), revised:** one skin per page built from that page's own blocks (no generic cards / table skins); the Loading skins page lets you pick any page of the current dashboard to preview its skin.
- 2026-12-15 — **Vetting redesign (SD-3738, new).** Design-system page inside the Internal shell; functions unchanged: filter chips (All / New / Previously ignored), search, editable skill names, per-row Add / Ignore plus Add all shown / Ignore all shown, inline duplicate check (Add disabled), Show more, sticky Submit / Clear footer, View platform skills modal, Add a skill. Reviews tab: same functions, restyle to match.
- 2026-12-15 — **Managers & Clients redesign (SD-3739, new).** Design-system page inside the Internal shell; functions and data handling unchanged (platform DB + Zoho): stat tiles, Managers / Clients tabs, search, tables, Manage manager modal (account access + invite, details, read-only email, currency) and Manage client modal (details, account admin, cobranded set-up with vanity URL / publish / logo / domains, Technology Capacity Catalogue access with All-or-selected managers and benches). Welcome card copy for Vetting: "Vet new skills and reviews from engineers."
- 2026-12-15 — **Cobranding is client-level (SD-3733):** every manager associated with a client that has cobranding enabled sees the cobranded side panel and short footer (prototype: all TD SYNNEX managers, incl. James Whitmore and Elena Kovač). The Cobranded client switch in Managers & Clients (SD-3739) turns it on / off for them.
- 2026-12-15 — **Vetting (SD-3738):** Add a skill removed; Reviews tab now shows "This section is coming soon · Here you’ll be able to view and action reviews obtained by engineers." (nothing built yet).
- 2026-12-15 — **Managers & Clients (SD-3739):** Special client column removed; the button is always "Send invite" (DEV: keep current invite behaviour, statuses and email templates); manager's client shown read-only ("Set on Zoho"); stat tiles use design-system tooltips; Clients table keeps Account admin and Catalogue access.
- 2026-12-15 — **Managers & Clients (SD-3739):** modals widened to 1060px with the current page's layout (details in 2 columns, cobranded and catalogue in 3); all dropdowns now the design-system Dropdown (field variant); grouped fields (vanity URL, domains) and logo preview get visible borders.
- 2026-12-15 — **Mobile alert and action cards (SD-3694, SD-3695):** at ≤640, each action's title sits on its own line under the type chip at 18px (Bricolage 700); each alert's subject (engineer or client) is 19px and the divider between alerts is `#E5E5E5`, so alerts are easy to tell apart. Desktop unchanged.
- 2026-12-15 — **Mobile alerts (SD-3694):** padding 20px top and bottom (equal); spacing between the lines of each alert reduced to 10px (title → chips 12px).
- 2026-12-15 — **Managers & Clients (SD-3739):** Account admin "Not set" option removed; every client always has an Account admin (defaults to its first manager).
- 2026-12-15 — **Mobile alerts (SD-3694):** status and time chips sit on top; the name is centred with the avatar; See more expands its details underneath (was above the chips). Order: chips → avatar + name → title → Client • Bench → See more → details → CTAs.
- 2026-12-15 — **Mobile alerts (SD-3694):** engineer and client avatars the same size (36px); the name (17px) always sits on the same line as the avatar, wrapping beside it if long.
- 2026-12-15 — **Toasts (all dashboards):** at ≤1024px the toast always sits 12px under the top bar (it was hidden behind it); on mobile (≤640px) it is full width at the top under the top bar, and smaller (padding 10px 14px, 20px check, title 15px). See UI-STANDARD §4.6.
- 2026-12-16 — **Engineer cards (SD-3703, used by Engineer Finder SD-3704):** the Castillian star ribbon in the top-right corner is removed; it is now a `Castillian` chip right after `Available`, with the same tooltip. The name row no longer reserves space for the ribbon.
- 2026-12-16 — **Existing page redesigns, epic SD-3741 (UI only; functions unchanged unless Luigi approves a story saying otherwise):** SD-3738 and SD-3739 moved in. New **SD-3742** Engineer Specialist Work + work description redesigned in the design system (header card, search + suggestions, field-style filter popovers with Apply/Clear, Open Work single-select, card grid with Save, pagination Dropdown; description page with facts panel, sticky Apply/Save + Forward by email + Share, keyboard ← / →, Relevant Opportunities, Apply modal; bottom action bar ≤1024px). New **SD-3743** Work Tracker (existing My Work) redesigned: header + Search Work, Saved / Applied page tabs, same work card (Applied chip). DEV notes for both pages removed. **SD-3738 Vetting:** All / New / Previously ignored is now a segmented control like the Clients tabs; the sticky footer keeps the card outline.
- 2026-12-16 — **Specialist Work filters (SD-3742):** a filter with selections or open shows a black 1px outline only (no yellow tint); the (n) count is always black.
- 2026-12-16 — **Scope (SD-3742 Specialist Work + work description, SD-3704 Engineer Finder):** the redesigns apply logged in (dashboard shell) **and** logged out; logged out, the same redesigned content sits inside the logged-out website menubar and footer (no dashboard side panel).
- 2026-12-16 — **Work cards (SD-3742 / SD-3743):** seniority bars icon is dark grey #787878 (inactive #E0E0E0), matching the position icon.
- 2026-12-16 — **Work cards (SD-3742 / SD-3743):** job title 22px (was 20px).
- 2026-12-16 — **Specialist Work + Work Tracker (SD-3742 / SD-3743):** **Grid / Rows** view toggle beside the count / tabs (new function, approved by Luigi), remembered for the session, hidden ≤900px; skill tags use the design-system SkillTag; Ongoing status dot is yellow (#F6BD2A).
- 2026-12-16 — **Arrows platform-wide:** every dropdown / filter / multi-select uses the one design-system chevron and rotates 180° (up) when open, animated 220ms. Fixed: Specialist Work filters (SD-3742) and Managers & Clients multi-selects (SD-3739), which used other chevrons. UI-STANDARD updated.
- 2026-12-17 — **Client sector = Zoho Industry (SD-3676 §3a).** HC/CX confirmed Zoho already has an **Industry** field on client profiles (e.g. *Technology & IT Services*). No new sector field or tag: Sectorial Performance uses the client's Industry, the sector list is the Zoho Industry values, one sector per client. CX team fills in any missing Industry, at least for every client with a subscription, before launch. Supersedes the 14 Dec note that DEV creates a multi-select Sector field. Still open: behaviour for a client with no Industry.
- 2026-12-17 — **No Industry on a client (SD-3676):** confirmed by product: the review **can't be submitted** until CX fills in the client's Industry in Zoho (`422 client_sector_missing`; form kept, error toast). **Prototype sector names (Fintech, Telecommunications, …) are sample data**; real sectors are the Zoho Industry values, never a hard-coded list.
- 2026-12-17 — **No-Industry state in the prototype (SD-3676):** review page Sector shows "Not set" with a red line; submit is blocked with a new **error toast** ("Can’t submit yet", UI-STANDARD §4.6). Insight stands in for a client with no Industry (Manager → Sinead Doyle → View & Approve Review). Mirrored to V3.
- 2026-12-17 — **Specialist Work filters (SD-3742):** the `(n)` count updates live while options are ticked; "Search skills…" placeholder grey. Mirrored to V3.
- 2026-12-17 — **Manager: Technology Capacity Catalogue in the side panel (SD-3744, UI enhancement):** item "Capacity Catalogue" after Engineer Finder, only for managers with Catalogue access (SD-3739); page restyled to the design system. Prototype: Manager → Rachel Ortiz → Capacity Catalogue. Mirrored to V3 (where the Internal dashboard also gets the catalogue in its panel).
- 2026-12-17 — **Outline strokes, platform-wide:** 1px `#E5E5E5`, 12px corners on every card, panel, field and tertiary button, including the embedded Engine pages (no 2px, no `#EDEDED` container outlines, no 8px card corners). UI-STANDARD §1.3. Mirrored to V3.
- 2026-12-17 — **Date pickers:** design-system DatePicker (UI-STANDARD §2.3a) replaces every native date input (Change capacity plan "Commences on", Catalogue enquiry "Preferred start"; V3 Subscriptions Start / Expiration). Mirrored to V3.
- 2026-12-17 — **No pro-rating in tooltips:** Capacity / Subscription tooltips on Virtual Bench cards no longer mention pro-rating (internal workaround: mid-month starts set up with a manually pro-rated sub, updated to the full month at the next month's start). PLATFORM-BRIEF BE-03 note. Mirrored to V3.
- 2026-12-17 — **Capacity Catalogue (SD-3744):** engineer cards are now the latest Engineer Finder card; bench-type menu tightened.
- 2026-12-17 — **Prototype last updated** note added before every prototype link (specs, README, Jira). Update it with every prototype change.
- 2026-12-17 — **Prototype last updated:** one date, at the top of the repo README, updated with every prototype change. Every spec and every release Jira ticket points to it, right before the prototype link.
