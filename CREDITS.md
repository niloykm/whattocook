# Asset & Media Credits

All icons, illustrations, data sources, and photography used in **WhatToCook** follow the strict `$0` zero-spend, free-license, and open-source media policy (`AGENTS.md` and `DESIGN.md`).

## Icons & Self-Authored Graphics
- **Phosphor Icons (`@phosphor-icons/react`):** Open-source icon set licensed under the **MIT License** (https://github.com/phosphor-icons/react).
- **Lucide Icons (`lucide-react`):** Open-source icon set licensed under the **ISC License** (https://lucide.dev/license).
- **Local SVG Fallbacks:** Self-authored original SVGs created for this repository (MIT / CC0):
  - `public/recipe-placeholder.svg`

## Recipe Catalog Data & Photography
- **International Catalog (186 recipes):** Structured recipes and dish photography sourced from **TheMealDB Free V1 API** (`https://www.themealdb.com/api/json/v1/1/`, `www.themealdb.com/images/media/meals/...`).
- **Bangladeshi & South Asian Curated Collection (48 recipes + Hero Feast):** Culturally authentic English recipes authored for WhatToCook with unique, HTTP-verified, free-license photography sourced from **Pexels** (https://www.pexels.com/license/) and **Unsplash** (https://unsplash.com/license). Zero duplicate URLs, zero paid stock previews, and zero YouTube thumbnails.
- Full machine-readable attribution manifest for the 48 curated dishes and hero image is saved at `data/catalog-credits.json`.

## Per-Ingredient Photography (`data/ingredient-images.json`)
- **Standard Ingredient PNG Cutouts:** Transparent ingredient thumbnails sourced from **TheMealDB Official Free Ingredient Index** (`https://www.themealdb.com/api/json/v1/1/list.php?i=list`, `www.themealdb.com/images/ingredients/<Name>-Small.png` and `.png`).
- **Regional / South Asian Ingredient Photos (16 unique entries):** Free-license cropped ingredient photos sourced from **Pexels** (https://www.pexels.com/license/) for items without an exact TheMealDB image (`Hilsa Fish`, `Rohu Fish`, `Pabda Fish`, `Koi Fish`, `Dried Fish (Shutki)`, `Nigella Seeds (Kalojira)`, `Panch Phoron`, `Garam Masala`, `Mustard Oil`, `Chinigura Rice`, `Ghee`, `Bitter Gourd`, `Bottle Gourd`, `Red Amaranth`, `Date Palm Jaggery`, `Fried Onions (Birista)`).
- Every URL in `data/ingredient-images.json` and `lib/ingredients.json` is HTTP-verified (`200 OK`, `image/*`) by `scripts/build-ingredient-images.mjs`.

## Fonts
- **Fraunces**, **DM Sans**, and **JetBrains Mono** loaded via `next/font/google` (SIL Open Font License 1.1).
