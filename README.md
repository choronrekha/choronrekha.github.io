# Choronrekha (চরণরেখা) storefront

Static storefront for Choronrekha Footwear. Customers browse, pick a size, fill a short checkout form,
and the order opens in WhatsApp as a pre-filled message. Payment is cash on delivery. No backend.

Built with Astro. Deployed as a static site on GitHub Pages at https://choronrekha.github.io (organization site, served at the root).

## Run it

```sh
npm install
npm run dev       # http://localhost:4321/
npm run build     # outputs dist/
npm run preview   # serves dist/
```

## Where to change things

| What | File |
|---|---|
| WhatsApp order number, Facebook, email, delivery fees, exchange days | `src/data/site.ts` |
| Products: names, prices, sizes, descriptions | `src/data/products.ts` |
| Product and brand photos | `src/data/photos.json` (Unsplash placeholders; replace with your own shoot) |
| All page copy | `src/data/copy.ts` |
| Colors, type, buttons | `src/styles/global.css` |
| Logo mark | `public/brand/mark.svg`, `public/brand/mark-paper.svg`, `public/favicon.svg` |
| Facebook cover / share image | `brand-assets/cover.html` (rendered to `brand-assets/*.png`) |

## Before going live (owners)

- Set `whatsapp` in `src/data/site.ts`. Until then, order links open WhatsApp and the customer picks the chat.
- Confirm delivery fees and days, the 7-day exchange rule, and the lines marked `TODO(owner)` in `src/data/copy.ts`.
- Replace placeholder prices and Unsplash photos with your real products.

See `docs/BUILD-SPEC.md` for the design system and rules.
