# FE — Manager: cobranded accounts in the side panel

Angular handoff for **SD-3733**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. Why
Cobranded clients (client record **Cobranded platform = Yes**) have their own URL and, today, their own top menubar (client logo left, "Powered by Castillians" right). The new dashboards have no top menubar when signed in, so the branding moves into the side panel. The cobranded URL is unchanged.

## 2. Side panel (cobranded account)
**Every manager associated with a cobranded client** sees the cobranded side panel and short footer; it is a client setting, not a per-manager one.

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

## 2a. Footer (cobranded only)
Cobranded manager accounts get the Castillians **short footer** at the end of every page in the Manager dashboard shell (including the embedded Virtual Benches, Organisation and Subscriptions pages). Non-cobranded accounts: unchanged.
- Figma (castillians.com file): desktop `9678:5965` · tablet `9678:6081` · mobile `9678:6216`.
- 25px red bar (`#D01329`) · black background · slogan "The world's trusted engineering network." (Bricolage 700) · 1px rule · LinkedIn / Facebook / Instagram icons (40px white circles) · Terms & Conditions · Privacy & Cookie Policy (13px, grey) · "Castille Technologies (IE)" + Irish flag + Cork address.
- Breakpoints follow the **content width** (so they respond to the side panel open / closed): desktop = one row down to 1188px content width; below that = icons + links on one row, address below; ≤560px = stacked, address on two lines. Slogan 48 / 52 / 46px, Bricolage 600. Mobile legal links: Accessibility · Cookie Policy · Privacy Policy (as the Figma mobile frame). Non-cobranded accounts get the full footer (SD-3719).
- **DEV:** keep the same links as the current site footer, synced with the Sanity published pages (the prototype uses `#` placeholders).

## 3. Prototype parity

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.
| Open | Compare |
|---|---|
| Manager Dashboard → Signed in as **Elena Kovač · Cobranded** or **James Whitmore** (both TD SYNNEX, a cobranded client) | client logo top of panel, Powered by above Log out (Exertis logo = placeholder upload) |
| Same, collapse the panel | rail shows toggle only |
| Same, 390px → menu | top bar shows client logo; drawer as expanded |
| Same, scroll to the end of any page | short footer; resize / toggle the panel to see the tablet and mobile layouts |
| Any other manager | unchanged (Castillians logo, no Powered by, no footer) |
---

## Reference
- Jira: SD-3733 · Related: SD-3699, SD-3719 · Brief: PL-FE-02
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Manager Dashboard

## Change log
- **2026-12-15:** Cobranding applies to every manager of a cobranded client (prototype: all TD SYNNEX managers). Turning it off in Managers & Clients (SD-3739) removes it for them.
- **2026-12-14:** §2a short footer for cobranded accounts (Figma desktop / tablet / mobile).
- **2026-12-14:** Created.
