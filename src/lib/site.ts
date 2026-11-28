// ─────────────────────────────────────────────────────────────
// Jojo's Fashion: all editable site content lives in this file.
// Values marked TODO are placeholders; swap in the real details.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Jojo's Fashion",
  // The big hero title is split over two lines.
  heroLines: ["JOJO'S", "FASHION"],
  monogram: "J",
  tagline: "Designed by Jojo. Made to fit you.",
  description:
    "Jojo's Fashion is a designer label creating considered, made-to-fit pieces. Shop the collection, find your size, or book a fitting at the studio.",
  currency: "NGN", // TODO: confirm currency
  locale: "en-NG",

  // TODO: replace with the real studio details
  address: {
    studio: "Jojo's Fashion Studio",
    line1: "Studio address line 1",
    line2: "City, State",
    mapsUrl: "https://maps.google.com/?q=Jojo%27s+Fashion",
  },
  hours: [
    { days: "Monday – Friday", time: "10:00 – 19:00" },
    { days: "Saturday", time: "11:00 – 18:00" },
    { days: "Sunday", time: "By appointment" },
  ],
  phone: "+234 000 000 0000", // TODO
  whatsapp: "2340000000000", // TODO: international format, digits only
  instagram: "https://www.instagram.com/", // TODO
  tiktok: "https://www.tiktok.com/", // TODO
};

export const telHref = `tel:${site.phone.replace(/\s/g, "")}`;
export const whatsappHref = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export function formatPrice(amount: number) {
  return new Intl.NumberFormat(site.locale, {
    style: "currency",
    currency: site.currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

// ── Images ───────────────────────────────────────────────────
// Drop photos into /public/images and update the paths here.
// Portrait (3:4), at least 1600px tall, works best.
export const images = {
  // Hero slideshow: each slide shows two photos side by side on desktop.
  heroSlides: [
    ["/images/hero-1.svg", "/images/hero-2.svg"],
    ["/images/hero-3.svg", "/images/hero-4.svg"],
    ["/images/hero-5.svg", "/images/hero-6.svg"],
    ["/images/hero-7.svg", "/images/hero-8.svg"],
  ] as [string, string][],
  fit: ["/images/fit-1.svg", "/images/fit-2.svg", "/images/fit-3.svg"],
  jojo: "/images/jojo-portrait.svg",
  studio: "/images/studio.svg",
  collabPartner: "/images/collab-1.svg",
  collabSponsor: "/images/collab-2.svg",
};

// ── Shop ─────────────────────────────────────────────────────
export const categories = [
  { slug: "dresses", label: "Dresses" },
  { slug: "tops", label: "Tops & Shirts" },
  { slug: "sets", label: "Two-Piece Sets" },
  { slug: "bottoms", label: "Skirts & Trousers" },
  { slug: "outerwear", label: "Outerwear" },
  { slug: "accessories", label: "Accessories" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  description: string;
  details: string[];
  images: string[];
  sizes: string[];
  featured?: boolean;
};

const img = (slug: string) => [`/images/product-${slug}.svg`];
const SIZES = ["XS", "S", "M", "L", "XL"];

// TODO: replace with Jojo's real pieces and prices
export const products: Product[] = [
  {
    slug: "linen-wrap-dress",
    name: "Linen Wrap Dress",
    price: 65000,
    category: "dresses",
    description: "A breathable linen dress with a tie waist and a soft, fluid drape.",
    details: ["100% linen", "Adjustable wrap tie", "Midi length"],
    images: img("linen-wrap-dress"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "silk-button-shirt",
    name: "Silk Button Shirt",
    price: 52000,
    category: "tops",
    description: "A relaxed silk-touch shirt with a clean collar and dropped shoulders.",
    details: ["Silk-touch satin", "Mother-of-pearl buttons", "Relaxed fit"],
    images: img("silk-button-shirt"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "tailored-wide-trousers",
    name: "Tailored Wide Trousers",
    price: 48000,
    category: "bottoms",
    description: "High-rise trousers with a sharp front crease and a wide, flowing leg.",
    details: ["Suiting blend", "Side pockets", "Full length"],
    images: img("tailored-wide-trousers"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "cropped-boxy-jacket",
    name: "Cropped Boxy Jacket",
    price: 85000,
    category: "outerwear",
    description: "A structured cropped jacket with a boxy shape and a hidden placket.",
    details: ["Textured weave", "Fully lined", "Cropped at the waist"],
    images: img("cropped-boxy-jacket"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "pleated-midi-skirt",
    name: "Pleated Midi Skirt",
    price: 45000,
    category: "bottoms",
    description: "Knife pleats that move with you, on a comfortable fitted waistband.",
    details: ["Pressed pleats", "Concealed zip", "Midi length"],
    images: img("pleated-midi-skirt"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "two-piece-lounge-set",
    name: "Two-Piece Lounge Set",
    price: 70000,
    category: "sets",
    description: "A matching top and trouser set, easy enough for home and sharp enough for out.",
    details: ["Soft crepe", "Elasticated waist", "Sold as a set"],
    images: img("two-piece-lounge-set"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "oversized-kaftan",
    name: "Oversized Kaftan",
    price: 58000,
    category: "dresses",
    description: "A generous, floor-grazing kaftan with a split neckline and wide sleeves.",
    details: ["Lightweight cotton", "One size fits most", "Floor length"],
    images: img("oversized-kaftan"),
    sizes: ["One Size"],
    featured: true,
  },
  {
    slug: "leather-mini-bag",
    name: "Leather Mini Bag",
    price: 40000,
    category: "accessories",
    description: "A compact structured bag with a detachable strap and gold hardware.",
    details: ["Genuine leather", "Detachable strap", "Magnetic closure"],
    images: img("leather-mini-bag"),
    sizes: ["One Size"],
    featured: true,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

// Lookbook: reuses hero and product shots by default. Add more freely.
export const lookbook: { src: string; caption: string }[] = [
  ...images.heroSlides.flat().map((src, i) => ({ src, caption: `Look ${i + 1}` })),
  ...products.map((p) => ({ src: p.images[0], caption: p.name })),
];
