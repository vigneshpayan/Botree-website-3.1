# Botree website, Version 2 (outcome-led homepage)

Next.js 15 · React 19 · Tailwind CSS v4 · Motion · GSAP ScrollTrigger

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
npm run lint       # type-check
```

## Design language
- Editorial layout (inspired by baseten.co, adapted to the V1 system): rounded white shells on the V1 canvas, 14px buttons with an arrow orb, `[ LABEL ]` mono eyebrows, large medium-weight headlines.
- Version 1 palette and type: ink `#0B0712`, violet `#7E00CC`, purple `#7209B7` / `#8B2BE2`, lilac `#B794F6`, magenta `#F72282`, canvas `#F5F4F0`; Geist + Geist Mono. Tokens live in `app/globals.css`.
- Isometric illustrations are drawn in code by `components/viz/Iso.tsx` (boxes, tiered blocks, line-grid floors, fitted face labels via `IsoLabel`, floor paths).

## Structure
- `app/page.tsx`: section order
- `components/sections/*`: one file per section
- `content/site.ts`: **all copy and data**
- `public/logos`, `public/certs`, `public/botree-logo.svg`: V1 assets
- `lib/analytics.ts`: `track()` pushes to `window.dataLayer`
- `app/api/demo/route.ts`: demo form endpoint (stub, connect the CRM here)

See `CONTENT_REVIEW.md` before publishing.
