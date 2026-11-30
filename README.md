# Mariselvam P · Levito Tech portfolio

Personal portfolio site: React + Vite + TypeScript + Tailwind CSS, with Motion for light animation,
Three.js for the hero shape and Lucide icons.

## Run it on your computer

Needs Node.js 20 or newer.

```bash
npm install
npm run dev      # opens on http://localhost:5173
npm run build    # production build into dist/
npm run preview  # check the production build locally
npm run lint     # type-check
```

## Where to edit things

All text lives in `src/data/`. Components only read from these files.

| File | What it controls |
|---|---|
| `src/data/profile.ts` | Name, headline, intro, about text, education, internship, city, contact details |
| `src/data/services.ts` | The 9 services and where each "See work" button goes (`work`); no prices shown, but setting `price` on a service turns it into a fixed-price card with a WhatsApp button |
| `src/data/skills.ts` | Skill groups |
| `src/data/projects.ts` | Featured projects |
| `src/data/creative.ts` | Creative portfolio items and filter categories |
| `src/data/journey.ts` | Experience & education timeline, work process steps |
| `src/data/navigation.ts` | Menu links |

The accent colour switch (Silver default, Violet option) is in the navbar. Colours are in `src/index.css`.

## Placeholders to fill before going live

Anything written as `{{LIKE_THIS}}` shows on the site as a dashed chip until you replace it.

| Placeholder | File | Example |
|---|---|---|
| `{{SITE_URL}}` | `index.html`, `public/robots.txt`, `public/sitemap.xml` | `https://yourdomain.com` |

Contact details (WhatsApp, email, LinkedIn, city) are set in `src/data/profile.ts`.

## Images and videos to add

Use WebP for images (smaller files). If a file is missing, the site shows a labelled placeholder, never a broken image.

| Path | What | Size |
|---|---|---|
| `public/images/og-image.jpg` | Link preview image for WhatsApp/Instagram/LinkedIn shares | 1200 × 630 |
| `public/images/projects/levito-crm.webp` | Levito Tech CRM screenshot | 1280 × 640 |
| `public/images/creative/*.webp` | Gallery images and video cover frames (names listed in `src/data/creative.ts`) | see `size` in that file |
| `public/videos/*.mp4` | Gallery videos (H.264 MP4, keep under ~8 MB each) | 1080 × 1920 or 1920 × 1080 |

Already added: profile photo, Senthil Kumar Realtor reel covers (cut from an Instagram screenshot, so low resolution; replace with the original 1080 × 1920 files when you can), and screenshots for Grow Capital MSCS, Mapa RenewX, Law Mapa, Mapa Holidays, Kanthan Travels and Marri Edits.

To convert to WebP you can use https://squoosh.app or `npx @squoosh/cli --webp auto image.jpg`.

## Deploy

**Live on GitHub Pages:** https://techmapa.github.io/mariprotfolio/

Every push to `main` rebuilds and publishes the site automatically (`.github/workflows/deploy.yml`).
One-time setup (already needed once): repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Progress and errors: the repo's **Actions** tab.

Custom domain later: add it in Settings → Pages, change `BASE_PATH` in the workflow to `/`,
and update the site address in `index.html`, `public/robots.txt` and `public/sitemap.xml`.

Other hosts (build command `npm run build`, output folder `dist`):

- **Vercel:** import the project from GitHub at vercel.com → it detects Vite → Deploy. Add your domain in Project → Settings → Domains.
- **Netlify:** "Add new site" → import from GitHub, build command `npm run build`, publish directory `dist`. Or drag the `dist` folder onto app.netlify.com/drop.
- **Hostinger (shared hosting):** run `npm run build`, then upload everything inside `dist/` to `public_html` with the File Manager or FTP.

## SEO checklist

- Replace `{{SITE_URL}}` so the canonical link, Open Graph tags and sitemap point to your domain.
- Add `public/images/og-image.jpg` so shared links show a preview card.
- Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.
- Create a Google Business Profile for Levito Tech with your city. It matters most for "website developer in Tamil Nadu" searches.
- Link the site from your Instagram bio (@levito.tech) and LinkedIn.
- Keep image files small (WebP, under ~200 KB each) so the page loads fast on mobile data.

## Continuing work

See `docs/HANDOFF.md` for all decisions, the current state and open items, and `CLAUDE.md` for project rules.
