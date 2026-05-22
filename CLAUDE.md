# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — start Next.js dev server at http://localhost:3000
- `npm run build` — production build
- `npm start` — serve the production build

There is no test, lint, or typecheck script configured.

## Architecture

Single-page Next.js 14 (pages router) + Tailwind CSS 3 app whose sole purpose is to render one A4-sized "Therapy Rate Card" suitable for printing. There is essentially one screen and one component:

- `pages/index.js` — mounts `<TherapyRateCard />` inside a full-viewport `<main>`. The light gray screen background is swapped to white via Tailwind's `print:` variants so only the card itself prints.
- `components/TherapyRateCard.jsx` — the entire card. Therapy rows are a hardcoded `therapies` array at the top of the component; pricing/totals (e.g. `Plan Total: ₹85,000`) are also hardcoded in JSX and must be edited together when rows change.
- `styles/globals.css` — Tailwind directives plus a `@media print` block that sets `@page { size: A4; margin: 0 }` and forces `print-color-adjust: exact` so background colors/images render in the printed output.

### Print-first sizing conventions

The card is intentionally laid out in physical units, not responsive units:

- Outer container is fixed at `width: 210mm; height: 297mm` (A4). Don't replace with responsive widths — printing depends on this.
- Inner padding, decorative regions, and other spacings use `mm` in inline `style`. Tailwind utilities are used for colors, typography, flex, and the `print:` variants; sizes that must survive print stay in `mm`/`px`.
- Background art is a single image at `/public/theropycard.png` (note misspelling, referenced from the component) placed as an absolutely-positioned `bg-cover` div behind a `z-10` content layer. Large blocks of the visible "card" (logo, title, features list, footer, top-right decoration) are baked into that PNG — the matching JSX is present but commented out. When editing the card you'll often be deciding between editing the PNG vs. uncommenting and using the JSX equivalents.
- The table sits at `mt-[230px]` to align with empty space left in the background image; changing the background image will likely require re-tuning that offset.

### Assets

`/public/` holds the background images and a source PDF. The README references `background.png`, `logo.png`, and `decor-top-right.png` as the intended asset names, but the component currently points at `theropycard.png`. If swapping the background, update the `backgroundImage` URL in `TherapyRateCard.jsx` rather than relying on the README's naming.
