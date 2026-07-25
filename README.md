# Kcaleb Archive

Official website for the original fictional franchise **Kcaleb** — a dark
futuristic/mythic universe about the last archivist of nine erased cities.
Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP,
and Lenis smooth scroll.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build:

```bash
npm run build
npm run start
```

## Project structure

```
app/
  layout.tsx          Root layout: fonts, metadata, JSON-LD, providers
  page.tsx             Home page (all sections)
  globals.css          Design tokens, atmosphere effects, utilities
  loading.tsx           Route loading state
  not-found.tsx          Custom 404
  sitemap.ts / robots.ts  Generated SEO files
  icon.svg                Favicon
  archive/
    page.tsx            Archive index
    [slug]/page.tsx       Individual archive article
  characters/page.tsx    Characters page
  gallery/page.tsx        Full gallery page

components/
  Hero, About, World, Powers, Timeline, Characters, Gallery,
  ArchivePreview, Quotes, Community, Nav, Footer
  SmoothScrollProvider, CustomCursor, LoadingScreen, Reveal, Rain, Particles

lib/
  data.ts              All lore/copy content — edit here to expand the world

public/images/
  kcaleb-hero.jpg       Primary artwork (used in hero, characters, gallery)
```

## Content

All lore — world entries, powers, timeline, archive articles, quotes,
character bios — lives in `lib/data.ts`. Add a new archive article by adding
an object to `archiveArticles`; the `/archive/[slug]` route picks it up
automatically via `generateStaticParams`.

## Adding more artwork

Drop additional images into `public/images/` and reference them in
`components/Gallery.tsx` (the `images` array) or `components/Characters.tsx`
for new character portraits.

## Notes

- `metadataBase` and canonical URLs in `app/layout.tsx` and `app/sitemap.ts`
  use a placeholder domain (`kcaleb-archive.example`) — replace with your
  real domain before deploying.
- Reduced-motion preferences are respected globally (see `globals.css` and
  `SmoothScrollProvider.tsx`).
- The custom cursor and rain/particle effects are disabled automatically on
  touch devices.
