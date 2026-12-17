# FE — Alert rules (chip copy and colour)

**SD-3683** is the rules engine; the Alerts tab is **SD-3694**. This file fixes chip labels and colours so every surface agrees.

| `kind` | Kind chip label | Tone |
|---|---|---|
| `review` | `Review flagged` | red |
| `recurring` | `Recurring low rating` | orange |
| `slide` | `Declining trend` | orange |
| `missing` | `Review pending approval` | amber |
| `reminder` | `Reminder sent` | grey |
| `checkin` | the rating: `Immediate Attention` / `Attention Required` / `On Track` | red / amber / green (check-in palette, BE §1) |

Criterion flags inside an alert (and on review flags elsewhere) follow the **rating** colour (UI-STANDARD §3): 1–2 red, 3 amber, 4–5 green; "not getting better but still 4–5" lime. Recurring labels: `Rated 1 for n months running` / `Rated 1–2 for n months running`.

Each kind has its own 16px line icon in a tinted tile (prototype `alertIcon()`: low, repeat, trend, calendar, mail, pulse).

## Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Internal → Alerts, each tab | kind chip text, tone, icon |
| Internal → Clients → expand → flagged rows | criterion flag colours |

## Change log
- **2026-12-12:** Labels corrected to the prototype (`ALERT_KINDS`).
- **2026-12-11:** Rewritten.
