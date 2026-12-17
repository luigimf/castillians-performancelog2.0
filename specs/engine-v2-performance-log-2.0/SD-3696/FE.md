# FE — Internal: create review, send reminder, withdraw, approve on behalf

Angular handoff for **SD-3696**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Review page
- Title `Submit a performance review`. Engineer header with ★.
- Virtual Bench dropdown: client tile + Client • Bench; pending benches greyed with `Pending approval` chip and the reason, not selectable.
- Manager dropdown (managers on the chosen bench).
- One card per category; each criterion row: label, description, five rating buttons 1–5 (band colours, instant hover), trend flag where `history` has one.
- `Share with manager` tick per rating (Client Awareness); shared ones get a blue `Shared with manager` label.
- **View rating** jump-links scroll to each rating; the target is highlighted with padding and rounded corners.
- Assignment Details, Written Review textareas (field standard).
- Live overall preview with pills.
- Footer: `Submit to manager for approval` (primary). Server errors under fields (§G3).

## 2. Pending row actions (Performance Log card)
| Action | Behaviour |
|---|---|
| `Approve` | confirm modal → toast `Approved on <manager>'s behalf` |
| `Send reminder` | inline message field pre-filled with #03 body, **required**, 500 max + counter; Send disabled while empty; after send shows `Reminder sent <date>`; disabled 24h with tooltip showing when it is available |
| `Withdraw` | inline message field pre-filled with #04 body, required, 500 max; Withdraw disabled while empty; confirm |

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Engineers → Submit Review | bench dropdown with pending bench, trend flags, View rating jump |
| pending row → Send reminder / Withdraw | prefilled copy, counter, disabled states |
| ≤640 | rating buttons wrap per prototype, full-width submit |
---

## Reference
- Jira: SD-3696 · Brief: PL-FE-01, PL-FE-02, PL-FE-04
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Parity row names the Internal button `Submit Review`.
- **2026-12-12:** Footer label corrected to the prototype.
- **2026-12-11:** Rewritten to full depth.
