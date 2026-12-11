# FE — Separate reference ratings from Performance Log ratings

**SD-3680** is backend only. No UI is built in this story.

What the UI must **not** do as a result:
- Never combine reference and client-review figures client-side. Each surface reads the collection it is given (SD-3682).
- The Vetting References tab list is unchanged.

## Prototype parity
| Open | Compare |
|---|---|
| Any profile → References tab → bottom | "skills, rated by references" — values come from references only |
| Any profile → Reviews tab → bottom | "skills, rated by clients" — values come from client reviews only |

## Reference
- Jira: SD-3680 · `../SD-3682/FE.md`

## Change log
- **2026-12-11:** Rewritten.
