# FE — Internal: Admin page (team members, roles, teams)

Angular handoff for **SD-3698**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Page
Title `Admin` (42px) + subtitle; `Add new` (primary 40px, person-plus icon).

## 2. Table
Full name (avatar; `Invite sent` chip until accepted) · Email (amber `Update email domain` chip + tooltip for legacy domains) · Role chip (neutral grey `#F8F8F8`, 1px `#E5E5E5`) · Team chip (label colours) · Actions `Edit` / `Remove` (35px). Cannot remove yourself (button hidden). Below 1000px column width the table becomes cards.

## 3. Add / Edit modal
First name · Last name · Castillians email = name input joined to a **locked domain picker** (`@castillians.com` default · `@castilleresources.com`) with padlock + note `Only Castillians domains can be invited` · Role (`Member` default · `Admin`; hint under the field explains access) · Team (`HC Team` default · CX Team · Product Team · Dev Team · SS Team · Other). Role and Team are design-system dropdowns. Edit shows `Added on <date>` under the subtitle.
- Legacy user: amber notice `Move to a Castillians domain`; picker lists the two allowed domains plus `@<domain> (current)`; choosing an allowed one shows the migration line from the prototype.
- Toasts: `Invite sent to …` / `Email updated to …`. Remove asks to confirm.

## 4. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → Admin | chips, legacy users (Gilbert Galea, Atikha Mall, Rebecca Zammit, Samuel Test, Kurt Borg) |
| Add new | locked domain picker, validation messages |
| Edit a legacy user | notice, current-domain option |
| < 1000px | cards |
---

## Reference
- Jira: SD-3698 · Brief: PL-FE-01, PL-FE-03, PL-FE-05
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Six teams and role hint, matching the prototype.
- **2026-12-11:** Rewritten to full depth.
