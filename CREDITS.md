# Asset & Media Credits

All icons, illustrations, data sources, and photography used in **WhatToCook** follow the strict `$0` zero-spend, free-license, and open-source media policy (`AGENTS.md` and `DESIGN.md`).

## Icons & Self-Authored Graphics
- **Phosphor Icons (`@phosphor-icons/react`):** Open-source icon set licensed under the **MIT License** (https://github.com/phosphor-icons/react).
- **Lucide Icons (`lucide-react`):** Open-source icon set licensed under the **ISC License** (https://lucide.dev/license).
- **Local SVG Placeholders:** Self-authored original SVGs created for this repository (MIT / CC0):
  - `public/recipe-placeholder.svg`
  - `public/images/placeholder-ingredient.svg`

## Recipe Catalog Data & Photography
- **International Catalog (186 recipes):** Structured recipes and dish photography sourced from **TheMealDB Free V1 API** (`https://www.themealdb.com/api/json/v1/1/`, `www.themealdb.com/images/media/meals/...`).
- **Bangladeshi & South Asian Curated Collection (48 recipes + Hero Feast):** Culturally authentic bilingual recipes authored for WhatToCook with unique, HTTP-verified, free-license photography sourced from **Pexels** (https://www.pexels.com/license/) and **Unsplash** (https://unsplash.com/license). Zero duplicate URLs, zero paid stock previews, and zero YouTube thumbnails.
- Full machine-readable attribution manifest for the 48 curated dishes and hero image is saved at `data/catalog-credits.json`.

## Fonts
- **Fraunces**, **DM Sans**, **Hind Siliguri**, and **JetBrains Mono** loaded via `next/font/google` (SIL Open Font License 1.1).

Note: Legacy dataset files (`data/remote-recipes-clean.json`, `lib/recipeData.json`, `data/mockData.ts`, and `data/backups/*`) are retired and no longer imported by the application.
