# Good Groups

> Your people. Your events. Together.

A warm, simple community and events platform for real-life groups — book clubs, parent networks, neighbourhood associations, hobby groups. Facebook Groups without Facebook.

**Version:** 0.1.0

---

## What it does

- **Groups** — create and discover local/interest-based communities
- **Events** — beautiful event pages with RSVP, reminders
- **Discussions** — threaded posts with reactions, pinned announcements
- **Auth** — email/password + Google OAuth via Supabase

---

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | SvelteKit 2 (TypeScript) |
| Styling | Tailwind CSS 3 (custom design system) |
| Database | Supabase (PostgreSQL, `goodgroups` schema) |
| Auth | Supabase Auth (`auth.users`) |
| Hosting | Vercel (adapter-auto) or Coolify/Docker |
| i18n | Custom JSON store (EN + SV) |

---

## Getting started

### 1. Clone and install

```bash
git clone https://github.com/tomsoderlund/goodgroups
cd goodgroups
npm install
```

### 2. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the schema: `supabase/schema.sql` in the SQL editor
3. Enable Google OAuth in Authentication → Providers (optional)

### 3. Environment variables

```bash
cp .env.example .env
```

Fill in:
- `PUBLIC_SUPABASE_URL` — your project URL
- `PUBLIC_SUPABASE_ANON_KEY` — your anon/public key

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## Project structure

```
src/
├── lib/
│   ├── components/
│   │   ├── layout/     # TopNav, Footer
│   │   ├── ui/         # EventCard, GroupCard
│   │   └── features/   # PostCard
│   ├── i18n/           # en.json, sv.json, index.ts
│   ├── stores/         # auth.ts
│   ├── types/          # database.ts (typed schema)
│   └── utils/          # format.ts
├── routes/
│   ├── +page.svelte    # Landing page
│   ├── auth/           # login, signup, callback
│   └── (app)/          # Authenticated routes
│       ├── discover/
│       ├── groups/
│       │   ├── new/
│       │   └── [slug]/
│       │       ├── events/
│       │       └── members/
│       └── events/
supabase/
└── schema.sql          # Full DB schema with RLS
```

---

## Deployment

### Vercel

```bash
npm run build
vercel deploy
```

Set env vars in Vercel dashboard.

### Coolify / Docker

Build with `npm run build`, serve with Node adapter or use the included `adapter-auto`.

Add a `Dockerfile`:
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
ENV PORT=3000
EXPOSE 3000
CMD ["node", "build"]
```

---

## i18n

Strings live in `src/lib/i18n/en.json` and `sv.json`. The locale is persisted in `localStorage` and auto-detected from the browser. Toggle in the footer.

---

## Pricing model

- **Free** — members, joining groups, RSVPs
- **Pro (~$9–19/mo)** — organizers: create groups, host events, post announcements
