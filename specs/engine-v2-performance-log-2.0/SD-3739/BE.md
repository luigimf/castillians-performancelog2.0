# BE — Internal: Managers & Clients (redesign)

Backend handoff for **SD-3739**.

---

- **No change to data handling.** Same endpoints, platform DB fields and Zoho sync as today for managers (details, currency, invite / access status) and clients (name, type, account admin, cobranded set-up, domains, logo, Technology Capacity Catalogue access with managers and benches).
- Totals: registered managers and clients on Zoho, as today.
- Search: managers by name or email; clients by name.
- A manager's client is assigned on Zoho only (read-only here). Invite: current behaviour, statuses and email templates unchanged.

## Change log
- **2026-12-15:** Created.
