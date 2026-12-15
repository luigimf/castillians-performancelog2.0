# FE — Internal: Managers & Clients (redesign)

Angular handoff for **SD-3739**.

> Rules `PL-BE-nn` / `PL-FE-nn` / `PL-S*` → `../ENGINEERING-BRIEF.md`. Read **§S** first. Platform §G → `specs/PLATFORM-BRIEF.md`.

---

## 1. What
The Managers & Clients page (`/admin/managers-clients`) redesigned to the design system, **inside the Internal shell**. **Functions unchanged:** all clients are created on Zoho; search managers to update their details and send the account invite; search clients to update details, choose the account admin, set up the cobranded platform and Technology Capacity Catalogue access. Same data handling (platform DB + Zoho sync).

## 2. Page
- Heading **Managers & Clients** · "All clients are created on Zoho and shown below."
- Two stat tiles: **Total managers** (info: "Total number of registered managers on Zoho.") · **Total clients** (info: "Total number of clients on Zoho.").
- Tabs **Managers** · **Clients**.
- Card: search (clear ×) and table; **Show more (n remaining)**, 10 at a time; table scrolls sideways on narrow screens.
  - **Managers:** Manager (avatar, name) · Client (type chip SI / VAD / Enterprise + name, or —) · Contact (email, phone) · Special client · **View details**.
  - **Clients:** Client (avatar, name, type chip) · Account admin · Cobranded (Yes / No pill) · Catalogue access (Yes / No pill) · **View details**.

## 3. Manage manager (modal)
"Managing <name> at <client> (<type>). All changes are synced with Zoho."
- **Account access:** status pill **Not accessed** (red) · **Invite sent** (amber) · **Active** (green). **Send invite** (becomes **Resend invite** once sent). Help: "Send this for a manager to access their account. Typically used once we've set up their benches and are ready to hand over their account."
- **Manager details:** First name · Last name · Position · Contact number (country code + number) · Email (read-only, lock icon: "This email is linked to the account and can't be changed.") · Currency (EUR / USD / GBP: "The currency this manager sees across the platform.").
- **Save changes** · **Cancel**.

## 4. Manage client (modal)
"Managing <client>. All changes are synced with Zoho."
- **Client details:** Client name · Client type (SI / VAD / Enterprise) · Account admin (managers of this client: "Defaults to the first manager to log in for this account.").
- **Cobranded platform set-up** (SD-3733): Cobranded client Yes / No — applies to **every manager of this client**. When Yes: Vanity URL `<name>.castillians.com` · Publish Yes / No ("No unpublishes the page but keeps the information.") · Logo upload (SVG, 157 × 56px; preview + Delete) · Client domains (`@` list, remove, **+ Add domain**: "Only emails on these domains can sign up on the cobranded platform.").
- **Technology Capacity Catalogue access:** Catalogue access Yes / No. When Yes: **Managers with access** and **Virtual Benches shown** — multi-selects with an **All** option on top ("Managers added later get access while this is on All." / "Benches published later appear automatically while this is on All.").
- **Save changes** · **Cancel**. Toast: "Changes saved and synced with Zoho."

## 5. Prototype parity
| Open | Compare |
|---|---|
| Internal Dashboard → **Managers & Clients** | stats, tabs, search, tables |
| Managers → View details → Send invite | status pill changes, toast |
| Clients → TD SYNNEX → View details | cobranded set-up, catalogue multi-selects |

---

## Reference
- Jira: SD-3739 · Related: SD-3688, SD-3733, SD-3736, SD-3737
- Prototype: `prototype/engine-v2-performance-log-2.0/index.html` → Internal Dashboard → Managers & Clients

## Change log
- **2026-12-15:** Created.
