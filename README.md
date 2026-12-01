# Jojo's Fashion

Website for **Jojo's Fashion**, a womenswear label specialising in tailored suits. Built with Next.js 16 + Tailwind CSS 4.
Ready to deploy on Vercel with no extra configuration.

## Pages
- `/` Home: hero slideshow, featured pieces, "Made to fit" scroll story, about Jojo, contact
- `/shop` and `/shop?category=…` Shop with category filters
- `/shop/[slug]` Product page with UK size picker or **made-to-measure** (asks only the measurements that piece needs, pre-filled from saved measurements)
- `/cart` Cart. Orders are sent to Jojo on **WhatsApp** (no payment provider yet)
- `/lookbook` Endless photo wall: 30 photos in staggered columns that repeat in every direction (drag, swipe, scroll or arrow keys)
- `/measurements` Step-by-step guide to measuring yourself for a suit (numbered diagram, 12 measurements with tips), a worksheet that saves measurements or sends them on WhatsApp, and a UK size chart
- `/visit-us` Studio address, hours, contact
- `/collaborations` Partner / sponsor enquiries

## Editing content
Everything editable is in **`src/lib/site.ts`**: brand name, address, phone, WhatsApp number,
socials, currency, products, hero photos (names, prices, descriptions, sizes), and image paths.
Search for `TODO` to find the placeholders.

## Photos
Placeholder images live in `public/images/`. Replace them with real photos
(portrait 3:4, JPG, at least 1600px tall), then update the paths in `src/lib/site.ts`
(for example `/images/hero-1.svg` → `/images/hero-1.jpg`).

| Slot | Files | Count |
|---|---|---|
| Hero slideshow (2 per slide on desktop, 1 per slide on mobile) | `hero-1.jpg` … `hero-8.jpg` ✅ added | 8 |
| Products (1+ each; add more angles to `images: [...]`) | `product-<slug>` | 8 |
| "Made to fit" full-screen steps | `fit-1` … `fit-3` | 3 |
| Designer portrait | `jojo-portrait` | 1 |
| Studio / Visit Us | `studio` | 1 |
| Collaborations | `collab-1`, `collab-2` | 2 |

The lookbook has its own 30 slots: `public/images/lookbook-01.svg` … `lookbook-30.svg` (replace with photos and update the paths in `lookbook` in `site.ts`).

## Develop
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Measurement definitions (labels, how-to text, tips, which pieces need which measurements) live in `src/lib/measurements.ts`.
