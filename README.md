# Castillians — Engine V2: Performance Log 2.0

Development handoff for the **Engine V2: Performance Log 2.0** release (Jira project SD, version 10436).

## Start here

1. `specs/engine-v2-performance-log-2.0/ENGINEERING-BRIEF.md`: the release rules. Read §S first.
2. `prototype/engine-v2-performance-log-2.0/index.html`: open it in a browser. It's the prototype for all three dashboards (Internal, Manager, Engineer). `emails.html` next to it shows the email notifications.
3. `specs/engine-v2-performance-log-2.0/SD-xxxx/`: the FE and BE spec for each Jira story.

## What's where

```
prototype/engine-v2-performance-log-2.0/   prototype bundles (index.html, emails.html)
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
