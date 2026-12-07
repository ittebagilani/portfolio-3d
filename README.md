# Itteba Gilani, portfolio

A scroll-driven, animated 3D portfolio. Plan: [Portfolio Website Plan](https://claude.ai/artifact/WKG1Xwuzt1VCG8EfiJ8TAY).

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS · Motion · GSAP + ScrollTrigger · Lenis · React Three Fiber + drei

## Run it

```bash
npm install
npm run dev
```

## Where things live

- `content/` projects, career and site copy. Adding a project is a content change.
- `components/sections/` one file per home-page section, in scroll order.
- `components/providers/SmoothScroll.tsx` the single Lenis instance, driven by GSAP's ticker.
- `lib/` GSAP registration and the reduced-motion hook.

Project images are placeholders from picsum.photos (Unsplash photos). Replace `cover` and `gallery` in `content/projects.ts` with files in `public/images/`.

## Build phases

1. **Foundation** (this): setup, content, Lenis + GSAP sync, every section as static layout.
2. Core motion: preloader, hero reveal, word-by-word intro, hover previews, card stack scrub, footer reveal.
3. 3D: fixed canvas, glass hero object, scroll-driven hero, image shader hovers.
4. Journeys: zoom gallery scrub, pinned career timeline, velocity marquee, page transitions, menu, cursor.
5. Hardening: reduced motion, mobile variants, performance, accessibility, SEO.
