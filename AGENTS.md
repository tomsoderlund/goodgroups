# AGENTS.md

Guidelines for AI agents working on Good Groups.

## Stack

- SvelteKit 2 + TypeScript + Tailwind CSS 3
- Supabase (schema: `goodgroups`, auth: `auth.users`)
- Node 20+, npm

## Commands

- `npm run dev` — local dev server (port 5173)
- `npm run build` — production build
- `npm run check` — TypeScript + Svelte check

## Key conventions

- All DB calls use `.schema('goodgroups')` prefix
- Tailwind uses custom design tokens (see `tailwind.config.js`)
- i18n via `$t('key')` from `$lib/i18n` — never hardcode UI strings
- Auth state in `$lib/stores/auth.ts` (`user`, `session` stores)
- Page data via SvelteKit `load()` functions, not component fetches

## File locations

- Design tokens → `tailwind.config.js` + `src/app.css`
- DB schema → `supabase/schema.sql`
- String translations → `src/lib/i18n/en.json`, `sv.json`
- Shared components → `src/lib/components/`
- Types → `src/lib/types/database.ts`

## Do not

- Hardcode user-visible strings — use `$t('key')`
- Write DB queries outside `+page.ts` / `+page.server.ts` load functions
- Skip RLS — all tables have row-level security
- Use `adapter-node` directly — `adapter-auto` handles Vercel and Node
