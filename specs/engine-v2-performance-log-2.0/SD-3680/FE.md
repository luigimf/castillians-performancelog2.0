# FE — Separate reference ratings from Performance Log ratings

**SD-3680** is backend only. No UI is built in this story.

What the UI must **not** do as a result:
- Never combine reference and client-review figures client-side. Each surface reads the collection it is given (SD-3682).
- The Vetting References tab list is unchanged.

## Prototype parity

> **Prototype last updated: 17 Dec 2026, 19:45 CET.** Always use the latest `main` (pull before building); a copy from earlier, even an hour ago, may be out of date.
| Open | Compare |
|---|---|
| Any profile → References tab → bottom | "skills, rated by references" — values come from references only |
| Any profile → Reviews tab → bottom | "skills, rated by clients" — values come from client reviews only |

## Reference
- Jira: SD-3680 · `../SD-3682/FE.md`

## Change log
- **2026-12-11:** Rewritten.
