# Castillians — Engine V2: Performance Log 2.0

> ## Prototype last updated: 17 Dec 2026, 19:40 CET
> Updated every time the prototype changes. Specs and Jira tickets point here. If your copy of `prototype/` is older than this, pull the latest `main` before building.

Development handoff for the **Engine V2: Performance Log 2.0** release (Jira project SD, version 10436).

## Start here

1. `specs/engine-v2-performance-log-2.0/ENGINEERING-BRIEF.md`: the release rules. Read §S first.
2. `prototype/engine-v2-performance-log-2.0/index.html`: the prototype for all three dashboards (Internal, Manager, Engineer). `emails.html` next to it shows the email notifications.
   - The existing platform pages (Organisation, Work Log, Invoices, Channel & Billing and the rest) are embedded from `Engine V2 - Platform Pages.dc.html` in the same folder, with `support.js`, `_ds/`, `assets/` and `perflog/`. Keep the folder together.
   - **Open it through a local web server**, not by double-clicking: browsers block embedded pages opened straight from disk, so those pages show blank or unstyled. From the folder run `python3 -m http.server 8000` (or `npx serve`), then open http://localhost:8000/index.html.
3. `specs/engine-v2-performance-log-2.0/SD-xxxx/`: the FE and BE spec for each Jira story.

## What's where

```
prototype/engine-v2-performance-log-2.0/   prototype (index.html, emails.html) + embedded platform pages and their files
specs/
  PLATFORM-BRIEF.md                        platform-wide rules (BE-nn, §G interaction patterns)
  ui-standard/                             UI standard + visual component reference
  engine-v2-performance-log-2.0/           this release
    ENGINEERING-BRIEF.md                   release rules (PL-…)
    HANDOFF-LOG.md                         every design and logic decision, dated
    SD-3676/ … SD-3720/                    one folder per story: FE.md + BE.md
    _admin/                                Jira keys, planning notes, audits (not needed to build)
```

## Rules of the road

- Jira decides **what** is built. The prototype decides **how it looks and behaves**. The specs add the detail. If two of them disagree, raise it on the story. Don't pick one.
- Nothing is built unless it's in the prototype or a spec.
- All paths in Jira and the specs are relative to this repository's root.
