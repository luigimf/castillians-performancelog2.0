# FE — Manager-dashboard visibility and permissions

**SD-3685** is enforced server-side. FE rules:

- Render exactly what the API returns. **Never** filter benches, reviews or engineers client-side for permission reasons.
- No UI that hints at hidden data: no "+n more benches", no totals that differ from the visible list.
- Viewer role: hide Create Review, View & Approve Review, Request to Add (not disabled — hidden).
- `404` on a deep link → the standard not-found state, no mention of permissions.

## Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | State | Compare |
|---|---|---|
| Manager → Performance | Rachel Ortiz (Amazon Admin) | engineers from Amazon + TD SYNNEX |
| same | James Whitmore | TD SYNNEX only |
| profile → bench dropdown / Find a review | either | only visible benches, no counts of others |

## Reference
- Jira: SD-3685 · `BE.md`

## Change log
- **2026-12-11:** Rewritten.
