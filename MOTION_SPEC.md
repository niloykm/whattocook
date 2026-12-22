# WHAT TO COOK — MOTION SPECIFICATION

> Phase 4 spec draft. GPU-only choreography for `motion/react` (framer-motion 12.23.26).
> Companion to `DESIGN.md` ("Modern Spice & Cast-Iron Cookbook Kitchen").

---

## 1. Core Principles

| Principle | Rule |
|-----------|------|
| **GPU-only** | Animate only `transform`, `opacity`, and `clip-path`. Never `top`/`left`/`width`/`height`/`margin`/`padding` — these trigger layout thrash. |
| **Reduced motion** | Full `prefers-reduced-motion` compliance: reduce to near-instant or `opacity` only; honor `MotionConfig reducedMotion="user"`. |
| **Duration band** | Entrances and layout shifts: **240–340ms**. Hovers: **320ms**. Press: **100–150ms**. |
| **Easing** | Signature: cubic-bezier **`[0.22, 1, 0.36, 1]`** (slight ease-out, confident settle). Springs for physical interactions (tabs, modals, drawers, chips). |

---

## 2. Signature Timing & Curves

```ts
// Entrances & layout shifts (the default)
export const ease = [0.22, 1, 0.36, 1];
export const entrance = {
  duration: 0.28,
  ease,
};

// Filter tabs, modals, drawers, pantry chips (springy, tactile)
export const spring = {
  type: "spring",
  stiffness: 320,
  damping: 30,
  mass: 0.9,
};

// Button press (tactile, fast)
export const press = {
  type: "spring",
  stiffness: 500,
  damping: 25,
  mass: 0.5,
};
```

---

## 3. Choreography Inventory

### 3.1 Logo click → Home + smooth scroll-to-top
- **Trigger:** Click `<WhatToCookLogo />` inside `components/Navbar.tsx` (`Link href="/"`).
- **Motion:** On click, call `window.scrollTo({ top: 0, behavior: "smooth" })`; Next router handles navigation to `/`.
- **Feel:** Instant navigation + smooth scroll-to-top (no jump).

### 3.2 Card hover lift (recipe cards)
- **Target:** `components/RecipeCard.tsx`, `components/IngredientMatchRecipeCard.tsx`.
- **Rest → Hover (320ms, `[0.22, 1, 0.36, 1]`):**
  - Card: `translateY(-3px)` + slight shadow increase.
  - Card image (`fill` `<Image>`): `scale(1.03)` over same 320ms.
- **GPU-only:** both are `transform` properties.

### 3.3 Tactile button press
- **Target:** All primary/secondary buttons (`B4` Soft Concentric Pill), including mobile filter drawer CTAs.
- **Active:** `scale(0.97)` over ~100–150ms spring (`press` curve), then return to `scale(1)`.
- **GPU-only:** `transform: scale()`.

### 3.4 Modal & drawer enter + exit (`AnimatePresence`)
- **Target:** `RecipeModal`, `AIChefModal`, `ReportModal`, `ConfirmModal`, `AlertModal`, mobile filter drawer, mobile search drawer.
- **Enter:** `opacity: 0 → 1`, `clip-path: circle(0% at 50% 50%) → circle(150% at 50% 50%)` (or `scale(0.96) → 1`), 280ms, `ease`.
- **Exit:** Reverse, 220ms, `ease`.
- **Backdrop:** `opacity: 0 → 0.45` (enter), `0.45 → 0` (exit), 240ms.
- **Wrap:** `<AnimatePresence mode="wait">` or `mode="pop-layout"` for sibling modals.

### 3.5 Filter tabs & pantry chips (`layoutId`)
- **Target:** `components/PantryFilter.tsx`, `components/CategoryFilters.tsx`, filter pill tabs on `/recipes`.
- **Active/inactive switch:** `layoutId` shared-element crossfade; `layout` prop on the active chip.
- **Spring:** `stiffness: 320, damping: 30, mass: 0.9`; chip scales `1 → 1.05` on active.
- **Mobile drawer:** `y: -8 → 0` + `opacity: 0 → 1` (enter), reverse (exit), 180–240ms `ease`.

### 3.6 Page / route transitions
- **Target:** Route changes (`/` → `/recipes` → `/recipes/[slug]`).
- **Motion:** `opacity` + `clip-path` on a layout wrapper; 240–300ms.
- **Scroll:** Route change resets scroll to top (smooth).

### 3.7 Mobile-tuned distances
- Mobile drawer enter distance: `y: -6` to `0` (smaller than desktop to feel snappy on touch).
- Touch targets: `min-w-[44px] min-h-[44px]` on every icon button.

### 3.8 `prefers-reduced-motion` compliance
```ts
const reduced = useReducedMotion(); // from framer-motion or CSS media
const variant = reduced
  ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
  : { ...fullVariants };
```
- All `translateY`, `scale`, `clip-path` motion collapses to `opacity` only (or none) when reduced motion is on.
- `duration` set to `0.001` or `0` under reduced motion.
- Scroll-to-top on logo click remains `behavior: "auto"` (instant) under reduced motion.

---

## 4. Component-Level Spec

| Component | Motion | Duration | Easing |
|-----------|--------|----------|--------|
| Navbar mobile drawer | `opacity` + `y` enter/exit | 180–240ms | `[0.22, 1, 0.36, 1]` |
| Navbar search suggestions | `opacity` + `y` | 150–200ms | `[0.22, 1, 0.36, 1]` |
| Recipe card hover | Card `translateY(-3px)`; image `scale(1.03)` | 320ms | `[0.22, 1, 0.36, 1]` |
| Recipe card press (CTA) | `scale(0.97)` | 100–150ms | spring (press) |
| Pantry filter chip toggle | `scale` + `layoutId` crossfade | 220–280ms | spring (320/30/0.9) |
| Filter drawer (mobile) | `opacity` + `y` | 200–280ms | `[0.22, 1, 0.36, 1]` |
| Recipe / AI Chef modal | `opacity` + `clip-path` (or scale) | 280ms enter / 220ms exit | `[0.22, 1, 0.36, 1]` |
| Modal backdrop | `opacity` | 240ms | `[0.22, 1, 0.36, 1]` |
| Logo → home scroll | `window.scrollTo smooth` | browser | — |
| Toasts / alerts | `opacity` + `translateY` | 200ms | `[0.22, 1, 0.36, 1]` |

---

## 5. Implementation Notes

- Existing `components/MotionProvider.tsx` wraps the app with `<MotionConfig reducedMotion="user">` — keep and extend.
- Replace all `transition-all duration-*` CSS classes in components with `motion` variants or `className` toggles that only touch `transform`/`opacity`.
- Remove `animate-in` keyframe class usage in favor of `motion` `initial`/`animate`/`exit` variants.
- Add `@phosphor-icons/react` to dependencies (per DESIGN.md); swap nav/action icons to Phosphor where the spec calls for it.
- Verify every animated element respects `prefers-reduced-media: reduce` via `useReducedMotion()` or `MotionConfig`.
