# BE — Internal: Vetting (redesign)

Backend handoff for **SD-3738**.

---

- **No change to data handling.** Same endpoints and platform DB tables as today: pending skills (status New / Previously ignored), platform skill library, add (with optional reworded name) and ignore.
- Submit sends all decisions in one request; duplicate names are rejected server-side too (case-insensitive), as today.
- Reviews tab: nothing yet (coming soon card, no data).

## Change log
- **2026-12-15:** Created.
