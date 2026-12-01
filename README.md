# Karim Selim, QA Engineer (portfolio)

Portfolio site built with Next.js 16 (App Router), Tailwind CSS 4, GSAP, Lenis and React Three Fiber.

Based on the MIT-licensed template [gn-digital-artist](https://github.com/8eyond-Infinite/gn-digital-artist) by Tran Hoang Anh Tu. The original license notice is kept in `LICENSE-gn-digital-artist`.

## What changed from the template

- All content replaced with Karim's QA work (`shared/data/content.ts`).
- Case study pages at `/works/[slug]`.
- Scroll performance: no 4x MSAA, device pixel ratio capped at 1.5, render loop stops in the gallery section and when the tab is hidden, no 5 MB HDR environment, no drop-shadow/blend/blur stacks on the gallery, Lenis lerp 0.12, scrubbed animations follow Lenis directly, page height cached instead of read on every scroll.
- Removed analytics, remote textures and all artwork images (the repo went from about 719 MB of assets to a few MB).

## Run

```bash
npm install
npm run dev
npm run build
```

The previous site (Next.js 12, horror/tarot theme) is on `main` and tagged `backup/main-before-gn-redesign`.
