# FE — Engineer: Specialist Work + work description redesign (UI only)

Angular handoff for **SD-3742** · Epic SD-3741 (existing page redesigns, UI only).

> **UI treatment only.** Every function stays as today: search + skill suggestions, filters, Open Work, pagination size, save, apply (message), forward by email, copy link, keyboard ← / →, Relevant Opportunities, toasts and URLs. Rules → `../ENGINEERING-BRIEF.md` §S.

## 0. Scope: logged in and logged out
The redesign applies to **both**:
- **Logged in** — inside the dashboard shell (side panel / top bar + drawer), as in the prototype.
- **Logged out** — the public page uses the **same redesigned content**, wrapped in the **logged-out website menubar and footer** (no dashboard side panel). Behaviour as today for logged-out users.

## 1. Shell
Renders inside the Engineer shell (SD-3732): side panel beside it, **Specialist Work** active on the list and on every work description. Page max width 1184px, padding 40/32/80.

## 2. List page
| Block | Spec |
|---|---|
| Header card | white, 12px corners, 1px `#E5E5E5` inset. Title "Specialist Work" Bricolage 700 42px; line "Explore open work opportunities with our leading partner brands." Montserrat 16px `gray-700`; 1px `#EDEDED` divider |
| Search row | 40px field (search icon, "Search skills…" placeholder grey `#787878`, suggestions popover 12px corners, 14px rows); **Search** primary 40px; **Clear all** outline (1px ink) 40px |
| Filter row | 40px field-style triggers (`padding 0 14px`, Bricolage 500 15px, 12px corners, 1px `#E5E5E5` inset): icon + label + `(n)` + chevron. Open or with selections: white with a 1px ink outline (no tint). Count `(n)` always ink `#141313`, 600; while a popover is open it counts the options ticked so far (updates live), and falls back to the applied count if closed without Apply. **Positions** (search + checkboxes) · **Seniority** (label + years) · **Time Zone Group** (Work from anywhere + UTC groups) → popover with **Apply** / **Clear** (35px). **Open Work** single-select: All Work · Open Work · Ongoing Work, each with its current description, tick on the selected row. **Reset** ghost button right. Popovers close on outside click |
| Count + view | "Opportunities (n)" Bricolage 700 20px; on the right a **Grid / Rows** toggle (two 36px icon segments on the grey `#F4F4F2` track, as the segmented control). **New function, approved by Luigi 16 Dec.** Choice remembered for the session; hidden ≤900px (cards only) |
| Grid | 3 columns, 16px gap; 2 at ≤1100px; 1 at ≤640px |
| Rows view (>900px) | one work per row, 10px gap: chips + title (Bricolage 700 20px) · position + seniority · skill tags · Save + View work, columns 1.8fr / 1fr / 1.1fr / auto, padding 18px 22px |
| Card | white, 12px, 1px `#E5E5E5`; hover 1px `#BDBDBD` + soft shadow; padding 22. Chips: **Work from anywhere** (green `#EAF8F1` / border `#BFE8D4` / text `#0B6B4B`, globe icon) and status (`gray-50` chip; dot `#10b77f` Open, yellow `#F6BD2A` Ongoing). Title Bricolage 700 22px. Position (grid icon) and seniority (bars icon) Montserrat 500 13px `#4D4D4D`; both icons dark grey `#787878` (inactive seniority bars `#E0E0E0`), never black. Skill tags = design-system **SkillTag** (default): `gray-50` fill, 1px `gray-150` border, `radius-sm`, padding 10px, Montserrat 500 11px, ink. Footer (1px `#F0F0F0` top): **Save** 35px icon button (bookmark outline / filled ink when saved; tooltip Save / Saved) · "View work →" Bricolage 600 14px. Whole card is a link (focus ring 2px ink; Enter opens) |
| Pagination | prev 40px · Dropdown field "Page n of N" 150px · next 40px; disabled ends at 45% opacity |
| Empty | card "No opportunities match these filters. Try fewer filters or Reset." |

## 3. Work description page
| Block | Spec |
|---|---|
| Back | "← Back to Search" ghost 35px, returns to the list with filters kept |
| Layout | grid `minmax(0,1fr) 340px`, 24px gap; one column ≤1024px |
| Main card | padding 32. Chips as the card. Title Bricolage 700 34px. Meta row (14px `#4D4D4D`, icons `#787878`): position · location · seniority "Senior (6 - 9 years)" · time zone group. Skill tags = design-system SkillTag (as the cards). Divider. **Work Description** Bricolage 700 22px. Facts panel 2×2 (1 column ≤640px): Location · Engagement type · Duration · Timezone — label Bricolage 700 11px uppercase `#787878`, value Montserrat 600 14px. Body Montserrat 500 15px / 1.65 `#333`: paragraphs, h3 Bricolage 700 17px, bullet lists (nested circle), numbered lists (bold step + bullet detail) — rendered from the existing rich text |
| Right column | sticky (top = bar + 24px). Card 1: **Apply now** primary 48px · **Save** outline 48px (bookmark; "Saved" when saved). Card 2: "Forward to your email to apply later" Bricolage 700 17px; Email 40px + **Send** outline 40px ("Sending" state); invalid email → red outline + "Enter a valid email address"; privacy line with **One Privacy Policy** link; divider; **Share** + **Copy link** 35px |
| Keyboard hint | centred under the content: "Use your keyboard shortcuts to browse work faster" + `←` Previous · `→` Next (clickable). Arrow keys move to previous / next work (ignored while typing or with the modal open) |
| Relevant Opportunities | Bricolage 700 24px + up to 3 cards (same card) |
| ≤1024px | sticky bottom bar (white, top hairline + shadow): **Apply now** · **Save**; keyboard hint hidden; side cards below the content |

## 4. Apply modal
Design-system modal 560px, 12px corners, padding 32: eyebrow "Work application" (paper-plane icon, 11px uppercase), title "Apply for this opportunity" 24px, helper "Our team will evaluate your fit for the role based on your profile. You can also leave a message for them below, with any questions or preferences you might have.", **Message (optional)** textarea, **Submit request** primary · **Cancel** outline (40px), close button 35px. Submit behaves as today.

## 5. Toasts (copy as today)
"Job has been shared to <email>" · "Link copied to clipboard" · application submitted (current message).

## 6. Loading
SD-3737 skin: header card, search, four filter pills, count, 6 card skeletons.

## 7. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineer → Specialist Work | header card, search, filters + popovers, cards, pagination |
| open a card | layout, facts panel, sticky actions, email error/sending, copy link, ← / → |
| Apply now | modal |
| 1024 / 390px | bottom action bar, wrapped filters |

## Change log
- **2026-12-16:** Filter chevrons use the standard chevron and rotate up when open.
- **2026-12-16:** Grid / Rows view toggle (approved new function); skill tags use the DS SkillTag; Ongoing dot yellow.
- **2026-12-16:** Work card title 22px (was 20px).
- **2026-12-16:** Seniority bars icon dark grey (#787878) like the position icon.
- **2026-12-16:** Scope: redesign applies logged in (dashboard shell) and logged out (same content inside the logged-out website menubar and footer).
- **2026-12-17:** Filter count updates live as options are ticked; search placeholder grey.
- **2026-12-16:** Active filters: black outline only (no yellow tint); count always black.
- **2026-12-16:** Created (redesign of the existing pages, UI only).
