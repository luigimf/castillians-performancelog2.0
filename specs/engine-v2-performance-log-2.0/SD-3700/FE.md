# FE — Manager: approve or create a review, Publish Review

Angular handoff for **SD-3700**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Titles and buttons
| Mode | Title | Footer |
|---|---|---|
| Approve | `Approve a performance review` | `Publish review` |
| Create | `Create a performance review` | `Publish review` |

No Withdraw anywhere.

## 2. Approve mode
- Yellow banner `Flagged for your attention` (no count) — or `Pending your approval` when the team shared no ratings. Note: "Sent for your approval by the Castillians team on <date>. Our team highlighted these ratings for you to look at closely. You can still edit any rating before you approve." (second sentence only when ratings were shared): each shared rating with its main label and current value, and a **View rating** button that scrolls to the rating (target padded, rounded highlight). Subtitle explains they can still edit before publishing.
- Flagged ratings carry the same label on their row.

## 3. Form
Engineer header: name with the **diagonal-arrow** link opening the engineer profile in a new tab; ★. Bench dropdown (create mode) with disabled pending benches. Category cards with 1–5 buttons (band colours, instant hover), trend flags. Written review textarea.

## 4. Consent — exact copy
"I agree this rating is my honest and objective opinion of the engineer's performance, and that this review will be published and accessible to the Castillians team and members of my organisation. Once the engineer is no longer on this Virtual Bench, the review will be published to their profile and accessible across the Castillians network."
Required before Publish.

## 5. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager → Performance → View & Approve Review | banner, View rating scroll + highlight, title |
| Create Review | title, disabled pending bench |
| ≤640 | buttons full width |
---

## Reference
- Jira: SD-3700 · Brief: PL-FE-01, PL-FE-03
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html`

## Change log
- **2026-12-12:** Banner fallback and note copy from the prototype.
- **2026-12-11:** Rewritten to full depth.
