# BE — All dashboards: loading skins

Backend handoff for **SD-3737**.

---

- No new data. Pages load their sections independently (one request per section where practical) so each section's skin can fill in on its own.
- Return an error (not an empty success) when a section fails, so the front end can show the error state and Retry instead of a skin.

## Change log
- **2026-12-15:** Created.
