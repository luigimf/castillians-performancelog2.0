# FE — Loading spinner (platform-wide)

> **Prototype last updated:** see the date at the very top of the repo [README](https://github.com/luigimf/castillians-performancelog2.0#readme). It changes every time the prototype changes. If your copy is older than that date, pull the latest `main` before building.

Jira: **SD-3740** (Enhancement · Medium · Pick-Up) · Prototype: `prototype/loading-spinner/index.html`

## 1. What changes
The current loader — two grey dots pulsing beside a placeholder "0" (e.g. Internal → Subscriptions stat tiles) — is replaced everywhere by one ring spinner. FE only; no data or API change.

## 2. Component
Markup (drop-in, also at the bottom of the prototype page):

```html
<span class="cs-spinner md" role="status" aria-label="Loading active subscriptions">
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle class="cs-track" cx="12" cy="12" r="10"/>
    <circle class="cs-arc"   cx="12" cy="12" r="10"/>
  </svg>
</span>
```

Props (as a component): `size: 'sm' | 'md' | 'lg'` (default `md`) · `tone: 'default' | 'onDark' | 'muted'` (default `default`) · `label: string` (required, used as aria-label).

## 3. Motion
| Part | Value |
|---|---|
| Ring rotation | 360° every 1.4s, linear, infinite |
| Arc | `stroke-dasharray` 1 → 42 (of a 63 circumference) and back, `stroke-dashoffset` 0 → −12 → −62, 1.4s, `cubic-bezier(.45,0,.2,1)`, infinite |
| Line ends | round |
| Enter | fade + scale .85 → 1 over 150ms |
| Replacing content | fades in over 150ms |
| Reduced motion | no dash animation (fixed 22 arc), rotation 2.8s |

Only `transform` and stroke properties animate.

## 4. Sizes
| Size | px | Stroke (viewBox 24) | Use |
|---|---|---|---|
| sm | 16 | 3 | buttons, table cells, dropdown rows, chips, inline text |
| md | 24 | 2.5 | stat tile values, card bodies, modal content, side panel counts |
| lg | 40 | 2 | a whole section or table area; optional caption below (Montserrat 500 13px #6B6B6B, 12px gap), e.g. "Loading clients…" |

## 5. Colours
| Tone | Arc | Track |
|---|---|---|
| default | #141313 | rgba(20,19,19,.08) |
| onDark | #FFFFFF | rgba(255,255,255,.18) |
| muted | #787878 | rgba(20,19,19,.06) |

## 6. Rules
- **Delay:** render only if the wait passes 300ms. Once rendered, keep it at least 400ms.
- **No placeholder values:** never show "0", "—" or a stale value beside the spinner; it takes the value's place.
- **Buttons:** sm spinner before the label (8px gap), label becomes the action in progress ("Saving…", "Sending…"), width locked to the idle width, `disabled` + `aria-busy="true"`. Primary buttons use `onDark`.
- **Skins vs spinner:** loading skins (SD-3737) stay for whole-page loads; the spinner is for anything smaller (a value, button, card, table refresh, modal).
- **Accessibility:** wrapper `role="status"` + `aria-label` naming what is loading; SVG `aria-hidden="true"`.

## 7. Scope
Every place using the two-dot loader on the Internal, Manager and Engineer dashboards and public pages.

## 8. Test cases
1. Response under 300ms → no spinner appears.
2. Response at 350ms → spinner shows and stays to at least 750ms total.
3. Stat tile while loading shows the spinner only (no "0").
4. Save button while saving: same width, disabled, "Saving…", white spinner.
5. OS "reduce motion" on → arc fixed length, slower turn.
6. Screen reader announces the aria-label once.

## Change log
- **2026-12-15:** Created.
