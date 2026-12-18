# Engine V2: Performance Log 2.0 — specs

Release **Engine V2: Performance Log 2.0** (Jira version 10436). One folder per Jira key, each with `FE.md` and `BE.md`.
Epics (all new, this release only): SD-3674 Performance Log 2.0 — Core Logic · SD-3721 — Internal Dashboard · SD-3722 — Manager Dashboard · SD-3723 — Engineer Dashboard · SD-3724 — Email Notifications · SD-3675 — Engine Enhancements (UI enhancements: SD-3719, SD-3720, SD-3737, SD-3740, SD-3744) · SD-3741 — Existing page redesigns, UI only (SD-3738, SD-3739, SD-3742, SD-3743). All items: priority Highest, label P1 (except SD-3740 and SD-3744: Medium, Pick-Up).
> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

Prototype bundles (self-contained, open in a browser), next to the specs: `prototype/engine-v2-performance-log-2.0/index.html` (all dashboards) · `prototype/engine-v2-performance-log-2.0/emails.html` (Performance Log 2.0 emails).

In this folder:
- `ENGINEERING-BRIEF.md` — release rules (`PL-BE-nn`, `PL-FE-nn`, `PL-S*`). Read §S first.
- `HANDOFF-LOG.md` — living record of every design and logic decision (current state + dated change log).
- `SD-xxxx/` — one folder per story, `FE.md` + `BE.md`.
- `_admin/` — Jira keys, planning notes and audits. Not needed to build.

Shared docs: `../PLATFORM-BRIEF.md` (platform-wide rules, §G interaction patterns) · `../ui-standard/UI-STANDARD.md` (UI standard) · `../ui-standard/ENGINE-UI-WORK-ITEM.md` (SD-3719).

All paths in Jira and the specs are relative to the repository root.

- SD-3676 → `specs/engine-v2-performance-log-2.0/SD-3676/`
- SD-3677 → `specs/engine-v2-performance-log-2.0/SD-3677/`
- SD-3678 → `specs/engine-v2-performance-log-2.0/SD-3678/`
- SD-3679 → `specs/engine-v2-performance-log-2.0/SD-3679/`
- SD-3680 → `specs/engine-v2-performance-log-2.0/SD-3680/`
- SD-3681 → `specs/engine-v2-performance-log-2.0/SD-3681/`
- SD-3682 → `specs/engine-v2-performance-log-2.0/SD-3682/`
- SD-3683 → `specs/engine-v2-performance-log-2.0/SD-3683/`
- SD-3684 → `specs/engine-v2-performance-log-2.0/SD-3684/`
- SD-3685 → `specs/engine-v2-performance-log-2.0/SD-3685/`
- SD-3686 → `specs/engine-v2-performance-log-2.0/SD-3686/`
- SD-3687 → `specs/engine-v2-performance-log-2.0/SD-3687/`
- SD-3688 → `specs/engine-v2-performance-log-2.0/SD-3688/`
- SD-3689 → `specs/engine-v2-performance-log-2.0/SD-3689/`
- SD-3690 → `specs/engine-v2-performance-log-2.0/SD-3690/`
- SD-3691 → `specs/engine-v2-performance-log-2.0/SD-3691/`
- SD-3692 → `specs/engine-v2-performance-log-2.0/SD-3692/`
- SD-3693 → `specs/engine-v2-performance-log-2.0/SD-3693/`
- SD-3694 → `specs/engine-v2-performance-log-2.0/SD-3694/`
- SD-3695 → `specs/engine-v2-performance-log-2.0/SD-3695/`
- SD-3696 → `specs/engine-v2-performance-log-2.0/SD-3696/`
- SD-3697 → `specs/engine-v2-performance-log-2.0/SD-3697/`
- SD-3698 → `specs/engine-v2-performance-log-2.0/SD-3698/`
- SD-3699 → `specs/engine-v2-performance-log-2.0/SD-3699/`
- SD-3700 → `specs/engine-v2-performance-log-2.0/SD-3700/`
- SD-3701 → `specs/engine-v2-performance-log-2.0/SD-3701/`
- SD-3702 → `specs/engine-v2-performance-log-2.0/SD-3702/`
- SD-3703 → `specs/engine-v2-performance-log-2.0/SD-3703/`
- SD-3704 → `specs/engine-v2-performance-log-2.0/SD-3704/`
- SD-3705 → `specs/engine-v2-performance-log-2.0/SD-3705/`
- SD-3706 → `specs/engine-v2-performance-log-2.0/SD-3706/`
- SD-3707 → `specs/engine-v2-performance-log-2.0/SD-3707/`
- SD-3708 → `specs/engine-v2-performance-log-2.0/SD-3708/`
- SD-3709 → `specs/engine-v2-performance-log-2.0/SD-3709/`
- SD-3710 → `specs/engine-v2-performance-log-2.0/SD-3710/`
- SD-3711 → `specs/engine-v2-performance-log-2.0/SD-3711/`
- SD-3712 → `specs/engine-v2-performance-log-2.0/SD-3712/`
- SD-3713 → `specs/engine-v2-performance-log-2.0/SD-3713/`
- SD-3714 → `specs/engine-v2-performance-log-2.0/SD-3714/`
- SD-3715 → `specs/engine-v2-performance-log-2.0/SD-3715/`
- SD-3716 → `specs/engine-v2-performance-log-2.0/SD-3716/`
- SD-3717 → `specs/engine-v2-performance-log-2.0/SD-3717/`
- SD-3718 → `specs/engine-v2-performance-log-2.0/SD-3718/`
- SD-3719 → `specs/engine-v2-performance-log-2.0/SD-3719/`
- SD-3720 → `specs/engine-v2-performance-log-2.0/SD-3720/`
- SD-3732 → `specs/engine-v2-performance-log-2.0/SD-3732/`
- SD-3733 → `specs/engine-v2-performance-log-2.0/SD-3733/`
- SD-3734 → `specs/engine-v2-performance-log-2.0/SD-3734/`
- SD-3735 → `specs/engine-v2-performance-log-2.0/SD-3735/`
- SD-3736 → `specs/engine-v2-performance-log-2.0/SD-3736/`
- SD-3737 → `specs/engine-v2-performance-log-2.0/SD-3737/`
- SD-3738 → `specs/engine-v2-performance-log-2.0/SD-3738/`
- SD-3739 → `specs/engine-v2-performance-log-2.0/SD-3739/`
- SD-3742 → `specs/engine-v2-performance-log-2.0/SD-3742/`
- SD-3743 → `specs/engine-v2-performance-log-2.0/SD-3743/`
- SD-3740 → `specs/ui-enhancements/SD-3740/` (UI enhancement, FE only)
- SD-3744 → `specs/ui-enhancements/SD-3744/` (UI enhancement)

## Change log
- **2026-12-18:** Epic line now lists every epic in scope, incl. SD-3741 and the UI enhancement stories under SD-3675; SD-3740 and SD-3744 added to the story list (their specs live in `specs/ui-enhancements/`).
- **2026-12-16:** Epic SD-3741 "Existing page redesigns (UI only)" holds SD-3738, SD-3739, SD-3742 (Specialist Work + work description) and SD-3743 (Work Tracker).
- **2026-12-12:** Repo tidied: handoff log moved into this folder, Jira / planning notes into `_admin/`, platform brief renamed `PLATFORM-BRIEF.md`, UI standard moved to `../ui-standard/UI-STANDARD.md`; every path in Jira and the specs updated and the `repo/` prefix dropped.
- **2026-12-12:** Jira ↔ spec alignment pass: SD-3681 (band colours), SD-3690 (Recurring low tooltip), SD-3692 (Submit Review) fixed in Jira; SD-3692, SD-3695, SD-3696, SD-3678, SD-3679, SD-3711 FE wording fixed.
- **2026-12-11:** All 45 story folders consolidated here (were split across dashboard folders).
