# MASTER.md — Zenith Studio Admin Design System

> **Source of truth** for the redesigned Zenith Video Editing Admin Console (`/admin/[token]`).
> Public portfolio pages (`/` and `/work`) retain their existing Emerald × Graphite tokens (`app/globals.css`) and read admin-controlled visibility, custom work folders, and custom categories from `showcase_settings/main`.

---

## 1. Validated Theses & Design Dials

- **Visual Thesis:** A **35mm Archival Film Vault & Moviola Cutting Desk** admin console on a dark-first matte charcoal light-table (`#0B0E0D` ground, `#121715` / `#19201D` anodized slate trays, `#E8EFEA` ink, `#94A69D` timecode metadata, `#26322D` hairline rules), using studio signal emerald (`#00E5A0`, `#07120E` ink) strictly for primary actions and live-on-site states, and warm tungsten amber (`#F5A524`) strictly for hidden/draft states, unsaved changes, and custom folder index tabs. Typography pairs `Cormorant Garamond` (`600`) for vault headings with `DM Sans` (`400–700`) for scannable controls and `Space Mono` (`400/700`, `tabular-nums`) for reel counts, prices, and timecodes, set on a 4px spacing grid (`256px` left vault rail + `1360px` max-width desk, `<60ch` prose hints) with sharp architectural chamfers (`4px` badges, `6px` controls, `8px` cards, `10px` drawers), 1px solid borders, and flat matte fills.
- **Interaction Thesis:** Fast-to-medium mechanical studio motion (`140ms` hover border illumination, `260ms` shutter drawer sweeps, `380ms` panel crossfades using `cubic-bezier(0.16, 1, 0.3, 1)`, and damped springs `stiffness: 420, damping: 32` for the shared-element rail and `stiffness: 480, damping: 30` for track-gate latches) with `45ms` card staggers, `-2px` hover lift + top-edge `scaleX` tally-bar wipe, and `AnimatePresence` exit transitions — strictly forbidding glassmorphism blur, perpetual idle loops, rubbery overshoot bounce, and layout-property animations (`width`/`height`).
- **Dials Sent to `search.py`:**
  - `--variance 6` (from asymmetric editorial headings + left rail + 2-column Gatekeeper/Vault layout)
  - `--motion 7` (from spring-driven shared rail, latch flips, shutter sweeps, and 45ms staggered cards)
  - `--density 8` (from 4px-grid studio control density with multi-column decks and live previews)

---

## 2. Color Tokens (Dark Primary + Daylight Loupe)

| Token | Dark (Default: Light-Table) | Light (Daylight Loupe) | Semantic Job |
|---|---|---|---|
| `--adm-bg` | `#0B0E0D` | `#F4F2EC` | Page canvas |
| `--adm-bg-subtle` | `#0F1311` | `#FAF9F5` | Sidebar rail & top header bar |
| `--adm-surface` | `#121715` | `#FFFFFF` | Primary cards & trays |
| `--adm-surface-2` | `#19201D` | `#EAE6DC` | Nested rows, inputs, recessed slots |
| `--adm-hover` | `#212A26` | `#E0DBD0` | Interactive hover background |
| `--adm-border` | `#26322D` | `#D4CFC3` | 1px hairline architectural rules |
| `--adm-border-strong` | `#394A43` | `#B5AEA0` | Emphasized tray & active input borders |
| `--adm-text` | `#E8EFEA` | `#141716` | Primary headings & labels |
| `--adm-text-2` | `#C5D1CA` | `#3A423E` | Secondary body copy |
| `--adm-muted` | `#94A69D` | `#56615B` | Hints, secondary metadata, timecodes |
| `--adm-accent` | `#00E5A0` | `#047857` | Primary action buttons & LIVE state |
| `--adm-accent-hover` | `#4BF0BC` | `#065F46` | Primary action hover |
| `--adm-accent-active` | `#00B880` | `#064E3B` | Primary action press |
| `--adm-accent-soft` | `rgba(0, 229, 160, 0.14)` | `rgba(4, 120, 87, 0.11)` | Active pill / focus ring tint |
| `--adm-accent-border` | `rgba(0, 229, 160, 0.42)` | `rgba(4, 120, 87, 0.34)` | Active border highlight |
| `--adm-accent-fg` | `#07120E` | `#FFFFFF` | Text on `--adm-accent` |
| `--adm-amber` | `#F5A524` | `#9A5B00` | Custom folder tabs, draft & unsaved markers |
| `--adm-amber-soft` | `rgba(245, 165, 36, 0.14)` | `rgba(154, 91, 0, 0.11)` | Draft / folder badge fill |
| `--adm-amber-border` | `rgba(245, 165, 36, 0.42)` | `rgba(154, 91, 0, 0.34)` | Draft / folder badge border |
| `--adm-success` | `#00E5A0` | `#047857` | Live / published confirmation |
| `--adm-warning` | `#F5A524` | `#9A5B00` | Unsaved draft / hidden section indicator |
| `--adm-danger` | `#F87171` | `#C81E1E` | Destructive delete / error |
| `--adm-info` | `#60A5FA` | `#1D4ED8` | Contacted lead status |
| `--adm-backdrop` | `rgba(5, 7, 6, 0.86)` | `rgba(20, 23, 22, 0.56)` | Opaque-tinted modal scrim (no blur) |

### Verified Contrast Ratios (WCAG AA >= 4.5:1)
- Dark: `#E8EFEA` on `#0B0E0D` = **16.59:1**, `#E8EFEA` on `#121715` = **15.50:1**, `#94A69D` on `#121715` = **7.07:1**, `#00E5A0` on `#121715` = **10.97:1**, `#07120E` on `#00E5A0` = **11.54:1**, `#F5A524` on `#121715` = **8.88:1**.
- Light: `#141716` on `#F4F2EC` = **16.12:1**, `#141716` on `#FFFFFF` = **18.04:1**, `#56615B` on `#FFFFFF` = **6.45:1**, `#047857` on `#FFFFFF` = **5.48:1**, `#FFFFFF` on `#047857` = **5.48:1**, `#9A5B00` on `#FFFFFF` = **5.43:1**.

---

## 3. Typography Scale

Locally hosted in `app/layout.tsx` (`next/font/local`, `display: "swap"`):
- **Display (`--adm-font-display`):** `Cormorant Garamond`, Georgia, serif (`500`, `600`, italic accent) — vault & panel titles.
- **UI & Body (`--adm-font-sans`):** `DM Sans`, system-ui, sans-serif (`400`, `500`, `600`, `700`) — controls, navigation, descriptions (`max-width: 60ch` on prose hints).
- **Timecode & Counts (`--adm-font-mono`):** `Space Mono`, ui-monospace, monospace (`400`, `700`, `font-variant-numeric: tabular-nums`) — cut counts, durations, prices, section codes.

| Role | Family | Size | Line Height | Weight |
|---|---|---|---|---|
| Vault Hero Title | Cormorant Garamond | `32px` | `1.05` | `600` |
| Panel Heading | Cormorant Garamond | `22px` | `1.15` | `600` |
| Card Heading | DM Sans | `15px` | `1.30` | `600` |
| Body / Control | DM Sans | `13px–14px` | `1.50` | `400–500` |
| Micro / Timecode | Space Mono | `11px` | `1.35` | `700` |

---

## 4. Spacing, Radii, Elevation

- **Spacing (4px base):** `4px` (`xs`), `8px` (`sm`), `12px` (`md-sm`), `16px` (`md`), `24px` (`lg`), `32px` (`xl`).
- **Layout Rails:** `256px` desktop sidebar rail (`72px` collapsed), `64px` top header bar, `1360px` max workspace container (`16px` mobile / `24px` desktop padding).
- **Radii (Sharp Architectural Chamfers):**
  - `--adm-radius-xs`: `4px` (badges, tally pills, switch track, icon marks)
  - `--adm-radius-sm`: `6px` (buttons, inputs, selects, folder tabs)
  - `--adm-radius-md`: `8px` (cards, nested trays)
  - `--adm-radius-lg`: `10px` (modals, confirm sheets, drawers)
- **Elevation (Flat Matte + Hairlines):**
  - Level 0 (canvas): `#0B0E0D`
  - Level 1 (tray): `#121715` + `1px solid var(--adm-border)`
  - Level 2 (active/elevated): `#19201D` + `1px solid var(--adm-border-strong)`
  - Modal shadow only: `0 20px 44px -12px rgba(0, 0, 0, 0.72)` (no neon glows, no blurred blobs, no backdrop blur).

---

## 5. Base Component States (5-State Rule)

Every interactive control implements **default, hover, focus, active, disabled**:
- **Primary Button (`.adm-btn-primary`):** `default` `--adm-accent` fill / `--adm-accent-fg` ink; `hover` `--adm-accent-hover` + `-1px` translateY (`140ms`); `focus-visible` `2px solid var(--adm-accent)` with `2px` offset; `active` `scale(0.985)` + `--adm-accent-active`; `disabled` `opacity: 0.45`, `cursor: not-allowed`.
- **Secondary Button (`.adm-btn-secondary`):** `default` `--adm-surface-2` + `1px solid --adm-border`; `hover` `--adm-hover` + `--adm-border-strong`; `focus-visible` `2px solid var(--adm-accent)` offset `2px`; `active` `scale(0.985)`; `disabled` `opacity: 0.45`.
- **Input / Select / Textarea (`.adm-input`, `.adm-select`, `.adm-textarea`):** `40px` min-height, `6px` radius, `1px solid --adm-border`; `hover` `--adm-border-strong`; `focus` `--adm-accent` border + `3px` `--adm-accent-soft` ring; `disabled` `opacity: 0.5`.
- **Track-Gate Switch:** `44px × 24px` (`4px` chamfer), spring latch (`stiffness: 480, damping: 30`), `LIVE` (`--adm-accent`) vs `HIDDEN` (`--adm-amber`) paired label + icon so color is never the sole indicator.
- **Vault Folder Card:** `8px` chamfer card with `4px` tungsten-amber folder tab, top-edge `2px` tally-bar wipe on hover (`scaleX(0 -> 1)`, `260ms`), `-2px` lift (`160ms`).

---

## 6. Motion Tokens

- `--adm-ease`: `cubic-bezier(0.16, 1, 0.3, 1)`
- `--adm-dur-fast`: `140ms` (hover border/fill, button press)
- `--adm-dur-mid`: `260ms` (shutter wipe, drawer/toast enter & exit)
- `--adm-dur-panel`: `360ms` (tab crossfade, staggered card entrance `45ms/step`)
- **Framer Motion Springs:**
  - Rail & tab pill (`layoutId`): `{ type: "spring", stiffness: 420, damping: 32, mass: 1 }`
  - Track-gate switch latch: `{ type: "spring", stiffness: 480, damping: 30, mass: 1 }`
- **Reduced Motion:** `<MotionConfig reducedMotion="user">` + `@media (prefers-reduced-motion: reduce)` collapses transitions to immediate state changes (`0.01ms` / `duration: 0`).
