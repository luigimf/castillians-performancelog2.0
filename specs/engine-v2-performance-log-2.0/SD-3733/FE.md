# FE — Manager: cobranded accounts in the side panel

Angular handoff for **SD-3733**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Why
Cobranded clients (client record **Cobranded platform = Yes**) have their own URL and, today, their own top menubar (client logo left, "Powered by Castillians" right). The new dashboards have no top menubar when signed in, so the branding moves into the side panel. The cobranded URL is unchanged.

## 2. Side panel (cobranded account)
| Area | Not cobranded (today's new UI) | Cobranded |
|---|---|---|
| Top of panel (expanded) | Castillians logo | **Client logo**, the uploaded SVG at **157 × 56px** (`object-fit: contain`, left aligned), in place of the Castillians logo. Collapse button stays to its right. |
| Foot of panel | profile row · Log out | profile row · **Powered by [Castillians logo]** · Log out |
| Collapsed rail (76px) | toggle only | toggle only (client logo and Powered by hidden, as the Castillians logo is today) |
| ≤1024px top bar | Castillians logo | client logo, 44px tall, width auto |
| ≤1024px drawer | as expanded | as expanded (client logo top, Powered by above Log out) |

- **Powered by:** label `POWERED BY` (Bricolage 600, 10px, 0.08em tracking, uppercase, `#787878`) + Castillians logo 15px tall, 8px gap, padding `10px 14px 4px`.
- Logo alt text = client name. No link on the logo.
- Applies to every page in the Manager dashboard shell (Performance, Virtual Benches, Engineer Finder, Organisation, Subscriptions, My profile, review pages).
- The old cobranded top menubar never shows when signed in.

## 3. Prototype parity
| Open | Compare |
|---|---|
| Manager Dashboard → Signed in as **Elena Kovač · Cobranded** (TD SYNNEX, first in the list) | client logo top of panel, Powered by above Log out (Exertis logo = placeholder upload) |
| Same, collapse the panel | rail shows toggle only |
| Same, 390px → menu | top bar shows client logo; drawer as expanded |
| Any other manager | unchanged (Castillians logo, no Powered by) |
---

## Reference
- Jira: SD-3733 · Related: SD-3699, SD-3719 · Brief: PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Manager Dashboard

## Change log
- **2026-12-14:** Created.
