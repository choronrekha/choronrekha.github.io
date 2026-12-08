# Choronrekha (চরণরেখা) storefront: build spec

Shared brief for everyone building this site. Read it fully before writing code or copy.

## 1. What we are building

A storefront for **চরণরেখা / Choronrekha Footwear**, a new Bangladeshi shoe brand started by a few partners.
চরণ (choron) means feet, রেখা (rekha) means line. Together: the line your steps draw.

- Audience: Bangladeshi shoppers, mostly on phones, arriving from Facebook and WhatsApp. They are used to
  cash on delivery (COD) and to confirming orders over WhatsApp.
- v1 ordering: catalog, product pages, size picker, bag (cart), checkout form. Checkout collects name,
  phone, area, address, delivery zone and opens WhatsApp with a pre-filled order message. Payment is COD.
  No backend, no accounts, no payment gateway.
- Range at launch: men's leather, sandals & chappals, women's footwear, sneakers.
- Language: English interface. Bangla appears in the wordmark and in a few deliberate headline accents.
- Photos: free-licensed Unsplash photography as placeholders until the brand shoots its own. Hotlinked
  from images.unsplash.com. No AI-generated images anywhere.
- Hosting: static site on GitHub Pages at `https://mikdad00000.github.io/choronrekha/` (base path
  `/choronrekha`). Every internal link and asset URL MUST go through the `url()` helper in `src/lib/url.ts`.

## 2. Design read

Ecommerce storefront plus brand home for a new Bangladeshi footwear label, for mobile-first local shoppers,
with a confident, well-made retail language (think a good shoe shop, not a tech startup), built on the
brand's own identity: deep navy, copper, off-white paper, kraft. Dials: VARIANCE 6, MOTION 4, DENSITY 4
(shop grids may go to 5).

### Brand identity (from the approved logo and packaging)
- Logo: a running shoe drawn in a navy outline with two copper speed stripes, above the Bangla wordmark
  চরণরেখা in heavy navy, then CHORONREKHA in wide caps, then FOOTWEAR.
- Packaging: navy shoe box with thin copper concentric contour lines in the corners, kraft bag, kraft hang
  tag, off-white stationery. The **contour lines** ("rekha") are the one decorative motif we may use, and
  sparingly (max one place per page).

### Tokens (defined in `src/styles/global.css`; never hardcode colors elsewhere)
| token | value | use |
|---|---|---|
| `--navy` | `#1B2A4A` | primary ink, primary buttons, header text, footer bg |
| `--navy-deep` | `#121D35` | hover on navy, darkest text |
| `--copper` | `#B9772F` | the ONE accent: stripes, small highlights, active states, motif lines |
| `--copper-ink` | `#8E5620` | copper when used as small text on paper (contrast safe) |
| `--paper` | `#F6F4EE` | page background (matches logo background) |
| `--paper-2` | `#EDE8DE` | secondary surface: image wells, product card backgrounds |
| `--kraft` | `#C7A57B` | rare: tags, packaging references |
| `--line` | `rgb(27 42 74 / 0.14)` | hairlines |
| `--muted` | `#5B6479` | secondary text (passes AA on paper) |

Light theme only, locked. Navy is used as a full-bleed background in at most ONE band per page plus the footer.

### Type
- Latin: **Archivo** variable (`@fontsource-variable/archivo`, axes wght + wdth). Display headlines use
  `font-stretch: 112%`-ish, weight 600-700, tight tracking. Labels/nav may use wide caps (`font-stretch: 125%`)
  echoing the logo's CHORONREKHA lettering. Body: normal width, 400, 16-17px, line-height 1.6.
- Bangla: **Anek Bangla** variable (`@fontsource-variable/anek-bangla`), weight 700-800 for the wordmark and
  Bangla headline accents. Class `.bn` sets it.
- No serif fonts. No Inter. No mono.

### Shape and surfaces
- Radius system: buttons and inputs 2px (nearly square, like a shoe box edge); images 0; pills/chips 999px only
  for size buttons is NOT allowed, size buttons are square 2px too. One system, everywhere.
- No glassmorphism, no gradients, no glows, no drop shadows except a navy-tinted shadow on the cart drawer.
- Cards: product cards are image + text with no border/box. Group with whitespace, not boxes.

### Icons
Phosphor (regular weight) through `src/components/Icon.astro` only. Never hand-draw icon SVGs. No emoji.

### Motion (MOTION 4)
CSS transitions only (`cubic-bezier(.2,.7,.2,1)`, 200-450ms). Allowed: product card hover swaps to the second
photo; buttons press `translateY(1px)`; cart drawer slides in; sections fade-up once on first view via
`data-reveal` (IntersectionObserver in `src/scripts/reveal.ts`). Everything off under `prefers-reduced-motion`.
No marquees, no parallax, no scroll-hijack, no `window.addEventListener('scroll')`.

## 3. Hard bans (any of these = rework)
- Em-dash `—` or en-dash `–` anywhere visible. Use hyphen, comma, period, colon.
- Filler words: elevate, seamless, unleash, timeless, curated, crafted with passion, journey, step into,
  effortless, redefine, discover the perfect, designed for the modern, premium quality (as a phrase).
- Fake social proof: no testimonials, no star ratings, no "trusted by", no "10,000+ happy customers",
  no invented history ("since 1985"), no invented awards or press. This brand is new; be honest.
- Fake precision or invented specs we cannot back (no "3.2mm Italian calfskin"). Materials may be described
  plainly ("full-grain leather upper, rubber sole") as placeholder product facts.
- Eyebrow labels above every section (max one per three sections), section numbers like "01 / 04",
  pills overlaid on photos, decorative dots, scroll cues, three equal feature cards, centered hero over a blob.
- Duplicate CTA intent: shopping CTA label is "Shop the collection" (hero) or "Shop {category}"; add-to-bag
  label is "Add to bag"; checkout CTA is "Place order on WhatsApp". Do not invent synonyms.
- Placeholder-as-label in forms. Labels above inputs, errors below.

## 4. Information architecture

| route | file | contents |
|---|---|---|
| `/` | `src/pages/index.astro` | home |
| `/shop` | `src/pages/shop/index.astro` | all products, filter chips by category |
| `/shop/{men,women,sandals,sneakers}` | `src/pages/shop/[category].astro` | one category |
| `/products/{slug}` | `src/pages/products/[slug].astro` | product detail |
| `/checkout` | `src/pages/checkout.astro` | order form + summary, sends to WhatsApp |
| `/our-story` | `src/pages/our-story.astro` | brand story |
| `/size-guide` | `src/pages/size-guide.astro` | EU/UK/foot-length table + how to measure |
| `/delivery-exchange` | `src/pages/delivery-exchange.astro` | delivery zones, COD, exchange policy |
| `/contact` | `src/pages/contact.astro` | WhatsApp, Facebook, email placeholders |
| 404 | `src/pages/404.astro` | short, links back to shop |

Header nav (one line on desktop): Men, Women, Sandals, Sneakers, Our Story, then a bag button with count.
Mobile: menu button opening a full-height sheet.

## 5. Data and shared code (owned by the lead; consume, do not fork)

- `src/data/site.ts`: brand name, WhatsApp number (may be empty: then links use `https://wa.me/?text=`),
  delivery fees, social links, currency formatting.
- `src/data/products.ts`: `export const products: Product[]` (see type in `src/lib/types.ts`).
- `src/data/photos.json`: `{ "products": { [slug]: Photo[] }, "brand": { hero, men, women, sandals, sneakers, story } }`
  (Photo type in `src/lib/types.ts`).
- `src/data/copy.ts`: all page copy (home, story, size guide, delivery & exchange, contact, 404, footer).
  Page code imports strings from here; do not write marketing copy inline in components.
- `src/lib/catalog.ts`: `getProducts()`, `getProduct(slug)`, `getByCategory(cat)`, `imagesFor(slug)`,
  `categories` (slug, label, blurb).
- `src/lib/url.ts`: `url(path)` base-aware link builder. `img(photo, width)` Unsplash sizing helper.
- `src/lib/format.ts`: `taka(n)` formats `৳4,450`.
- `src/scripts/cart.ts`: localStorage cart. API: `addItem({slug,size,qty})`, `removeItem(key)`,
  `setQty(key,qty)`, `getCart()`, `clearCart()`, `subscribe(fn)`, emits `cart:change` on `window`.
- Components: `BaseLayout.astro`, `Header.astro`, `Footer.astro`, `Logo.astro`, `Icon.astro`,
  `ProductCard.astro`, `Button.astro`, `CartDrawer.astro`.

## 6. Product lineup (16 products, 4 per category)

Names come from Bangladeshi rivers. Prices are placeholders in BDT for the owners to change.

| slug | name | category | what it is | color | sizes (EU) | price |
|---|---|---|---|---|---|---|
| padma-derby | Padma Derby | men | plain-toe leather derby | Dark brown | 39-45 | 4450 |
| meghna-loafer | Meghna Penny Loafer | men | leather penny loafer | Tan | 39-45 | 3950 |
| karnaphuli-chelsea | Karnaphuli Chelsea Boot | men | leather chelsea boot | Black | 39-45 | 5250 |
| surma-driver | Surma Driving Moccasin | men | suede driving moccasin | Navy | 39-45 | 3450 |
| feni-chappal | Feni Chappal | sandals | two-strap leather slide chappal | Tan | 36-45 | 1450 |
| teesta-kolhapuri | Teesta Kolhapuri | sandals | braided leather kolhapuri | Natural | 36-45 | 1850 |
| jamuna-sandal | Jamuna Strap Sandal | sandals | men's leather sandal with back strap | Brown | 39-45 | 2150 |
| rupsha-slide | Rupsha Slide | sandals | single wide-strap slide | Black | 37-45 | 1250 |
| madhumati-flat | Madhumati Ballet Flat | women | leather ballet flat | Black | 36-41 | 2250 |
| ichamati-mule | Ichamati Mule | women | low-heel leather mule | Tan | 36-41 | 2650 |
| kushiyara-heel | Kushiyara Block Heel | women | strappy block-heel sandal | Black | 36-41 | 2950 |
| gorai-sandal | Gorai Flat Sandal | women | flat strappy leather sandal | Tan | 36-41 | 1750 |
| buriganga-court | Buriganga Court | sneakers | white leather court sneaker | White | 37-45 | 3650 |
| shitalakshya-runner | Shitalakshya Runner | sneakers | lightweight knit runner | Navy | 37-45 | 3250 |
| atrai-canvas | Atrai Canvas Low | sneakers | canvas low-top | Off-white | 37-45 | 1950 |
| dhaleshwari-suede | Dhaleshwari Suede | sneakers | suede low-top sneaker | Tobacco | 37-45 | 3450 |

## 7. Ordering policy placeholders (owners to confirm; keep in `site.ts` only)
- Delivery: inside Dhaka ৳70 (1-2 days), outside Dhaka ৳130 (2-4 days). COD everywhere.
- Exchange: size exchange within 7 days of delivery if unworn and in the box. Customer pays return delivery
  unless the item is faulty.
- Order message format (WhatsApp):
  ```
  New order CR-<6 char id>
  1 x Padma Derby (EU 42) ৳4,450
  Subtotal ৳4,450
  Delivery (Inside Dhaka) ৳70
  Total ৳4,520 (cash on delivery)

  Name: ...
  Phone: ...
  Address: ..., <area>, <district>
  Note: ...
  ```
- Phone validation: Bangladeshi mobile `^(?:\+?88)?01[3-9]\d{8}$` after stripping spaces/dashes.

## 8. Voice
Plain, specific, warm, short. Talk like the shop owner, not an ad agency. Prefer facts a buyer needs
(how it fits, what it is made of, how to care for it, how delivery works). Sentences under 20 words.
Bangla accents are real Bangla, correctly spelled, and always paired with meaning nearby for English readers.

## 9. Toolchain note
Astro is pinned to 7.4.1 because this machine runs Node 22.23.1 and Astro >=7.4.2 requires Node >=22.23.4.
Open advisories for 7.4.1 (GHSA-mh32-jxcr-mh9f: attribute injection in dynamic tag names;
GHSA-r3h5-4585-7x3w: @astrojs/node image endpoint) do not apply: the site is a static build of our own data,
with no SSR, no node adapter and no user input rendered at build time. Upgrade Node (`nvm install 22`) and
then `npm i astro@latest` when convenient.
