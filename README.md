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
Real photos live in `public/images/photos/` and are listed in `photoLibrary` in
`src/lib/site.ts`. To add one, drop a JPG (portrait, at least 1600px tall) in that
folder and add its name to `photoLibrary`; it then appears in the lookbook too.

| Slot | Where it's set in `site.ts` | Count |
|---|---|---|
| Hero slideshow (pairs: stacked on mobile, side by side on desktop) | `images.heroSlides` ✅ photos | 4 pairs |
| "Made to fit" full-screen steps (home page) | `images.fit` ✅ photos | 3 |
| Lookbook (30 slots, cycles `photoLibrary` until there are 30 photos) | `lookbook` ✅ photos | 30 |
| Products (1+ each; add more angles to `images: [...]`) | `product-<slug>.svg` placeholders | 8 |
| Designer portrait | `jojo-portrait.svg` placeholder | 1 |
| Studio / Visit Us | `studio.svg` placeholder | 1 |
| Collaborations | `collab-1.svg`, `collab-2.svg` placeholders | 2 |

## Develop
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Measurement definitions (labels, how-to text, tips, which pieces need which measurements) live in `src/lib/measurements.ts`.
