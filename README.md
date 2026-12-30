# Tetev Coming Soon — Landing Website

React 19 + TypeScript + Vite 6 pre-launch website for **Tetev Lockers** (Nalbandyan 19, Yerevan), refactored from the single-file prototype with extracted static assets, bundled Three.js 3D suitcase hero, full `en` / `hy` / `ru` i18n, SEO metadata, and Vercel SPA routing.

## Tech Stack
- **Core:** React 19, TypeScript 5.8, Vite 6, React Router v7
- **3D Hero:** Three.js (`GLTFLoader` + `MeshoptDecoder` + `RoomEnvironment`) with 2D interactive parallax fallback
- **i18n:** English (`en`), Armenian (`hy`), Russian (`ru`) with `?lang=` support and `localStorage` persistence
- **Deployment:** Vercel (`vercel.json` SPA rewrites + immutable `/assets/*` caching)

## Routes (Coming Soon Mode)
- `/` — Home (Coming Soon hero, 4 steps, locker sizes, features, location, FAQ preview)
- `/about` — About Tetev
- `/safety` — Safety & Security
- `/faq` & `/faq/:category` — Searchable FAQ with category filters
- `/terms` — Terms & Conditions with sticky Table of Contents
- Closed pre-launch paths (`/pricing`, `/book/*`, `/checkout`, `/confirmed`, `/account/*`) automatically redirect to `/`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment

```bash
npm run typecheck
npm run build
```

Import `AndranikGevorgyan/Tetev-Coming-Soon` in Vercel (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`). `vercel.json` handles all clean URL rewrites automatically.
