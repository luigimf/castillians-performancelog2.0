# BE — Manager: cobranded accounts in the side panel
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.


Backend handoff for **SD-3733**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## Data
Existing client fields, no new ones: **Cobranded platform** (Yes / No), the client's uploaded **logo** (SVG, 157 × 56px) and cobranded URL.

## Endpoint
Add to the signed-in manager's session / shell payload:
```json
"cobrand": { "enabled": true, "clientName": "TD SYNNEX", "logoUrl": "https://…/logo.svg" }
```
- `enabled: false` (or no logo uploaded) → FE shows the standard Castillians panel.
- Resolved from the manager's own client account (the client they belong to), not from the benches in view: **every manager of a cobranded client** gets `enabled: true`.
- Applies on both the cobranded URL and the standard URL once signed in.

## Test cases
1. Cobranded client with logo → `enabled: true`, `logoUrl` set.
2. Cobranded = Yes, no logo uploaded → `enabled: false`.
3. Not cobranded → `enabled: false`.
---

## Reference
- Jira: SD-3733
- Prototype: Manager Dashboard → Elena Kovač · Cobranded or James Whitmore (TD SYNNEX); set in Internal → Managers & Clients (SD-3739)

## Change log
- **2026-12-14:** Created.
