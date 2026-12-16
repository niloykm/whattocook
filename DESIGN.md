# WHAT TO COOK — EDITORIAL KITCHEN STUDIO DESIGN SYSTEM

## 1. Product Direction & Tone
- **Archetype:** Editorial Kitchen Studio — warm, calm, high-legibility light-only surface system inspired by culinary print monographs and precision kitchen timers.
- **Focal Hierarchy (`1-to-3` Rule):**
  - Home (`/`): One primary decision surface (Pantry Filter + Mode Switcher) driving a crisp recipe stream; single primary CTA per card ("Cook").
  - Catalog (`/recipes`): Unified page-level category/search bar + 3-column recipe grid + single AI Chef Studio action.
  - Recipe Detail (`/recipes/[slug]`): Editorial hero + primary "Start Cooking" action + secondary utility bar (Print, Wishlist, Report, Watch Video) + two-column step tracker and scaled ingredient ledger.

## 2. Color & Surface Tokens (`60-30-10`, Light-Only)
- **Canvas (`60%`):** `#fafaf9` (`stone-50`)
- **Elevated Surfaces (`30%`):** `#ffffff` pure white cards/modals, `#f5f5f4` (`stone-100`) recessed panels
- **Hairline Borders:** `1px solid #e7e5e4` (`stone-200`)
- **Text Hierarchy:**
  - Primary Ink: `#1c1917` (`stone-900`)
  - Secondary Ink: `#57534e` (`stone-600`, `>= 4.5:1` WCAG AA contrast on `#fafaf9` and `#ffffff`)
  - Muted Metadata: `#57534e` (`stone-600`) on light surfaces — avoid `stone-400`/`slate-400` text on light backgrounds
- **Brand Accent (`10%`):**
  - Primary Terracotta: `#c2410c` (`orange-700`, passes `>= 4.5:1` AA white-on-accent contrast; hover `#9a3412`)
  - Semantic Olive Success: `#4d7c0f` (`lime-700`, pantry match & completed step states)
  - Semantic Destructive: `#b91c1c` (`red-700`)

## 3. Typography & Scale
- **Display Font:** `Fraunces` loaded via `next/font/google` (`--font-display`) for `h1`–`h2` editorial headings with tight tracking (`-0.02em`).
- **Body Font:** `Inter` loaded via `next/font/google` (`--font-sans`) with `font-variant-numeric: tabular-nums` for numbers, timers, servings, and macros.
- **Bengali Script:** `Hind Siliguri` loaded via `next/font/google` (`--font-bangla`), applied strictly when `locale === "bn"` or `[lang="bn"]`.
- **Monospace Fallback:** `--font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`.
- **Scale:**
  - `h1`: `1.875rem`–`2.5rem`, `Fraunces`, `font-semibold`, `tracking-tight` (`-0.02em`)
  - `h2`: `1.25rem`–`1.5rem`, `Fraunces`, `font-semibold`, `tracking-tight`
  - `h3`: `1rem`–`1.125rem`, `Inter`, `font-semibold`
  - `body`: `0.875rem`–`1rem`, `Inter`, `leading-relaxed` (`1.6`), prose measure `max-w-[65ch]`
  - `caption/meta`: `0.75rem`, `Inter`, `font-medium`, sentence-case

## 4. Geometry, Motion & Accessibility
- **Radii:** `rounded-lg` (`8px`) for cards/panels, `rounded-md` (`6px`) for buttons/tags, `rounded-xl` (`12px`) for modals.
- **GPU-First Motion:** Wrap the app in `<MotionConfig reducedMotion="user">`. Animate only `transform`, `opacity`, and `clip-path` with `cubic-bezier(0.23, 1, 0.32, 1)` (`180ms–260ms`). No `transition: all` and no `height: "auto"` layout thrashing.
- **Accessibility:** Global `:focus-visible` `2px` `#c2410c` ring, `>= 44×44px` touch targets on mobile icon buttons, `aria-label` on all icon-only controls, `role="dialog"` + `aria-modal="true"` + Escape handling on drawers/modals.

## 5. Free-License & Open-Source Media Rule
All UI icons, illustrations, and photography must use verified open-source, CC0, or permissive free-license assets (`lucide-react`, self-authored SVGs in `public/`, or attributed Unsplash photography documented in `CREDITS.md`). Never use watermarked stock previews or unverified copyrighted imagery.
