# FE — Alert rules

**SD-3683** is the rules engine; the Alerts tab UI is **SD-3694** (`../SD-3694/FE.md`). This file fixes the chip copy and colours the UI must use, so every surface that shows an alert chip agrees.

## Chip copy and colour — exact

| `kind` | Label | Colour |
|---|---|---|
| `low_rating` | value-specific, from API | band (PL-BE-06) |
| `recurring_low` | `Rated 1 for n months running` / `Rated 1–2 for n months running` | red |
| `declining` | `Significant decline` / `Moderate decline` / `Slight decline` | 1–2 red · 3 amber · 4–5 green |
| `needs_improvement` | `Needs improvement (up from n)` | amber |
| `improved` | `Improved` | green |
| `approval_pending` | `Pending approval` | amber |
| `client_checkin` | `Immediate attention` / `Attention required` / `On track` | `#FDE9E9`/`#B42323` · `#FEF6E7`/`#7A5A12` · `#E7F8F1`/`#0B7A55` |
| `reminder_sent` | `Reminder sent` | grey |

One label never appears in two colours. Labels come from the API `chip.label`; the client maps `chip.tone` to colour only.

Chip shape: 22px tall, 11px / 600, 4px radius, 1px border of the tone.

## Prototype parity
| Open | Compare |
|---|---|
| Internal → Alerts, each tab | chip text + colour per kind |
| Internal → Clients → expand → flagged rows | same chips |
| Email #08 | chip colours match |

## Reference
- Jira: SD-3683 · `../SD-3694/FE.md`

## Change log
- **2026-12-11:** Rewritten.
