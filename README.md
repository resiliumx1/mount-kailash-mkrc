# Mount Kailash: four redesign directions (previews)

Four complete rebuilds of mountkailashslu.com's public site, one per design direction.
The Supabase backend is unchanged: every page reads the live catalogue (with a snapshot fallback).
Admin is not included; it stays on the current Lovable site.

- `apps/a-fire-forest`: A, Fire and forest
- `apps/b-apothecary`: B, Colour-coded apothecary
- `apps/c-gathering`: C, The gathering
- `apps/d-herbarium`: D, Living herbarium
- `shared/`: data hooks (`lib/data.ts`), cart and currency (`lib/store.tsx`), business facts (`lib/site.ts`), photos (`public/media`), DB snapshots (`data/`)
- `docs/content/`: page-by-page content extracted from the current site; `docs/mockups/`: the approved direction mockups

Preview mode: forms, payments and bookings do not write to production.

Run one: `npm install` at the root, then `npm run dev -w apps/a-fire-forest`.
