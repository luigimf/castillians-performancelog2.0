# FE — Skill averages by source

Angular handoff for **SD-3682**. The "skills, rated by …" sections at the bottom of the References and Reviews tabs, used on every profile.

> Read **§S** of `../ENGINEERING-BRIEF.md` first.

---

## 1. Components

| Component | Used for | Status |
|---|---|---|
| `StarScore` | every figure in these sections | ⬜ shared (SD-3678) |
| `SkillBlock` | one category / group block | ⬜ new |
| `Modal` | See more | ✅ |

## 2. Section headings — exact copy

| Dashboard | References tab | Reviews tab |
|---|---|---|
| Engineer | `Your skills, rated by your references` | `Your skills, rated by your clients` |
| Internal / Manager / public | `<First name>'s skills, rated by references` | `<First name>'s skills, rated by clients` |

Possessive: `James'` for names ending in s, else `Aham's`.

## 3. `SkillBlock`

- Title (category / group label) + `StarScore` of the block average on the right.
- Secondary text where relevant: `Job-specific skills: <Vertical>`, `Sectorial Performance: <Sector>`. No tags.
- **3 skills** shown, highest first, each label + `StarScore` (star close to the number — 4px gap).
- `See more (n)` where n = remaining count; opens a modal listing all skills in the block.
- Order in **References**: Technical → Job-specific (one per vertical) → Interpersonal.
- Order in **Reviews**: Delivery → Core → Sectorial (one per sector) → then, only if present, Technical → Job-specific → Interpersonal under the 1.0 heading with its info tooltip.

## 4. Layout

| Width | Layout |
|---|---|
| > 1000 | 3 blocks per row, each in a white card (1px `#E5E5E5`, 12px) |
| ≤ 1000 | 2 per row |
| ≤ 640 | 1 per row; **blocks not boxed in cards** — full width with a divider between |

## 5. States

| State | UI |
|---|---|
| `count: 0` (no references / no reviews) | section hidden |
| Loading | 3 skeleton blocks at final size |
| Error | inline retry under the heading (§G2) |

## 6. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

| Open | State | Compare |
|---|---|---|
| Engineer → References → bottom | Aham Dean | heading copy, group order, vertical secondary text |
| Engineer → Reviews → bottom | Aham Dean | 2.0 then 1.0 with tooltip; sector secondary text |
| same | Paolo Torres | no 1.0 blocks |
| Internal / Manager → profile → both tabs | any | heading uses first name possessive |
| any at ≤640 | | unboxed blocks, dividers |

## Reference
- Jira: SD-3682 · Brief: PL-FE-03
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §4a; change log 3 Dec

## Change log
- **2026-12-11:** Rewritten to full depth.
