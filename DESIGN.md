# WHAT TO COOK — MODERN SPICE & CAST-IRON COOKBOOK KITCHEN (DESIGN SYSTEM)

> Production design system spec. English-only UI with authentic English dish names (e.g., `Classic Shorshe Ilish`, `Old Dhaka Kacchi Biryani`, `Aloo Bhorta`).

---

## 1. Product Direction & Tone

**Archetype:** Modern Spice & Cast-Iron Cookbook Kitchen — warm, editorial, tactile. Light surface like parchment/cast-iron seasoning; dark surface like a seasoned pan at night. High legibility, print-monograph hierarchy, English-only first-class experience.

**Focal Hierarchy (`1-to-3` Rule):**
- Home (`/`): One primary decision surface (Pantry Filter + Mode Switcher) driving a crisp recipe stream; single primary CTA per card ("Cook").
- Catalog (`/recipes`): Unified page-level category/search bar + 3-column recipe grid + single AI Chef Studio action.
- Recipe Detail (`/recipes/[slug]`): Editorial hero + primary "Start Cooking" action + secondary utility bar (Print, Wishlist, Report, Watch Video) + two-column step tracker and scaled ingredient ledger.
- Request Recipe (`/request-recipe` **and all sub-routes**): Must render the shared `N7` Sticky Translucent Header + `Ft3` Footer.

---

## 2. Color & Surface Tokens (OKLCH, Light + Dark)

### Light — "Parchment Surface"
| Token | OKLCH | Fallback Hex | Usage |
|-------|-------|--------------|-------|
| `--color-surface` | `oklch(0.974 0.011 76)` | `#FAF6F0` | Canvas / body background |
| `--color-raised` (`--color-surface-elevated`) | `oklch(0.992 0.005 76)` | `#FFFDFA` | Raised thumbnail/ingredient containers |
| `--color-ink` | `oklch(0.21 0.018 48)` | `#1C1714` | Primary text |
| `--color-ink-soft` | `oklch(0.41 0.019 52)` | `#584B42` | Secondary text |
| `--color-border` | `oklch(0.875 0.014 72)` | `#DDD4C8` | Hairline borders |
| `--color-card` | `oklch(1 0.004 75)` | `#FFFFFF` | Cards / modals |
| `--color-terracotta` | `oklch(0.51 0.165 36)` | `#B83A18` | Primary buttons, active states |
| `--color-coriander` | `oklch(0.48 0.105 152)` | `#2F6F4E` | Secondary UI, subtle accents |
| `--color-turmeric` | `oklch(0.79 0.165 80)` | `#E3AC28` | Badges, accents, callouts |

### Dark — "Seasoned Cast-Iron"
| Token | OKLCH | Fallback Hex | Usage |
|-------|-------|--------------|-------|
| `--color-surface` | `oklch(0.175 0.011 48)` | `#14110F` | Canvas / body background |
| `--color-raised` (`--color-surface-elevated`) | `oklch(0.245 0.014 48)` | `#251F1B` | Raised thumbnail/ingredient containers |
| `--color-ink` | `oklch(0.945 0.012 76)` | `#F5EFE8` | Primary text |
| `--color-ink-soft` | `oklch(0.785 0.014 70)` | `#C4B9AB` | Secondary text |
| `--color-border` | `oklch(0.32 0.014 52)` | `#3E352F` | Hairline borders |
| `--color-card` | `oklch(0.225 0.013 48)` | `#201A16` | Cards / modals |
| `--color-terracotta` | `oklch(0.56 0.165 38)` | `#CA4B28` | Primary buttons |
| `--color-coriander` | `oklch(0.60 0.115 152)` | `#479B6E` | Secondary UI |
| `--color-turmeric` | `oklch(0.83 0.155 82)` | `#F0BD42` | Badges, accents |

**Contrast rule:** All text must meet WCAG AA ≥4.5:1 against its immediate background in both themes.

---

## 3. Typography & Scale (English-Only)

| Role | Font | CSS var | Usage |
|------|------|---------|-------|
| Display / titles | `Fraunces` | `--font-display` | `h1`–`h2`, editorial headings, tracking `-0.025em` |
| UI / body | `DM Sans` | `--font-sans` | Body, buttons, nav, meta |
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

- **Primary:** `@phosphor-icons/react` (installed — duotone-weight friendly, kitchen-appropriate glyphs for navigation and controls).
- **Existing:** `lucide-react` may remain for non-critical spots.
- **Ingredients never use generic icons or emojis:** Every ingredient pill, chip, row, search option, and card renders its real photo via `<IngredientImage />`.

---

## 6. Logo Gate

- **KEEP** existing custom `whattoCook` geometric pot SVG mark (`components/WhatToCookLogo.tsx`, `viewBox="0 0 32 32"`, terracotta chili + pot geometry).
- Logo `Link` to `/` triggers **smooth scroll-to-top** (`window.scrollTo({ top: 0, behavior: "smooth" })`) on click.
- Wordmark: `whatto<span>Cook</span>` with `Cook` in terracotta.

---

## 7. Media & Per-Ingredient Photography Standard (Strict)

- **Zero** YouTube thumbnails with text/faces (`i.ytimg.com`, `img.youtube.com`).
- **Zero** duplicate recipe stock photos (each recipe image must be unique).
- **Zero** generic placeholder SVGs used as primary ingredient images.
- **Mandatory Per-Ingredient Photography (`components/IngredientImage.tsx` + `data/ingredient-images.json`):**
  - Every ingredient rendered anywhere in the app (`PantryFilter`, `SmartPantry`, `IngredientSearch`, `RecipeDetailClient`, `PrintViewClient`, `RecipeModal`, `CookingModeModal`, `AIChefModal`, `/request-recipe/by-ingredients`, `/request-recipe/submit`, `/user/allergies`, `/user/wishlist`, `/ingredients`, `/admin/ingredients`) uses `<IngredientImage name={...} size="xs|sm|md|lg" />`.
  - Standard ingredients use verified transparent PNG cutouts from **TheMealDB** (`www.themealdb.com/images/ingredients/`, rendered with `object-contain p-0.5`).
  - Regional / South Asian ingredients without an exact TheMealDB PNG (`Hilsa Fish`, `Rohu Fish`, `Pabda Fish`, `Koi Fish`, `Dried Fish (Shutki)`, `Nigella Seeds (Kalojira)`, `Panch Phoron`, `Garam Masala`, `Mustard Oil`, `Chinigura Rice`, `Ghee`, `Bitter Gourd`, `Bottle Gourd`, `Red Amaranth`, `Date Palm Jaggery`, `Fried Onions (Birista)`) use unique, HTTP-verified free-license **Pexels** photos (`object-cover`).
  - Explicit pixel `width` and `height` per size (`xs=20`, `sm=28`, `md=36`, `lg=48`) guarantee `CLS === 0`, styled inside `bg-raised border border-border` for clean Light/Dark contrast.
- **Verified free-license photography only:** TheMealDB, Unsplash, Pexels (source URL + license recorded in `CREDITS.md`).
- **Mobile-first:** 320px–1440px breakpoints; **44×44px minimum touch targets** on all icon buttons.

---

## 8. Motion Pointers (see `MOTION_SPEC.md`)

All choreography is defined in `MOTION_SPEC.md`: signature easing `[0.22, 1, 0.36, 1]` (240–340ms), spring `{ stiffness: 320, damping: 30, mass: 0.9 }` for filter tabs/modals/drawers/pantry chips, GPU-only properties (`transform`, `opacity`, `clip-path`), `AnimatePresence` enter+exit, full `prefers-reduced-motion` compliance.

---

## 9. Accessibility

- `:focus-visible` 2px terracotta ring, 2px offset.
- `>= 44×44px` touch targets on mobile icon buttons.
- `aria-label` on all icon-only controls; `role="dialog"` + `aria-modal="true"` + Escape handling on drawers/modals.
- No `transition: all`; no `height: "auto"` layout thrashing; only `transform`, `opacity`, `clip-path` animated.
