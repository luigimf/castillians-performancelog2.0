# BE — Engineer: existing pages open inside the new shell

Backend handoff for **SD-3732**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## Notes
- No new data or endpoints. Specialist Work, work description pages, Work Tracker and My Profile keep their existing APIs and permissions.
- Routing: these routes must render within the Engineer dashboard layout for a signed-in engineer (not the public site layout / old engineer layout). If any are served by a different app (e.g. the public site at `castillians.com/specialist-work`), expose them so the dashboard can render them in its shell, keeping the same URLs or redirecting old URLs to the shell route.
- Session: a signed-in engineer opening these URLs directly gets the shell; signed-out access keeps today's behaviour.
---

## Reference
- Jira: SD-3732 · Related: SD-3707

## Change log
- **2026-12-14:** Created.
