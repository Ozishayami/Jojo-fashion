# Jojo's Fashion

Website for the fashion designer **Jojo's Fashion**, built with Next.js 16 + Tailwind CSS 4.
Ready to deploy on Vercel with no extra configuration.

## Pages
- `/` Home: hero slideshow, featured pieces, "Made to fit" scroll story, about Jojo, contact
- `/shop` and `/shop?category=…` Shop with category filters
- `/shop/[slug]` Product page with size picker, optional custom measurements, add to cart
- `/cart` Cart. Orders are sent to Jojo on **WhatsApp** (no payment provider yet)
- `/lookbook` Drag/scroll gallery
- `/measurements` How to measure + size chart (inches/cm)
- `/visit-us` Studio address, hours, contact
- `/collaborations` Partner / sponsor enquiries

## Editing content
Everything editable is in **`src/lib/site.ts`**: brand name, address, phone, WhatsApp number,
socials, currency, products (names, prices, descriptions, sizes), and image paths.
Search for `TODO` to find the placeholders.

## Photos
Placeholder images live in `public/images/`. Replace them with real photos
(portrait 3:4, JPG, at least 1600px tall), then update the paths in `src/lib/site.ts`
(for example `/images/hero-1.svg` → `/images/hero-1.jpg`).

| Slot | Files | Count |
|---|---|---|
| Hero slideshow (2 per slide) | `hero-1` … `hero-8` | 8 |
| Products (1+ each; add more angles to `images: [...]`) | `product-<slug>` | 8 |
| "Made to fit" full-screen steps | `fit-1` … `fit-3` | 3 |
| Designer portrait | `jojo-portrait` | 1 |
| Studio / Visit Us | `studio` | 1 |
| Collaborations | `collab-1`, `collab-2` | 2 |

The lookbook reuses hero + product photos automatically; extra looks can be added to `lookbook` in `site.ts`.

## Develop
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```
