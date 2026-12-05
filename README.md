# What To Cook

Bilingual (**English / বাংলা**) recipe discovery and smart pantry assistant built with Next.js, Prisma, and Gemini.

- **Live Deployment:** https://whattocook-niloy.vercel.app/
- **Repository:** https://github.com/niloykm/whattocook

## Features

- **Bilingual Pantry Search (EN / বাংলা):** Search ingredients and recipes across English and Bengali names with phonetic and synonym normalization.
- **Fuzzy Matching (Fuse.js):** Instant client-side and ingredient-based recipe ranking showing on-hand vs. missing ingredients.
- **Serving Multipliers:** Dynamically scale ingredient quantities for any serving size.
- **Guided Cooking Mode:** Step-by-step interactive cooking view with timers and progress tracking.
- **AI Chef & Kitchen Assistant:** Generate custom recipes from pantry items or chat with the culinary assistant.

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, Framer Motion, Lucide Icons
- **Database & ORM:** PostgreSQL with Prisma
- **Search & AI:** Fuse.js, Google Generative AI (`@google/generative-ai`)
- **Auth:** Supabase Auth (user sessions) + `jose` HS256 JWT (admin routes)

## Local Setup

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Configure `.env.local` with the required environment variables (see below).
3. Generate the Prisma client and sync schema:
   ```bash
   npx prisma generate
   npx prisma db push
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### Environment Variables

Define these in `.env.local` (never commit secrets):

- `DATABASE_URL` — PostgreSQL connection string
- `PRISMA_DATABASE_URL` — Prisma Accelerate / pooled connection string (if used)
- `GEMINI_API_KEY` — Google Gemini API key for `/api/chat` and `/api/generate-recipe`
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anonymous/public key
- `SUPABASE_SERVICE_ROLE_KEY` — Supabase service role key (server-only)
- `JWT_SECRET` — Secret key for signing and verifying admin JWTs
- `NEXT_PUBLIC_SUPABASE_DISABLED` — Optional kill switch (`"true"`) to disable Supabase client initialization when offline
- `GITHUB_ADMIN_TOKEN` — Optional GitHub token for `/api/admin/trigger-sync`

## Available Scripts

- `npm run dev` — Generate OpenAPI spec and start Next.js dev server
- `npm run build` — Run `prisma generate` and `next build`
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint across the workspace
- `npm run db:studio` — Open Prisma Studio
- `npm run admin:create` — Create an admin user via `scripts/createAdmin.ts`

## Security Notes

- **Admin Endpoints:** Protected via `Authorization: Bearer <jwt>` verified server-side with `checkAdminAuth` (`lib/adminAuth.ts`).
- **User Identity:** User actions (`app/actions/user.ts`) and protected API routes (`/api/recipes/[slug]/ratings`, `/api/user/*`, `/api/chat/history`) verify Supabase access tokens server-side rather than trusting client-supplied IDs or headers.
- **Rate Limiting:** `/api/chat` and `/api/generate-recipe` enforce per-IP fixed-window rate limits (best-effort in-memory per serverless instance) alongside strict input length and count caps.
