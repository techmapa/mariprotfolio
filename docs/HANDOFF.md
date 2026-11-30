# Handoff notes

Everything decided while building this site, so work can continue on another computer.
Last updated: 30 Nov 2026.

## 1. Set up on a new computer

1. Install Node.js 20+ and Git.
2. `git clone https://github.com/techmapa/mariprotfolio.git` and `cd mariprotfolio`
3. `npm install` then `npm run dev` → http://localhost:5173
4. To push from the new PC as **techmapa**:
   `git remote set-url origin https://techmapa@github.com/techmapa/mariprotfolio.git`
   (the first push opens a browser sign-in; choose the techmapa account).
5. Optional, to continue with Claude Code: open the folder and say "read CLAUDE.md and docs/HANDOFF.md and continue".

Not in the repo (on the old PC only): `design-sample/` (3 early HTML mock-ups) and the temporary screenshot tools.

## 2. Current state

- Built with React 19 + Vite + TypeScript + Tailwind v4 + Motion + three.js + Lenis + Lucide.
- `npm run lint` and `npm run build` pass. Pushed to `main` on techmapa/mariprotfolio.
- Deployed with **GitHub Pages** via `.github/workflows/deploy.yml` → https://techmapa.github.io/mariprotfolio/
  (every push to `main` redeploys; the build uses `BASE_PATH=/mariprotfolio/`, and images go through `withBase()` in `src/lib/asset.ts`).
- No custom domain yet. Link-preview image `public/images/og-image.jpg` is a capture of the hero.
- Local testing of the Pages build on Windows Git Bash needs `MSYS_NO_PATHCONV=1 BASE_PATH=/mariprotfolio/ npm run build`
  (otherwise Git Bash turns `/mariprotfolio/` into a Windows path).

### Sections (in order)
Hero → About → Services → Skills → Projects → Creative portfolio → Journey (experience + process) → Contact → Footer.

## 3. Decisions log (newest wins)

**Design**
- Chosen look: the "Glow" sample: centered heavy headline, glowing 3D shape, soft cursor glow, bento cards.
  (Earlier options rejected: plain minimal sample, bento-only sample, the AI Studio zip style.)
- Accent switch in the menu: **Silver (default)** and **Violet**. Switching spreads the new colour in a circle from the button (View Transitions).
- Fonts: Bricolage Grotesque (headings), Plus Jakarta Sans (text), JetBrains Mono (labels).
- Removed the scrolling tools strip under the hero.
- Animations: 3D shape floats, spins, morphs, leans to the mouse, accent lights orbit it; labels float; Lenis smooth scrolling; cards rise in on scroll. `ALWAYS_ANIMATE = true` because the owner's Windows has "Animation effects" off.
- WhatsApp buttons use the real WhatsApp logo (Simple Icons, CC0) in `src/components/ui/WhatsAppIcon.tsx`.
- "Required service" uses a custom themed dropdown (`src/components/ui/Select.tsx`), grouped like the Services section.

**Content**
- Text kept minimal on purpose (owner: "no blah blah, HR won't read it all").
- Education: **B.E Computer Science and Engineering, Sardar Raja College, 2026**. (The AI Studio zip wrongly said B.Tech AI & DS.)
- Internship (Brassy Technology) **removed** at the owner's request.
- Location: **Tenkasi, Tamil Nadu**.
- Contact: WhatsApp 919159185390 (+91 91591 85390), marivj36@gmail.com, Instagram @levito.tech, LinkedIn linkedin.com/in/mariselvam-p-5768213a3.
- Contact heading says "Have a project or role in mind?" (works for clients and HR).
- **No prices** anywhere (portfolio is also for job search). Services show "See work →" instead of "Get a Quote":
  websites → Projects section; Desktop Apps & CRM → CRM pop-up; Digital Marketing, Real Estate, Graphic Design → Senthil Kumar pop-up;
  Video Editing / AI Video → gallery "Video Editing" filter.

**Projects** (even 2-column grid; "View project" opens a pop-up with images + "What I built")
| Project | Status | Notes |
|---|---|---|
| Grow Capital MSCS | Live | growcapitalmscs.com. Next.js + Supabase. Property platform + big CRM. 8 images incl. 5 CRM screens (client name on dashboard blurred, borrower table cropped off Reports). |
| Mapa RenewX | Live | maparenewx.com. Solar website + CRM. Next.js. |
| Law Mapa | Live | lawmapa.com. Legal services. Screenshots taken with the Bar Council pop-up hidden locally (nothing was accepted). |
| Mapa Holidays | Live | mapaholidays.in. Travel agency. |
| Levito Tech CRM | In development | Owner's own Electron/React/SQLite billing app (folder `D:\CRM\Tea Backup` on old PC). Features confirmed as built. Screens show test data only. |
| Senthil Kumar Realtor | Content | **Confirmed result**: grew Instagram 0 → 3,003 followers, 239.4K views in 30 days, 45 posts. |
| Kanthan Travels | Earlier work | No longer online. Owner's screenshots. |
| Marri Edits | Earlier work | No longer online. Owner's earlier WordPress/Elementor brand site. Footer door number blurred. |

**Creative gallery**
- 3 Instagram reels from @levito.tech play inside the site via Instagram's embed (+ "Watch on Instagram" link):
  DMP8JxtSZ5B (client website launch), DNBBnkPSucs (website platforms, Tanglish), DNTBivdSjJb (domain & hosting, Tanglish).
- 2 Senthil Kumar reel covers (cut from a phone screenshot, low resolution).
- Placeholder tiles removed; empty filter tabs hide automatically.

**Privacy choices already made**
- Profile photo cropped so the bike number plate is not visible.
- Third-party data blurred or cropped in all CRM screenshots. Avoided Clients/Leads/Loan Applications lists.

## 4. Open items (to do next)

- [ ] **Custom domain** (optional): add in Settings → Pages, set `BASE_PATH` to `/` in the workflow, update the address in `index.html`, `public/robots.txt`, `public/sitemap.xml`.
- [x] Link preview image `public/images/og-image.jpg` (hero capture; replace with a designed one if wanted).
- [x] Deployed on GitHub Pages (Vercel / Netlify / Hostinger still possible, see README).
- [ ] **More creative work**: posters, Instagram posts, thumbnails, designs (gallery tabs appear automatically when items exist).
- [ ] **Original 1080 × 1920 realtor reel covers** to replace the low-res crops.
- [ ] Reel cover typo on Instagram: "**DOAMAIN** HOSTING".
- [ ] Marri Edits testimonial image: confirm it is a real review (it looked like theme sample text: "Senthil Kumar · SUPER MARKET").
- [ ] Ask Grow Capital if they are fine showing their CRM screens and loan totals (₹50.00L).
- [ ] CRM screenshots are 800 px wide (preview-pane limit); recapture sharper if possible.
- [ ] Offered, not yet answered: floating green WhatsApp button; "Open to full-time roles" badge + "Download CV" button (needs CV PDF).
- [ ] **Levito Tech CRM (separate project)**: the license secret is in front-end code, so anyone can generate keys. Move the check to the main/Electron process before selling.

## 5. How the screenshots were made (if more are needed)

- Live sites: headless Microsoft Edge driven by `puppeteer-core`, full-page + mobile (390 px) captures, cut into 1440 × 900 sections.
- Converted with `sharp` to WebP at 1280 px wide, quality ~80.
- These tools were installed in a temporary folder, not in this repo. On a new PC: `npm i puppeteer-core sharp` in any scratch folder.
- Never type passwords for logged-in areas; the owner signs in himself, then only view-only pages are captured and checked for personal data.
