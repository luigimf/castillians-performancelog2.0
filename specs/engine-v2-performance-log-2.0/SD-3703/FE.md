# FE — Manager: Virtual Bench page — engineer cards

Angular handoff for **SD-3703**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Card (desktop)
- Avatar 56px + vetted badge · name + ★. **No badge in the top-right corner** (the Castillian ribbon is removed).
- Chip row: `Available` · **`Castillian`** chip (gold star-badge icon, background `#FCF5E2`, border `#F1DFA8`; tooltip "This engineer is not only vetted on their skills and experiences, but has passed all KYC checks and preliminary interviews, and is ready-to-engage."; only for Castillian engineers) · seniority (icon + tooltip) · `AI Ready` (icon + tooltip) · `Based in <flag> <country> · UTC±n` · `Work from Anywhere` (icon + tooltip).
- **Activated tab only:** 1px divider, then label "Bench rating" (Montserrat 500 12px `#787878`) + `RatingPills` + figure (Bricolage 700 20px); tooltip "<Bench> · Based on n reviews"; hidden when null.
- `Top technical skills`: 6 skills, name + ★ score inline, `+n more` on its own line. No interpersonal skills.
- Actions one size: `View Profile` (white, black outline) · `Request to Activate` (black) · `Remove`.

## 2. Narrow card (container ≤520px)
40px avatar; name 20px; bench rating moves to its own line under the avatar, styled as a chip, pills scaled to fit; chips aligned with the avatar; buttons stacked full width.

## 3. Mobile
Activated · Available · Recommended tabs → one design-system dropdown.

## 4. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager → Virtual Benches → bench → Engineers | three tabs, bench rating only on Activated |
| narrow card | layout above |
---

## Reference
- Jira: SD-3703 · Brief: PL-FE-01, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Bench rating line confirmed against the prototype: label + pills + figure (not figure only).
- **2026-12-11:** Rewritten to full depth.
# FE — Manager: Virtual Bench page — engineer cards

Angular handoff for **SD-3703**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Card (desktop)
- Avatar 56px + vetted badge · name + ★. **No badge in the top-right corner** (the Castillian ribbon is removed).
- Chip row: `Available` · **`Castillian`** chip (gold star-badge icon, background `#FCF5E2`, border `#F1DFA8`; tooltip "This engineer is not only vetted on their skills and experiences, but has passed all KYC checks and preliminary interviews, and is ready-to-engage."; only for Castillian engineers) · seniority (icon + tooltip) · `AI Ready` (icon + tooltip) · `Based in <flag> <country> · UTC±n` · `Work from Anywhere` (icon + tooltip).
- **Activated tab only:** 1px divider, then label "Bench rating" (Montserrat 500 12px `#787878`) + `RatingPills` + figure (Bricolage 700 20px); tooltip "<Bench> · Based on n reviews"; hidden when null.
- `Top technical skills`: 6 skills, name + ★ score inline, `+n more` on its own line. No interpersonal skills.
- Actions one size: `View Profile` (white, black outline) · `Request to Activate` (black) · `Remove`.

## 2. Narrow card (container ≤520px)
40px avatar; name 20px; bench rating moves to its own line under the avatar, styled as a chip, pills scaled to fit; chips aligned with the avatar; buttons stacked full width.

## 3. Mobile
Activated · Available · Recommended tabs → one design-system dropdown.

## 4. Prototype parity
| Open | Compare |
|---|---|
| Manager → Virtual Benches → bench → Engineers | three tabs, bench rating only on Activated |
| narrow card | layout above |
---

## Reference
- Jira: SD-3703 · Brief: PL-FE-01, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-16:** Castillian ribbon (top right) replaced by a `Castillian` chip after `Available`; applies wherever this card is used (bench page, Engineer Finder SD-3704).
- **2026-12-12:** Bench rating line confirmed against the prototype: label + pills + figure (not figure only).
- **2026-12-11:** Rewritten to full depth.
