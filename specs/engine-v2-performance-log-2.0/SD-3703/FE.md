# FE — Manager: Virtual Bench page — engineer cards

Angular handoff for **SD-3703**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `repo/specs/ENGINEERING-BRIEF.md`.

---

## 1. Card (desktop)
- Avatar 56px + vetted badge · name + ★ · Castillian badge top right.
- Chip row: `Available` · seniority (icon + tooltip) · `AI Ready` (icon + tooltip) · `Based in <flag> <country> · UTC±n` · `Work from Anywhere` (icon + tooltip).
- **Activated tab only:** divider, then bench rating line — `RatingPills` + score + `<Bench> · Based on n reviews`; hidden when null.
- `Top technical skills`: 6 skills, name + ★ score inline, `+n more` on its own line. No interpersonal skills.
- Actions one size: `View Profile` (white, black outline) · `Request to Activate` (black) · `Remove`.

## 2. Narrow card (container ≤520px)
40px avatar; name 20px; bench rating becomes a chip on its own line under the avatar (compact pills); chips aligned with the avatar; badge 28 × 40; buttons stacked full width.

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
- Prototype: `repo/prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
