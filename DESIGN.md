# WHAT TO COOK — MODERN SPICE & CAST-IRON COOKBOOK KITCHEN (DESIGN SYSTEM)

> Phase 4 spec draft. Read-only audit baseline: https://whattocook-niloy.vercel.app/
> Zero application code was modified during this audit.

---

## 1. Product Direction & Tone

**Archetype:** Modern Spice & Cast-Iron Cookbook Kitchen — warm, editorial, tactile. Light surface like parchment/cast-iron seasoning; dark surface like a seasoned pan at night. High legibility, print-monograph hierarchy, bilingual (EN / বাংলা) first-class.

**Focal Hierarchy (`1-to-3` Rule):**
- Home (`/`): One primary decision surface (Pantry Filter + Mode Switcher) driving a crisp recipe stream; single primary CTA per card ("Cook").
- Catalog (`/recipes`): Unified page-level category/search bar + 3-column recipe grid + single AI Chef Studio action.
- Recipe Detail (`/recipes/[slug]`): Editorial hero + primary "Start Cooking" action + secondary utility bar (Print, Wishlist, Report, Watch Video) + two-column step tracker and scaled ingredient ledger.
- Request Recipe (`/request-recipe` **and all sub-routes**): Must render the shared `N7` Sticky Translucent Header + `Ft3` Footer (currently missing).

---

## 2. Color & Surface Tokens (OKLCH, Light + Dark)

### Light — "Parchment Surface"
| Token | OKLCH | Fallback Hex | Usage |
|-------|-------|--------------|-------|
| `--color-surface` | `oklch(0.98 0.005 0.02)` | `#FAF6F0` | Canvas / body background |
| `--color-ink` | `oklch(0.22 0.01 0.02)` | `#1C1714` | Primary text |
| `--color-ink-soft` | `oklch(0.45 0.01 0.02)` | `#5C4F46` | Secondary text |
| `--color-border` | `oklch(0.88 0.005 0.02)` | `#DDD6CE` | Hairline borders |
| `--color-card` | `oklch(1 0.008 0.02)` | `#FFFFFF` | Cards / modals |
| `--color-terracotta` | `oklch(0.55 0.18 0.04)` | Terracotta-chili **primary** | Primary buttons, active states |
| `--color-coriander` | `oklch(0.62 0.10 0.08)` | Coriander **secondary** | Secondary UI, subtle accents |
| `--color-turmeric` | `oklch(0.82 0.20 0.10)` | Turmeric **accent** | Badges, accents, callouts |

### Dark — "Seasoned Cast-Iron"
| Token | OKLCH | Fallback Hex | Usage |
|-------|-------|--------------|-------|
| `--color-surface` | `oklch(0.18 0.005 0.02)` | `#14110F` | Canvas / body background |
| `--color-ink` | `oklch(0.94 0.005 0.02)` | `#F5EFE8` | Primary text |
| `--color-ink-soft` | `oklch(0.62 0.01 0.02)` | `#B8AFA3` | Secondary text |
| `--color-border` | `oklch(0.26 0.005 0.02)` | `#3A322D` | Hairline borders |
| `--color-card` | `oklch(0.22 0.005 0.02)` | `#1C1714` | Cards / modals |
| `--color-terracotta` | `oklch(0.62 0.18 0.04)` | Terracotta-chili **primary** (lifted) | Primary buttons |
| `--color-coriander` | `oklch(0.68 0.10 0.08)` | Coriander **secondary** | Secondary UI |
| `--color-turmeric` | `oklch(0.85 0.20 0.10)` | Turmeric **accent** | Badges, accents |

**Contrast rule:** All text must meet WCAG AA ≥4.5:1 against its immediate background in both themes.

---

## 3. Typography & Scale

| Role | Font | CSS var | Usage |
|------|------|---------|-------|
| Display / titles | `Fraunces` | `--font-display` | `h1`–`h2`, editorial headings, tracking `-0.02em` |
| English UI / body | `DM Sans` | `--font-sans` | Body, buttons, nav, meta |
| Bangla | `Hind Siliguri` | `--font-bangla` | Applied when `locale === "bn"` / `[lang="bn"]` |
| Tabular numbers | `JetBrains Mono` | `--font-mono` | Timers, macros, quantities, `font-variant-numeric: tabular-nums` |

**Type scale:**
- `h1`: `1.875rem`–`2.5rem`, Fraunces, `font-semibold`, `tracking-tight`
- `h2`: `1.25rem`–`1.5rem`, Fraunces, `font-semibold`, `tracking-tight`
- `h3`: `1rem`–`1.125rem`, DM Sans, `font-semibold`
- `body`: `0.875rem`–`1rem`, DM Sans, `leading-relaxed` (1.6), `max-w-[65ch]`
- `caption/meta`: `0.75rem`, DM Sans, `font-medium`, sentence-case
- Numbers/timers: JetBrains Mono, `tabular-nums`

---

## 4. Layout System

| ID | Name | Description |
|----|------|-------------|
| `M7` | Catalogue & Filter Shelf | Home + `/recipes`: sticky left filter shelf on desktop, dense grid on right; mobile-first full-width filter drawer |
| `H1` | Editorial Split Hero | Recipe detail hero image (left/8-col) + title, badges, metrics; ingredient ledger (right/4-col) sticky |
| `N7` | Sticky Translucent Header | Shared across **ALL** routes including `/request-recipe` and sub-routes; `backdrop-blur`, hairline bottom border, logo gate left, actions right |
| `Ft3` | Footer | Shared site footer, present on all routes |
| `B4` | Soft Concentric Pill primary button | Pill-shaped, `rounded-full`, terracotta fill, subtle concentric ring shadow, `active:scale(0.97)` press |

**Shared layout rule:** `<Navbar />` + `<Footer />` must wrap every page route, including `/request-recipe`, `/request-recipe/submit`, `/request-recipe/by-ingredients`, `/request-recipe/by-name`.

---

## 5. Iconography

- **Primary:** `@phosphor-icons/react` (duotone-weight friendly, kitchen-appropriate glyphs)
- **Existing:** `lucide-react` may remain for non-critical spots, but all new navigation/action icons use Phosphor.
- **Status:** `@phosphor-icons/react` is **NOT installed** — must be added to `package.json`.

---

## 6. Logo Gate

- **KEEP** existing custom `whattoCook` geometric pot SVG mark (`components/WhatToCookLogo.tsx`, `viewBox="0 0 32 32"`, terracotta chili + pot geometry).
- **Fix:** Logo `Link` to `/` must also trigger **smooth scroll-to-top** (`window.scrollTo({ top: 0, behavior: "smooth" })`) on click.
- Wordmark: `whatto<span>Cook</span>` with `Cook` in terracotta.

---

## 7. Media Rule (Strict)

- **Zero** YouTube thumbnails with text/faces (`i.ytimg.com`, `img.youtube.com`).
- **Zero** duplicate stock photos (each recipe image must be unique).
- **Verified free-license photography only:** TheMealDB, Unsplash, Pexels (source URL + license recorded in `CREDITS.md`), or self-authored SVGs under `public/`.
- **Mobile-first:** 320px–1440px breakpoints; **44×44px minimum touch targets** on all icon buttons.
- Legacy YouTube-backed dataset lives in `data/remote-recipes-clean.json` and `data/backups/*` — not to be served as recipe imagery going forward.

---

## 8. Motion Pointers (see `MOTION_SPEC.md`)

All choreography is defined in `MOTION_SPEC.md`: signature easing `[0.22, 1, 0.36, 1]` (240–340ms), spring `{ stiffness: 320, damping: 30, mass: 0.9 }` for filter tabs/modals/drawers/pantry chips, GPU-only properties (`transform`, `opacity`, `clip-path`), `AnimatePresence` enter+exit, full `prefers-reduced-motion` compliance.

---

## 9. Accessibility

- `:focus-visible` 2px terracotta ring, 2px offset.
- `>= 44×44px` touch targets on mobile icon buttons.
- `aria-label` on all icon-only controls; `role="dialog"` + `aria-modal="true"` + Escape handling on drawers/modals.
- No `transition: all`; no `height: "auto"` layout thrashing; only `transform`, `opacity`, `clip-path` animated.
