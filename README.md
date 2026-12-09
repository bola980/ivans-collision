# Ivan's Collision Center: Mobile Demo

Production-grade, dark-luxury, mobile-first website demo for **Ivan's Collision Center** (332 Irving St, Framingham, MA 01702).

Built with Next.js 16 + Tailwind CSS 4 + Framer Motion. Static export (`output: "export"`).

## Highlights
- Dark-luxury automotive aesthetic (Obsidian `#09090B`, Carbon `#131316`, Crimson `#DC2626`)
- Plus Jakarta Sans display + Inter body (self-hosted via `next/font/google`, zero external font requests)
- Interactive 3-step Photo Estimate Wizard (vehicle + damage zones → claim + photo upload → contact + instant confirmation)
- All photography self-hosted in `public/images/` (verified paint-booth and detailing shots)
- Sticky mobile header + sticky bottom action bar (Call Shop / Photo Estimate)
- Real business data only: 4.9★ Google (126+ reviews), BBB A+ (0 complaints), (508) 251-2302

## Run
```bash
npm install
npm run build   # static export to out/
npm start       # serve out/ locally
```

## Deploy
Static export: deploy `out/` to any static host, or connect the repo to Vercel (auto-deploys on push).

> Demo only: built for Ivan's Collision Center as a B2B preview. Not affiliated with the business.
