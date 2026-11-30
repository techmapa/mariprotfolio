# CLAUDE.md: Mariselvam P portfolio (Levito Tech)

Read `docs/HANDOFF.md` first: it has every decision made so far, the current state and the open items.
`docs/BRIEF.md` is the original brief. Where they differ, **HANDOFF.md wins** (later decisions by the owner).

## Owner rules (always follow)
- Never invent personal details, clients, results, stats, testimonials or achievements. Only use what the owner confirmed.
- No skill percentages. Position him as **Digital Developer & Creative Professional**, not "senior/expert".
- Keep text **short and direct**: HR and clients skim. One line per idea.
- No prices on the site (it is also used for job search). `price` support still exists in `src/data/services.ts`.
- Never publish personal data of third parties: blur client names, borrowers, phone numbers, addresses; crop number plates.
- Real images only. Missing image → `Media` shows a labelled placeholder automatically.
- Animations play for everyone (`ALWAYS_ANIMATE = true` in `src/lib/motion.ts`); the owner's Windows has "reduce motion" on.
- Commit/push only when asked. Remote pushes as the **techmapa** GitHub account.

## Commands
```bash
npm install
npm run dev     # http://localhost:5173  (port 3000 is used by his Levito Tech CRM)
npm run lint    # tsc --noEmit
npm run build   # must pass with zero errors before any push
```

## Where things live
- All content: `src/data/*.ts` (profile, services, skills, projects, creative, journey, navigation). Components only read from these.
- Styles and design tokens: `src/index.css` (Tailwind v4 + component classes). Accent = `--accent-rgb`, switched by `data-accent` on `<html>`.
- Accent toggle + circle reveal: `src/lib/accent.tsx`. WhatsApp links: `src/lib/whatsapp.ts`.
- 3D hero shape: `src/components/Centerpiece.tsx` (three.js, lazy-loaded).
- Smooth scroll (Lenis): `src/hooks/useSmoothScroll.ts`. Scroll reveal: `src/hooks/useScrollReveal.ts`.
- Project pop-up: `src/components/ProjectModal.tsx`. Gallery pop-up (incl. Instagram embeds): `src/components/Lightbox.tsx`.
- Images: `public/images/projects/`, `public/images/creative/`, `public/images/profile.webp`. Use WebP, ~1280px wide.
