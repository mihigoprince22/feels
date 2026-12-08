# Feels — Café & Restaurant, Kigali

Phase-1 showcase site for **Feels** (Rugando, Kigali).
*“Where every bite and sip feels like home.”*

Next.js (App Router) + Tailwind CSS v4 + TypeScript, fully static export
(`out/`) — no backend, no ordering, ready for the Vercel free tier.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build → static site in out/
```

## Edit content (no code needed)

| What | File |
|---|---|
| Menu items, prices, descriptions, Hot/Cold & Shot/Bottle columns, Wine Menu | `data/menu.json` (prices are plain numbers; dual columns use `"columns"` + `"prices"`) |
| Printed Menu PDF (embedded & downloadable at the end of `/menu/`) | `public/menu/feels-menu-web.pdf` (fast 4 MB inline preview) & `public/menu/feels-menu.pdf` (full-resolution download) |
| Time-scheduled Day & Night intro videos (`08:00–17:59` / `18:00–07:59` Kigali) | `public/video/feels-intro-day.mp4` & `public/video/feels-intro-night.mp4` (+ `feels-intro-poster-*.jpg`) |
| Day / Night theme palette tokens | `app/globals.css` (`--bg-primary`, `--bg-surface`, `--text-primary`, `--feels-accent`, etc.) |
| Photos (swap/replace) | `public/images/…` + `data/images.ts` — see IMAGE-UPGRADE-LIST.md for the 3-step swap |
| Address, hours, phone, WhatsApp message, Instagram, map & domain | `data/site.ts` |
| Home-page "House favourites" cards | `app/page.tsx` (`highlights` array) |

## Pages

- `/` — hero, "Work, Relax, Connect", house favourites, hours & location strip
- `/menu/` — full menu from `menu.json`, sticky category nav
- `/gallery/` — all photos, lightbox
- `/about/` — the Feels story
- `/contact/` — map, address, hours, tel/WhatsApp/Instagram
- Global: sticky mobile bar (Call · WhatsApp · Directions), footer,
  Restaurant JSON-LD, sitemap.xml, robots.txt

## Deploy (your step)

```bash
npx vercel login
npx vercel --prod
```

Accept the defaults (Vercel auto-detects Next.js). After the first deploy:

1. Set the real domain in `data/site.ts` (`url`) and redeploy — this fixes
   sitemap/OG/JSON-LD URLs.
2. Re-run Lighthouse against the live URL (see VERIFICATION.md §5).
3. Answer the questions in DECISIONS.md before sharing widely.

## Before going public — read these

- **DECISIONS.md** — unverified facts (address/hours), two resolved price
  inconsistencies that need your confirmation, all placeholders.
- **VERIFICATION.md** — menu verification record, image inventory, QA results.
- **IMAGE-UPGRADE-LIST.md** — how to swap in hi-res originals post-launch.
