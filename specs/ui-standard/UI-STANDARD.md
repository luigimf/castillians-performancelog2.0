# Castillians Platform: UI standard

The current UI standard for every dashboard (Internal, Manager, Engineer) and every Platform Engine page. It came out of the **Performance Log 2.0** build and is shipped to existing Engine pages through **SD-3719** (`ENGINE-UI-WORK-ITEM.md`).

- **This document holds current values only.** When a value changes, edit it in place and add a dated line to the change log at the end. Nothing below is outdated.
- **Visual reference:** `UI Component Reference.dc.html` (bundled to `specs/ui-standard/component-reference.html`) shows every component below, live, with its values. Read values off the page; if it and this document disagree, raise it.
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

- **Reference build:** `Engine V2: Performance Log 2.0.dc.html` (prototype, bundled to `prototype/engine-v2-performance-log-2.0/`).
- **Bound design system:** the Castillians Design System bundle still ships the older values (2px borders, 4–8px corners, 45–50px controls). Where they differ, **this standard wins** and the component is overridden — the override table is PL-FE-07 in `specs/engine-v2-performance-log-2.0/ENGINEERING-BRIEF.md`.
- Each section ends with **Engine today**: what changes on existing pages.

---

## 1. Foundations

### 1.1 Colour
| Token | Value | Use |
|---|---|---|
| Ink | `#141313` | Text, primary buttons, active states |
| Ink hover | `#2C2926` | Primary button hover |
| Grey 700 | `#4D4D4D` | Secondary text |
| Grey 500 | `#787878` | Tertiary text, placeholders, icons, uppercase labels |
| Grey 400 | `#828282` | Search magnifier |
| Stroke | `#E5E5E5` | Every outline (§1.3) |
| Stroke hover | `#CFCFCF` | Outline on hover |
| Stroke focus | `#BDBDBD` | Field focus |
| Divider | `#EDEDED` | Inset dividers inside cards |
| Fill | `#F8F8F8` | Tertiary buttons, chips, close buttons |
| Fill hover | `#F2F2F2` | Hover fill, selected dropdown row, selected nav item |
| Page | `#F9F9FB` | Page background |
| Card | `#FFFFFF` | Cards, panels, tooltips |
| Brand red | `#D01329` | Brand accents only, never status |
| Star | `#F5B301` | Trust Rating and overall-rating stars |

### 1.2 Type
| Role | Font | Weight / size |
|---|---|---|
| Page title (H1) | Bricolage Grotesque | 700 42px (mobile: card titles 30px) |
| Section / card title | Bricolage Grotesque | 700 20–28px |
| Buttons, field text, labels | Bricolage Grotesque | 600 15px (40px controls), 600 14px (35px controls); field text 500 15px |
| Uppercase field titles | Bricolage Grotesque | 700 12px, 0.05em tracking, `#787878` |
| Body, tables, chips, tooltips | Montserrat | 500 12–16px |
| Ratings (figures) | Bricolage Grotesque | 700, sized per context (§6) |

Placeholders: Bricolage 500 at the field's size, `#787878`. A placeholder that stands in for a selected value ("All engineers") is ink.

### 1.3 Strokes, corners and hover — platform-wide
| Component | Outline | Radius |
|---|---|---|
| Cards, panels, modal inner cards, list containers | 1px `#E5E5E5` (inset box-shadow) | 12px |
| Fields, search bars, dropdown triggers and panels | 1px `#E5E5E5` | 12px |
| Filters and toggles | 1px `#E5E5E5` (active: §2.4) | 12px |
| Tertiary / outline buttons | 1px `#E5E5E5` (ink outline buttons: 1px `#141313`) | 12px |
| Primary and every other button, incl. disabled | — | 12px |
| Outlined chips | 1px | 12px on engineer-card row chips; flag / status / event chips fully round |

- **Hover:** outline `#E5E5E5 → #CFCFCF`; fill `#F8F8F8 → #F2F2F2`; 300ms `cubic-bezier(0.35, 0, 0.25, 1)`.
- **Focus (fields):** outline `#BDBDBD`. **Open dropdown trigger:** 1px ink.
- **Disabled:** no hover state, 50% opacity, `not-allowed` cursor.
- **No layout shift** on hover, toggle, tab switch, filter change or paging. Text weight never changes between states; the tooltip or card never lifts.
- Avatar-stack white rings (2px `#FFFFFF`) are intentional.
- **Engine today:** 2px `#E5E5E5` borders, 4px (buttons, fields), 6px (inputs, pills) and 8px (cards) corners.
- **One stroke everywhere (17 Dec 2026):** every card, panel, list container, field, dropdown, date picker and tertiary button outline is **1px `#E5E5E5`** with **12px** corners, on every page of every dashboard, including the existing Engine pages (Virtual Benches, Subscriptions, Organisation, Work Log, Invoices, Channel & Billing, Engagements). No 2px strokes, no `#EDEDED` outlines on containers, no 8px card corners. Chips keep their own stroke (`--gray-150`, §3).

### 1.4 Icons
- **Info (tooltip trigger):** 16px, viewBox 16: ring r 6.4 / 1.4px, stem 1.5px, dot r 0.9, `#787878`. The only tooltip icon platform-wide; no filled dots. The Actions and Alerts header info buttons use the same icon inside a 36px round hit area.
- **Padlock (locked field):** 14px, viewBox 16: body 10 × 7.5 at (3,7), rx 1.5; shackle `M5.25 7V5a2.75 2.75 0 0 1 5.5 0v2`; 1.5px, `#787878`.
- Line icons 14–20px, single colour, `currentColor`. No emoji.
- SVG source: `Engine V2: Performance Log 2.0.dc.html` (search `aria-label="About these criteria"` and `<title>Locked</title>`).
- **Engine today:** filled grey "i" dot; mixed solid lock icons.

---

## 2. Controls

### 2.1 Buttons — two sizes
| Size | Used for | Height | Padding | Type |
|---|---|---|---|---|
| **40px** | Page-header actions, filter-row actions, primary form submits | 40px | `0 14px` | Bricolage 600 15px |
| **35px** | Card, row and modal actions (Action, Ignore, Review, Read, Approve, Send reminder, Withdraw, Pin, Dismiss, See more, Edit, Remove, modal buttons) | 35px | `0 12px` | Bricolage 600 14px |

| Variant | Fill | Outline | Text | Hover |
|---|---|---|---|---|
| Primary | `#141313` | — | white | `#2C2926` |
| Tertiary | `#F8F8F8` | 1px `#E5E5E5` | ink | fill `#F2F2F2`, outline `#CFCFCF` |
| White | `#FFFFFF` | 1px `#E5E5E5` | ink | fill `#F2F2F2` |
| Ink outline (View Profile) | `#FFFFFF` | 1px `#141313` | ink | fill `#F2F2F2` |
| Accent (View & Approve Review) | `#FFF4DC` | 1px `#F2D79A` | `#8A5300` | `#FDEBC4` |

- All corners 12px, line-height 1, no border (outline via inset box-shadow).
- Icon + label: 14px icon, 6px gap.
- Disabled buttons stay visible when the action exists but isn't available, with a tooltip explaining why (e.g. Create Review on the Manager dashboard).
- Mobile (≤640px): row and modal buttons go full width and stack.
- **Engine today:** DS Button tertiary 45px, Bricolage 16px, 2px border; card actions ("View Channel", "View Work Log") 45px; red primary on some cards.

### 2.2 Fields and search bars
- 40px tall, `padding: 0 14px` (search: icon inset 15px, text 41px), 1px outline, 12px corners, Bricolage 500 15px ink.
- Search: 16px magnifier `#828282`, 10px gap; input `padding: 0`; 20px ✕ appears only when there is text. No Search / Reset buttons on in-page searches (Engineer Finder keeps its Search + Reset).
- Engineer / client search fields open a results dropdown (avatar, name, secondary line). A chosen value shows its avatar and the name in ink.
- Textareas: same stroke and corners, 12px 14px padding, Montserrat 500 14px; counter `n / 500` bottom right, `#787878`.
- Field titles above fields: uppercase small titles (§1.2) in filter cards; sentence-case labels (Bricolage 600 14px) in forms.
- Errors: message under the field, Montserrat 500 12px, `#C0362C`; outline `#C0362C`.
- **Engine today:** DS `Input` 50px, 2px border, radius 6px, Montserrat 14–16px, no search icon.

### 2.3 Dropdowns — design system only
- **Never a native `<select>`.** Trigger = field (§2.2) + 12px chevron; open = 1px ink outline.
- Panel: white, 1px `#E5E5E5`, 12px corners, `0 4px 41px rgba(0,0,0,.1)`, 6px padding, max 280px tall (scrolls), min width = trigger, max 360px; rows `9px 10px`, 8px corners, Montserrat 14px (13px in chips / table cells); selected row `#F2F2F2` / 600. Disabled trigger 55% opacity. Chevron flips when open.
- Closes on outside click, Escape or scroll. Multi-selects (e.g. Actions → Type) keep the panel open and include **All**.
- Options can carry an avatar, client tile, icon, rating or count.
- **Engine today:** native selects and the DS `Select` (50px, 2px, radius 6px).

### 2.3a Date pickers — design system only (17 Dec 2026)
- **Never a native `<input type="date">`.** Use the design-system **DatePicker** (`DatePicker.dc.html` in the prototype).
- Trigger = field (§2.2): 40px, 12px corners, 1px `#E5E5E5`, ink when open; value "17 Dec 2026", placeholder "DD/MM/YYYY" in `#787878`; calendar icon right.
- Calendar panel: white, 12px corners, 1px `#E5E5E5` + `0 4px 41px rgba(0,0,0,.1)`, 288px wide, 12px padding. Header: month + year (Bricolage 600 15px) with previous / next chevron buttons (32px, 8px corners). Monday-first grid, weekday initials Montserrat 600 11px `#787878`; days 36px, 8px corners, Bricolage 500 14px; other-month days `#BDBDBD`; hover `#F2F2F2`; **selected** = ink fill, white text; **today** = 1px ink outline; outside min / max `#D0D0D0`, not clickable. Footer (1px `#EDEDED` divider): **Clear** (grey ghost) and **Today** (32px, 1px ink outline).
- Closes on pick, outside click, Escape or scroll. Opens upwards when there's no room below. Value stays ISO `YYYY-MM-DD`.
- Used on: Manager → Subscriptions → Change capacity plan ("Commences on"), Internal → Subscriptions bench (Start / Expiration date), Technology Capacity Catalogue → Enquire ("Preferred start"), and any future date field.

### 2.4 Filters and toggles
- Same box as a field: 40px, 1px outline, 12px corners, Bricolage 500 15px.
- **Toggle on:** `--warning-50` fill + 1px `--warning-border` outline, 8px dot in `--warning-border` (off: `--gray-300`).
- **Filter cards (Actions):** two halves — SEARCH and FILTER — with uppercase field titles; fields fill their row; dividers respect the card padding; the container never changes height when values change.
- **Engine today:** "Approval required only" toggle 50px, radius 6px.

### 2.5 Tabs
| Type | Style |
|---|---|
| **Page tabs** (Clients · Engineers · Alerts · Actions; Engineers · Analytics; Analytics · Reviews · References) | Existing Engine page-tab style: 24px type, 15px padding, radius 10; active white with 1px `--gray-150`. 28px below. Header and card stay in the identical position on every tab. |
| **Segmented** (view switchers inside a card) | Track `#F4F4F2`, 4px padding, radius 10, 4px gap; tabs 36px, `0 14px`, radius 7, Bricolage 500 15px; selected white with `inset 0 0 0 1px rgb(220,220,220), 0 1px 3px rgba(20,19,19,.08)`, ink; others `#5A5A5A`. One row, never wraps (scrolls, scrollbar hidden). |
| **Virtual Bench selector** | 52px tabs: 32px client tile, client (Bricolage 600 16px), bench (Montserrat 500 15px `#787878`). "All benches" first. |

Responsive: segmented tabs → full-width dropdown at ≤760px; Internal page tabs share one row at ≤1024px and become a 48px dropdown (with badges, e.g. "Alerts · 16 new") at ≤640px; engineer profile tabs scroll horizontally on one line on mobile.

### 2.6 Pagination
- Arrow pager: "Showing x–y of n" (Montserrat 500 13px `#4D4D4D`) on the left; on the right a 40px square previous button, "Page N of M" (Montserrat 500 14px ink), 40px next button, 12px gaps. Buttons `#F8F8F8`, 1px `#E5E5E5`, 12px corners, hover `#F2F2F2`. The pager keeps its position on screen when the page changes.
- "See more (n remaining)": 35px tertiary, batches per screen (Inbox 10, Work Logs 10).
- Mobile: centred and stacked.

---

## 3. Chips, tags and labels

| Kind | Style |
|---|---|
| Flag, status and event chips | 22px, `0 8px`, **fully round**, Montserrat 600 11px |
| Change chip (+0.2 / −0.1) | 24px, `0 9px`, fully round, 600 12px; up `#EAF7EF` / `#1B7D44`, down `#FDECEC` / `#C0362C`, flat `#F2F2F2` / `#4D4D4D` |
| Neutral / info chip (engineer card row, time chip) | `#F8F8F8` or white, 1px `#E5E5E5`, 12px corners, `7px 10px` (cards) or 22px tall (rows), Montserrat 500 11px (row chips 600), nowrap, 6px icon gap |
| Rating / flag chip | Colour follows the **rating**, never the flag type: 1–2 `#FDECEC` / `#C0362C` · 3 `#FFF1E0` / `#B4560B` · 4–5 `#EAF7EF` / `#1B7D44`. "Not getting better but still 4–5" (Slight decline): lime `#F4F9DA` / `#4F5E0A` |
| Client check-in chip | On track `#E7F8F1` / `#0B7A55` · Attention required `#FFF1E0` / `#B4560B` · Immediate attention `#FDE9E9` / `#B42323` |
| Pending approval | amber (`#FFF4DC` / `#8A5300`, ring `#F2D79A`) |
| Latest review | blue `#EAF1FC` / `#1F5FBF`, ring `#B9CFF2` — never confused with pending |
| Event chip (Approved by manager …) | white, 1px `#E5E5E5`, 22px, 11px / 600 |
| Action type chip (Rating · Approval · Check-in) | white, 1px `#E5E5E5`, with type icon |
| Hours type (On Call · Emergency) | red StatusBadge (danger); Normal shows none |

- One label never appears in two colours.
- **Sector / vertical** are **subtitles, not tags**: secondary text "Job-specific skills: Cloud & DevOps" / "Sectorial Performance: Fintech" (Montserrat 500 12px `#787878`). In grouped lists the group heading is Bricolage 700 12px uppercase, 0.05em, `#787878`.
- Skill tags: `#F8F8F8`, 1px `#EDEDED`, 11px.
- Emails use 4px chip corners (email-client safe).

---

## 4. Surfaces

### 4.1 Cards
- White, 1px `#E5E5E5`, **12px** corners — top-level and every nested card / box. Flat; clickable cards darken the outline on hover (`#CFCFCF`).
- **Padding:** Engine page cards **30px** (Virtual Benches page is the reference); tab cards 24px with a single 16px rhythm (tabs → filters → content); mobile header cards 20px.
- **Dividers:** 1px `#EDEDED` (section dividers too), inset to the card padding — never edge to edge. Only between groups, not between rating rows.
- **Combined page card:** sections that belong together (header + chart + list) share one card with inset dividers.
- **Engine today:** 2px border, 8px corners.

### 4.2 Tables
- Fluid columns (`minmax(0, …fr)`); actions column always fully visible.
- When the table's own width < 900px (Admin: 1100px), rows become labelled two-column cards; ≤560px one column.

### 4.3 Avatars
- **Clients:** the design-system `Avatar` (alphabet-keyed colour tiles) with a 22% radius — rounded squares (≈6px at 28px, 9px at 40px).
- **People:** round. Engineers carry the vetted badge (`assets/icons/vetted.svg`) bottom right: 17px at a 40px avatar (offset −2px), 13–14px on 28–32px avatars (offset −3px).
- Inline sizes: 20–24px in rows, 32–40px on cards, 48–56px on headers.

### 4.4 Tooltips and hover cards
- Always the top layer. White, 1px `--gray-150`, 12px corners, `0 8px 30px rgba(0,0,0,.10)`; padding 12 × 14px (hover cards 14 × 16px); Montserrat 500 12px / 150% (long help text 160%), sentence case.
- **Engineer hover card** (avatar or name): 40px avatar + badge, name + Trust Rating, email, phone, Based in + flag.
- **Manager hover card:** 40px avatar, name, email and phone rows with icons.
- **People list** (e.g. managers on a bench): uppercase 11px label, then rows of 24px avatar, name (600 12px), email (500 11px `#787878`).
- Touch devices: tap opens, tap again or elsewhere closes. Mobile: pinned to 16px side margins.
- Info-icon tooltips open on icon hover / focus only.

### 4.5 Modals
- White, 12px corners, centred, scrim `rgba(20,19,19,.4)` on every modal. Width per content (480–640px); full-screen sheet on mobile where content is long.
- **Close (×):** 35px square, `#F8F8F8`, 1px `#E5E5E5`, 12px corners, 12px glyph, hover `#F2F2F2`. Closes on ×, Escape and backdrop.
- Fields 40px; footer buttons 35px (Cancel = tertiary, confirm = primary), right-aligned; stacked full width on mobile.
- Confirm modal for bulk actions (Mark all as read, Dismiss all, Mark all as resolved, Approve on behalf, Withdraw).

### 4.6 Toasts
- Existing Engine **SuccessToast**, unchanged: `#F6FFFA` fill, `inset 0 0 0 3px #88EEA7` + `0 4px 20px rgba(0,0,0,.06)`, 16px corners, padding 15px 24px; 26px `#15E16A` check circle; "Success!" Bricolage 700 18px over the message (Montserrat 500 12px / 145%, `#4D4D4D`). Sized to the message: min 330px, max 440px, wraps rather than clips. Fixed top 72px, right 32px; auto-dismiss. Mobile (≤640px): full width with 12px sides, docked to the bottom.
- **Error toast** (new, 17 Dec): same size, position and timing as the SuccessToast (stays 5s). `#FFF6F7` fill, `inset 0 0 0 3px #F5A3AD`; 26px `#D01329` circle with a white `!`; title "Can’t submit yet" Bricolage 700 18px over the message. Used when an action is blocked, e.g. a review for a client with no Industry (SD-3676).

---

## 5. Layout and navigation
- **Position by breakpoint (2026-12-15):** desktop (side panel) 72px from the top, 32px from the right. **≤1024px** (top bar showing): always 12px under the top bar (`top: top bar bottom + 12px`), 16px from the right, above the top bar and side panel (z-index over both); never behind or over the top bar. **≤640px (mobile):** full width at the top under the top bar (12px side margins, 8px under the bar) and smaller: padding 10px 14px, 12px corners, 2px border `#88EEA7`, 20px check, "Success!" 15px, message 12px, 10px gap. No longer at the bottom of the screen.

### 5.1 Page frame
- Page `#F9F9FB`; content max-width **1184px**, `padding: 40px 32px 80px` (1520px with 40px gutters when the Internal side panel is collapsed on desktop).
- **Mobile (≤720px), Manager + Engineer:** 24px top, 18px sides, 64px bottom; top bar sides 18px so the panel icon and logo align with content.
- H1 Bricolage 700 42px + subtitle Montserrat 16px `--gray-700`, max-width 640px, 150%. No icon before the title; every page puts them in the same place.
- Website footer at the end of every page.
- **Engine today:** max-width 1240px, `padding: 36px 32px 88px`.

### 5.2 Side panel (Internal, Manager, Engineer)
- 280px expanded, 76px icon rail collapsed. Pinned under the app bar; never scrolls with the page. White, 1px `#EDEDED` right border.
- Header: logo + 36px collapse button. Items 46px, `0 14px`, 14px icon gap, radius 8, 20px line icon, Bricolage 500 16px; selected `#F2F2F2` fill + ink (weight unchanged); others `#8A8A8A`.
- Bottom: Admin (Internal), signed-in user (avatar + full name), **Log out** (same row style, same colour).
- **≤1024px (tablet + mobile):** 60px sticky top bar (toggle + logo, left-aligned with the page margin) and an overlay drawer, min(320px, 86vw), full viewport height, scrim; closes on choose, scrim or toggle.
- Items per dashboard: Internal — Performance, Manage V Benches, Channel & Billing, Engagements, Vetting, Managers & Clients, Admin (Manage V Benches, Vetting and Managers & Clients render inside the shell — SD-3688). Manager — Performance, Virtual Benches, Engineer Finder, Organisation + Subscriptions (Admins). Cobranded manager accounts: client logo (157 × 56px) at the top of the panel and "Powered by Castillians" above Log out (SD-3733). Engineer — Work Log, Invoices, Performance, Specialist Work, Work Tracker (Specialist Work incl. work description pages, Work Tracker and My Profile render inside the shell, never with the old navbar / menubar — SD-3732).

### 5.3 Back links
14px left arrow, 8px gap, Bricolage 600 13px, `--gray-700`, hover ink.

### 5.4 Responsiveness
- Layouts respond to the **content column's width** (container queries), not the viewport, so the side panel never pushes content out of a card.
- Breakpoints: **1100 · 1024 (viewport: side panel → top bar) · 1000 · 900 · 760 · 720 · 640 · 560 · 520 (card-level)**.
- No horizontal page scroll on any page at 390px. Text never below 12px on mobile.

---

## 6. Ratings

| What | Display |
|---|---|
| **Trust Rating** (global) | One filled star `#F5B301` + score, 1 dp. Never pills, never a "Trust rating" label, nothing when null. Sizes: profile header 24px star / 22px figure · Virtual Bench card 20 / 20 · Performance card 18 / 16 · Inbox / alert rows 17 / 15 · chips and search options 12–14 |
| **Overall averages** (category, skill, reference, engineer-level analytics) | Star + score |
| **Bench rating** on Performance cards, Inbox strips, Alerts, Find a review, review headers | Figure only: "Bench rating 4.2" |
| **Bench rating** on Virtual Bench engineer cards, dropdowns, analytics lists | Label + pills + figure |
| **Individual review rating** (and per-criterion scores inside a review) | Pills + figure |
| **Clients tab / Manager Analytics** (bench and client performance) | Pills |

**Pills:** 5 segments, 14 × 7px (cards) or 12 × 6px (compact), radius 2, 3px gap, empty `#EDEDEF`; score 8px after. Bars: 1 `#C62F1F` · 2 `#DD632D` · 3 `#E3A70C` · 4 `#5BC957` · 5 `#19BF97`. Pill / chip colours: 1 `#C9301F` · 2 `#E0662E` · 3 `#EDAF05` · 4 `#6ACC5A` · 5 `#0BC498`. Band = rounded score. Applies to every rating platform-wide, historic to today, including client and reference review forms. Review-page rating buttons switch colour instantly on hover.

**Copy:** sort toggles "Top performing" / "Needs improvement"; 1–2 low, 3 "Needs improvement"; ratings always out of 5, never %.

---

## 7. Charts
- Y axis fixed 0–5.0. Area: green fade above 3.5, red below.
- Load: line draws left → right (1.2s), area fades in, points pop in, latest point and tooltip last; replays only when data changes; off under `prefers-reduced-motion`.
- Hover chip shows the value; click locks the point, click away returns to latest.
- Mobile: compact view — larger type, whole-number axis, first / last / selected labels only.

---

## 8. Copy conventions
- Sentence case for headings, Title Case for buttons.
- Periods: "Mar 2021 to Jun 2024 (3 years 4 months)".
- Dates: `18 Sep 2026` (3-letter month).
- Reference (not "review") on vetting-reference pages.

---

## 9. Component-specific standards

### 9.1 Engineer cards (Manager: Virtual Bench page, Engineer Finder)
- Header: name (nowrap) → Trust Rating; on Activated bench cards a 1px `--gray-150` divider then the bench rating + "&lt;Bench&gt; · Based on n reviews" (hidden with no reviews). Badge top right: Castillian shield-check (`#FFF8E5` pennant, `#D49500` glyph).
- Chip row: Available · Seniority (3-bar icon + tooltip) · AI Ready (sparkle icon + tooltip) · Based in &lt;round flag&gt; &lt;country&gt; · **UTC ±n** · Working from Anywhere (globe icon + tooltip).
- Top technical skills: 6, star + average inline, "+n more" on its own line. No interpersonal skills.
- Actions: View Profile (ink outline) · Request to Activate / Request to Add (primary) · Remove — one size, 40px.
- Padding 28px top / bottom, 24px sides; 22px around skills.
- Narrow (card ≤520px): 40px avatar, 20px name, bench rating as a chip on its own line, chips aligned with the avatar, badge 28 × 40, buttons stacked.

### 9.2 Manager → Performance engineer card
Name → Trust Rating → diagonal arrow. Pending: one yellow card per review awaiting this manager (fill `#FFFCF3`, ring `#F2D79A`) — client / bench, bench rating, the review's pills, flag chips, "Submitted by &lt;who&gt; · &lt;date&gt;" last, View & Approve Review. Horizontal when there is only one. Nothing pending: one bench card per bench (client, bench, managers on one line, bench rating). Mobile: client row, bench name on its own line, bench rating beneath.

### 9.3 Inbox and alert rows
40px avatar centred on the name line; name 17px / 700 + Trust Rating + ↗; review strip on one line with dividers (two lines, no dividers, when the row < 520px); flags on a second row. CTAs drop to their own line at ≤1100px, left-aligned.

### 9.4 Engineer profile header (all dashboards)
Name Bricolage 700 28px → Trust Rating (24px star). Chip row as §9.1. Phone and email line below.

### 9.5 Admin
Role chips neutral grey; team chips keep label colours; legacy-domain email chip amber. Locked domain picker with padlock.

### 9.6 Invoices — upload your own invoice
One upload slot per bench (bench · client · currency), one PDF < 10MB each; Submit needs at least one.

### 9.7 Legal pages
One template for /terms-and-conditions and /privacy-policy; grey `#F8F8F8` header band, 52px title, field-style document switcher, sticky contents list, Montserrat 15px / 175% body, lettered clauses. No side panel or footer.

---


### Dropdown arrow (16 Dec 2026)
- One chevron everywhere: the design-system chevron-down (`assets/icons/chevron-down.svg`, 11.46 × 7, ink fill) on every dropdown, filter, multi-select and accordion trigger. No other chevron drawings.
- **Animates:** points down when closed and rotates 180° to point up when open, `transform 220ms cubic-bezier(0.35,0,0.25,1)` (the Dropdown component uses the same rotation).

## Change log
- **2026-12-17:** One outline stroke platform-wide (1px `#E5E5E5`, 12px). Design-system date picker (§2.3a) replaces native date inputs.
- **2026-12-17:** Error toast added (red variant of the SuccessToast).
- **2026-12-16:** One dropdown chevron everywhere; rotates up when open (220ms).
- **2026-12-12:** No 45px controls remain: Engineer Finder search card, review-page read-only fields, My profile fields, Platform Pages DS buttons and domain fields → 40px; Add / Edit action modal buttons → 35px. Any 45px control found later is moved to 40px (35px in modals and rows).
- **2026-12-12:** §6 bench rating: Virtual Bench engineer cards keep label + pills + figure (checked against the build); figure only applies to Performance / Inbox / Alerts cards and strips.
- **2026-12-12:** Modal close: every close button in the Platform Pages modals (work log, invite members, help, upload invoice, hours / plan requests, new Virtual Bench, subscriptions, report and invoicing reports, add brand) moved from a bare 16–18px × to the 35px square (V2 and V3). Info icon: Actions / Alerts header buttons already use the canonical icon.
- **2026-12-12:** Reference page: avatars now the design-system Avatar; side panel and log-out icons, info and padlock SVGs copied from the build. Second info-icon variant in the prototype (Actions / Alerts headers) recorded.
- **2026-12-12:** Checked against the build and corrected: segmented tabs (500 15px, selected shadow), dropdown panel (shadow 0 4px 41px, rows 9 × 10px, no check mark), pager (40px buttons, label between), side panel items (46px, weight unchanged when selected), tooltips (1px --gray-150, 12px corners), flag / status chips fully round, check-in amber `#FFF1E0` / `#B4560B`, Trust Rating star glyph. Prototype aligned to the standard: section dividers 2px `#F2F2F2` → 1px `#EDEDED`; Trust Rating and reference modal scrims → `rgba(20,19,19,.4)`. DS override table added (brief PL-FE-07).
- **2026-12-15:** Toasts sit under the top bar at ≤1024px and are full width and smaller at the top on mobile.
- **2026-12-12:** Toast and vetted badge recorded as they are in the build (SuccessToast; `vetted.svg`); the reference page corrected to match.
- **2026-12-12:** Rewritten as one current standard: values consolidated by component (old per-item sections and loose notes merged; superseded values removed — 4px corners, 2px strokes, single 40px button size, 18 → 9px mobile gutters). Component reference page added (`UI Component Reference.dc.html`). Bench rating on cards recorded as figure only (4 Dec decision).
- **2026-12-11:** Agreed to publish a component reference page with the UI enhancements spec.
- **2026-12-11:** Virtual Bench engineer-card actions (View Profile, Request to Activate, Remove): 45px / 4px → 40px / 12px corners, Bricolage 600 15px, 1px inset stroke — same as Engineer Finder card buttons. View Profile stays white with ink outline.
- **2026-12-11:** Engineer cards (Manager dashboard: Engineer Finder and Virtual Bench pages): "Top interpersonal skills" removed; "Top technical skills" shows the 6 highest-rated technical skills (star + average, highest first) in one wrapping row, then "+n more".
- **2026-12-11:** Engineer side panel order: Work Log, Invoices, Performance, Specialist Work, Work Tracker; user row opens the existing My Profile page.
- **2026-12-11:** Engineer dashboard gets the side panel (same component, collapse, mobile drawer and Log out as Internal / Manager).
- **2026-12-11:** Finance reports (SD-3670): calendar-month billing with pro-rated start month; Client Billing "Capacity Hours Worked" → "Normal Hours"; Payroll Checklist gains Subscribed Hours + On Call / Emergency Hours Worked.
- **2026-12-11:** Manager dashboard mobile sweep (390px): no horizontal overflow; tooltips pin to 16px side margins; "Requested …" chip 10px → 12px; Clients list avatar spans name + meta rows.
- **2026-12-11:** All UI enhancements to existing Engine pages consolidated into one work item: `ENGINE-UI-WORK-ITEM.md` (raised as SD-3719).
- **2026-12-11:** Internal → Engagements: "Download Engineer Invoicing" moves to the tab row, right-aligned; Channel & Billing: "Download a Report" moves onto the search row. Each wraps onto its own line on mobile.
- **2026-12-11:** Mobile page frame (Manager + Engineer, ≤720px): 24px top, 18px sides, 64px bottom; top bar sides 18px; header cards 20px padding, card titles 30px. Invoices card mobile layout.
- **2026-12-11:** Stroke sweep: Manager Performance header + engineer list card to 1px; Manager Virtual Benches mobile: client filter full width, bench cards fit the screen.
- **2026-12-11:** Engine V2/V3 Platform Pages brought up to date with Platform Engine (V1) work-log and finance changes (Hours type, tooltips, overage 1.25×, calendar-month billing, report columns) plus mobile fixes.
- **2026-12-07:** Engineer Work Log → Overview: info tooltip on HOURLY RATE (SD-3666).
- **2026-12-07:** Hours type raised in Jira: epic SD-3665 (SD-3666 field, SD-3667 labels, SD-3668 report columns). Labels "On Call" / "Emergency".
- **2026-12-07:** Hours type reporting: separate On call & Emergency report removed; Client Billing gains On Call + Emergency Hours; Engineer Invoicing splits Normal / On Call / Emergency.
- **2026-12-07:** Overage hours always bill at 1.25× the blended rate.
- **2026-12-07:** Work log entries: Hours type dropdown (Normal default, On call, Emergency); red StatusBadge for On call / Emergency on every entry list.
- **2026-12-07:** Design-system dropdown: triggers 40px, 1px / 12px (open: 1px ink); panel 12px, 1px; rows 8px. Admin modal fields 40px, buttons 35px, close 35px.
- **2026-12-07:** Internal → Admin table: Edit / Remove always visible; stacks into cards at ≤1100px content width; ≤560px one column.
- **2026-12-04:** Engineer dashboard profile tabs scroll horizontally on mobile (same strip as other dashboards).
- **2026-12-04:** Bench rating on cards (Manager Performance pending + bench cards, Internal Inbox, review headers, alerts, Find a review): figure only — "Bench rating 4.2". Review scores keep pills; pickers keep pills.
- **2026-12-04:** Lists under trend graphs, mobile: two-row layout (avatar + name, then pills, score, change).
- **2026-12-04:** Manager Performance engineer cards, mobile: client row, bench name on its own line (Bricolage 600 15px), bench rating beneath.
- **2026-12-03:** Platform-wide stroke and radius standard: 1px `#E5E5E5`, 12px corners on every outlined component; hover / focus states added (§1.3).
- **2026-12-03:** Icon standard: outline info and padlock are the only tooltip / lock icons platform-wide.
- **2026-12-03:** Rating display rule: overall / aggregate ratings use star + score; pills only for bench and individual review ratings. Clients tab and Manager Analytics use pills; engineer-level analytics use stars.
- **2026-12-03:** Modal close (×): 35px square, `#F8F8F8`, 1px, 12px corners, hover `#F2F2F2`.
- **2026-12-03:** Engineer profile (Manager dashboard + public vetted profile) aligned to the Performance Log 2.0 profile; no Skills tab.
- **2026-12-03:** Mobile: compact charts; pending-review card stacks, full-width View & Approve; pagers centred; tooltips toggle on tap; reference review modal full-screen; inbox / alert actions stack full width.
- **2026-12-03:** Internal → Clients view tabs become a full-width dropdown at ≤760px.
- **2026-12-03:** Side panel: Log out added; ≤1024px becomes a 60px top bar + overlay drawer.
- **2026-12-02:** Review cards: "Client • Bench" with bench rating beneath; review rating as pills + figure.
- **2026-12-02:** Alerts rows: expanded detail on its own full-width line; Trust Rating beside the engineer name.
- **2026-12-02:** Trust Rating star implemented on Inbox rows, Performance cards, Engineer Finder cards and profile / review headers; profile header uses the engineer-card chip row.
- **2026-12-01:** Profile header chip row; "Based in &lt;country&gt; · UTC ±n" combined.
- **2026-11-30:** Engineer cards, Manager Performance card, Inbox card and profile header move to the Trust Rating star; skills to star + average.
- **2026-11-25:** All native selects replaced by the design-system dropdown.
- **2026-11-25:** Sector / vertical are subtitles, not tags.
- **2026-11-25:** Virtual Bench card actions: View Profile ink outline, Request to Activate primary (was red). Existing-product change shipped with this release.
- **2026-11-25:** Rating colours: 1 `#C9301F`, 2 `#E0662E`, 3 `#EDAF05`, 4 `#6ACC5A`, 5 `#0BC498`; platform-wide incl. review forms; instant hover on review-page pills.
- **2026-11-25:** Flag chip colours follow the rating: 1–2 red, 3 amber, 4–5 green; lime for "not getting better but still 4–5".
- **2026-11-18:** "Latest review" chips blue; paging keeps the pager in place.
- **2026-11-17:** Side panel pinned; card corners 12px; hover cards standardised; client tiles before "Client • Bench".
- **2026-11-16:** Internal content widens to 1520px when the side panel is collapsed; placeholders unified.
- **2026-11-13:** Upload your own invoice: one upload per bench (SD-3657).
- **2026-11-12:** Manager dashboard scoped to the manager's client; tab cards 16px rhythm; tertiary row actions 35px, header / filter actions 40px.
- **2026-11-11:** File created.
- **2026-12-01:** Legal pages added and revised (epic SD-3659: SD-3660, SD-3661).
