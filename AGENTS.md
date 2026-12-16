# Repository Agent Guidelines (`whattocook`)

## Free-License & Open-Source Media Mandate
- Whenever any UI, component, page, seed entry, or asset requires imagery, icons, illustrations, diagrams, or visual media, **only** use open-source or verified free-license / CC0 / permissive-license assets:
  - Open-source icon libraries (`lucide-react`).
  - Self-authored inline or static SVGs under `public/` (e.g., `/recipe-placeholder.svg`, `/images/placeholder-ingredient.svg`).
  - Permissive free-license photography (e.g., Unsplash License) with source URL and license recorded in `CREDITS.md`.
- **Prohibited:** Watermarked stock previews (e.g., Shutterstock), scraped commercial food-blog photos without permission, or unverified copyrighted images.

## Design & Engineering Standards
- Align all UI tokens, typography, and motion rules with `DESIGN.md`.
- Validate all API/action inputs with Zod (`lib/validation/`) and enforce `checkAdminAuth` / Supabase token verification on protected routes.
- Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` after final edits before completing any task.
