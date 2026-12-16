# Brickface.com — redesign

Next.js (App Router) site for Garden State Brickface & Siding. The layout follows serhant.com (Montserrat, floating pill header, centred video hero, rounded panels); the copy, navigation and logo come from brickface.com.

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (what Vercel runs)
```

## Deploy to Vercel
Push to a Git repo and import it in Vercel (framework preset: Next.js, no settings needed), or run `npx vercel` in this folder.

## Hero video
Files in `public/media/hero/`:
- `hero.webm` (VP9) and `hero.mp4` (H.264 fallback): what the page plays. 1080p, 24fps, no audio.
- `hero_poster.jpg`: shown while the video loads.
- `hero_dec_16.webm`: master for the current reel (36 MB, not used by the page).
- `hero_dec_15.webm` / `hero_dec_15.mp4`: the previous reel.

`npm run hero` re-encodes `hero.webm` + `hero.mp4` from `hero_dec_16.webm`
(or pass another file: `bash scripts/optimize-hero.sh my_new_reel.webm`).
`npm run hero:from-clips` rebuilds a reel from the raw clips in `media/hero/*.mp4` instead
(note: that overwrites `hero.webm` / `hero.mp4`).

## Structure
- `lib/site.ts` — nav, phone, contact info (taken from brickface.com)
- `components/Header.tsx` — pill header, dropdowns, full-screen menu
- `components/Hero.tsx` — video hero, service tabs, quote bar
- `app/globals.css` — design tokens + styles
- `reference/serhant/` — serhant.com home page, one screenshot per scroll (1440×900)
