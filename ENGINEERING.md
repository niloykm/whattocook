# WHAT TO COOK ENGINEERING STANDARDS

- Strict TypeScript: Comprehensive typing for Ingredient, Recipe, Step, PantryState, NutritionInfo, and FilterParams. Zero `any`.
- Client vs Server Optimization: Static recipe catalog as Server Components; isolate `'use client'` strictly to pantry chip toggles, serving multiplier calculations, and interactive timers.
- Local Storage Persistence: Save user's selected pantry ingredients and favorite recipes to `localStorage` so they persist across sessions.
- Zero Layout Shift: Explicit image aspect ratios and skeleton loading cards during filter updates.
- Responsive Resilience: Side-by-side split filter workstation on desktop (>= 1024px); thumb-friendly bottom filter drawer on mobile (< 1024px).
