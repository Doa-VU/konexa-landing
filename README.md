# Konexa Landing (`konexa.space`)

Public marketing site for Konexa soft launch. Separate from the Expo app in `../konexa`.

## Stack

- TanStack Start + React + Vite + Tailwind
- Nitro (Vercel preset auto-detected on deploy)

## Commands

```bash
npm install
npm run dev
npm run build
```

## Deploy

```bash
npx vercel
npx vercel --prod
```

Framework preset: **TanStack Start**. Build: `npm run build`.

See [docs/DOMAIN_ARCHITECTURE.md](./docs/DOMAIN_ARCHITECTURE.md).

## Waitlist

Form posts to Supabase Edge Function `waitlist-join` (public, honeypot + IP rate limit).
Requires `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY` (or `SUPABASE_*`) in the deploy env.

Admin invites from the Expo app (`/admin/waitlist`) create one-time `KX-` codes and email
`https://app.konexa.space/join?code=…`.
