# FE — Internal: engineer profile (header, tabs, skills)

Angular handoff for **SD-3697**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Header
Avatar (vetted badge) · name + ★ (tooltip with live breakdown, e.g. "bench ratings 3.8 (60%, 2 reviews) + vetting references 4.4 (40%)") · chip row identical to the engineer card: `Available` · seniority (bar icon + tooltip) · `AI Ready` (icon + tooltip) · `Based in <round flag> <country> · UTC±n` · `Work from Anywhere` (icon + tooltip). Flags are perfect circles, 14px.

## 2. Tabs
**Reviews · References · CV Summary · About** — default **Reviews**. No Skills tab; any old Skills deep link opens References. Same header position on every tab.

## 3. Reviews tab
- Performance card: overall rating graph (SD-3686), bench rows with `RatingPills`, rating by criteria (★ for overall values).
- Filter row: Virtual Bench dropdown (`All Virtual Benches`, bench ratings beside each) · Status · Sort by.
- Review cards: client tile 32px + client 17px bold + bench + `Latest` / `Pending` chip (pending yellow) · reviewer avatar 24px + name · date (`18 Sep 2026`, no "Reviewed on") · review pills + score · event chip · chevron.
- **Find a review** expandable card: Client · Virtual Bench · Period · Manager filters, live result count, `Clear filters`, result list (opens review modal).
- Ends with `<First name>'s skills, rated by clients` (SD-3682).

## 4. References tab
Reference cards (role chip `Reference for <role> at <company> • <period>`, Verified / Not verified), `View full reference`; ends with `<First name>'s skills, rated by references`.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → any engineer → profile | header chips, ★ tooltip, tab order + default |
| Reviews → Find a review | filters, count, event chip after bench |
| References | role chip, state chips |
| ≤760 / ≤640 | tabs → dropdown, chips wrap per prototype |
---

## Reference
- Jira: SD-3697 · Brief: PL-FE-01, PL-FE-03, PL-FE-05
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-11:** Rewritten to full depth.
