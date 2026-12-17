# FE — Trust Rating: engineers with Performance Log history

Angular handoff for **SD-3679**. Display is shared with SD-3678 (`../SD-3678/FE.md`) — this file covers only what differs for engineers with historic 1.0 data.

> Read **§S** of `../ENGINEERING-BRIEF.md` first.

---

## 1. What differs

| Surface | Engineer with history | Engineer without |
|---|---|---|
| How it's calculated → % chips | always `80%` / `20%` | ramp value |
| Client reviews card lists | Criteria 2.0 (if any 2.0) **and** Criteria 1.0 · historic | Criteria 2.0 only |
| Client reviews (i) | explains each review is scored on its own criteria, then all reviews are averaged | explains the ramp |
| Analytics (Engineer dashboard) | 2.0 categories row, then **"Client reviews · Performance Log 1.0 (historic)"** row | 2.0 row only |
| Skills, rated by clients (Reviews tab) | 2.0 categories, then 1.0 groups | 2.0 only |

- 1.0 groups: `Technical Skills` · `Job-Specific Skills` (one per vertical, secondary text `Job-specific skills: <Vertical>`) · `Interpersonal Skills`.
- The 1.0 heading carries the info tooltip (SD-3676 FE §3). No "1.0" chip, no switcher.
- Weight chips on 1.0 containers read `⅓ of 1.0 score`.

## 2. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

| Open | State | Compare |
|---|---|---|
| Engineer dashboard → Analytics | **Aham Dean** | 1.0 row present, under 2.0; See more modal tabs cover 2.0 and 1.0 |
| same | **Paolo Torres** | 1.0 row absent |
| How it's calculated | Aham Dean | 80 / 20 weight pills; Criteria 2.0 and 1.0 · historic lists |
| Reviews tab → bottom | Aham Dean | 1.0 groups after 2.0 |

## Reference
- Jira: SD-3679 · Brief: PL-BE-03, PL-FE-03
- `specs/engine-v2-performance-log-2.0/HANDOFF-LOG.md` §5a (B), change log 3 Dec

## Change log
- **2026-12-12:** Parity row: weight lists, not strips.
- **2026-12-11:** Rewritten to full depth.
