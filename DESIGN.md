# WHAT TO COOK DESIGN SYSTEM

## 1. Aesthetic & Culinary Palette
- Base Surfaces: Warm, organic neutrals.
  - Light Mode: `#fafaf9` stone-50 canvas, `#ffffff` pure white cards, `#f5f5f4` stone-100 panels.
  - Dark Mode: `#0c0a09` stone-950 canvas, `#1c1917` stone-900 surfaces, `#292524` stone-800 dividers.
  - Accents: Terracotta / Paprika (`#ea580c` orange-600), Rosemary Olive (`#4d7c0f` lime-700), and Basil Emerald (`#059669` emerald-600) for pantry match tags. Strictly avoid neon purple or cold electric blue.
- Border & Geometry: Subtle 1px dividers (`border-stone-200 dark:border-stone-800`). Radii locked to `rounded-lg` (8px) for cards, `rounded-md` (6px) for tags and buttons. Avoid balloon-like `rounded-3xl` cards.
- Spatial Rhythm: 8px rhythm (`gap-4`, `p-5`, `py-12`). Eliminate giant empty dead spaces.

## 2. Typography & Numerical Formatting
- Headings: Warm, high-contrast serif or humanistic sans (`font-semibold tracking-tight text-stone-900 dark:text-stone-100`).
- Numerical Precision: All cooking durations (`15m`), calorie readings, serving multipliers (`x2`), and ingredient weights (e.g., `250g`, `2 tbsp`) in `font-mono tabular-nums`.
- Legibility: High-contrast body text meeting WCAG AA standards.

## 3. Tactile Micro-Interactions
- Smooth ingredient chip toggle: Instant color inversion on tap (`bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900`).
- Dynamic recipe filtering with zero layout jump.
- Interactive step-by-step checklist with strike-through animation for completed cooking steps.
