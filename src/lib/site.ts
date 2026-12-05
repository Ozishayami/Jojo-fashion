import type { FitType } from "./measurements";

// ─────────────────────────────────────────────────────────────
// Jojo's Fashion: all editable site content lives in this file.
// Values marked TODO are placeholders; swap in the real details.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Jojo's Fashion",
  // The big hero title is split over two lines.
  heroLines: ["JOJO'S", "FASHION"],
  monogram: "J",
  tagline: "Tailored suits for women, cut to your measure.",
  description:
    "Jojo's Fashion is a womenswear label specialising in tailored suits. Shop the collection, send your measurements for a made-to-measure fit, or book a fitting at the studio.",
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

// Bar above the home hero. Change `id` for each new drop so visitors who
// closed the previous one see it again. Set `enabled: false` to hide it.
export const announcement = {
  enabled: true,
  id: "drop-1",
  text: "Discover the",
  linkText: "New Drop",
  href: "/shop",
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
const photo = (name: string) => `/images/photos/${name}.jpg`;

// Every photo in /public/images/photos, used to fill the lookbook.
export const photoLibrary = [
  "red-tweed-smile",
  "navy-suit-seated",
  "pinstripe-pinafore",
  "red-tweed-full",
  "pink-skirt-suit",
  "grey-tweed-dress",
  "red-skirt-suit",
  "grey-tweed-detail",
].map(photo);
// Drop photos into /public/images and update the paths here.
// Portrait (3:4), at least 1600px tall, works best.
export const images = {
  // Hero slideshow: two photos side by side per slide on desktop;
  // on phones every photo gets its own full-screen slide.
  heroSlides: [
    [photo("red-tweed-smile"), photo("navy-suit-seated")],
    [photo("pinstripe-pinafore"), photo("grey-tweed-dress")],
    [photo("pink-skirt-suit"), photo("red-skirt-suit")],
    [photo("red-tweed-full"), photo("grey-tweed-detail")],
  ] as [string, string][],
  // "Made to fit" steps: measure yourself / made to measure / visit for a fitting
  fit: [photo("red-tweed-full"), photo("pinstripe-pinafore"), photo("navy-suit-seated")],
  jojo: "/images/jojo-portrait.svg",
  studio: "/images/studio.svg",
  collabPartner: "/images/collab-1.svg",
  collabSponsor: "/images/collab-2.svg",
};

// ── Shop ─────────────────────────────────────────────────────
export const categories = [
  { slug: "trouser-suits", label: "Trouser Suits" },
  { slug: "skirt-suits", label: "Skirt Suits" },
  { slug: "blazers", label: "Blazers" },
  { slug: "trousers", label: "Trousers" },
  { slug: "skirts", label: "Skirts" },
  { slug: "waistcoats", label: "Waistcoats" },
] as const;

export type CategorySlug = (typeof categories)[number]["slug"];

export type Product = {
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  /** Which measurements the made-to-measure form asks for. */
  fit: FitType;
  description: string;
  details: string[];
  images: string[];
  sizes: string[];
  featured?: boolean;
};

const img = (slug: string) => [`/images/product-${slug}.svg`];
// UK women's sizing. TODO: confirm the size range Jojo offers.
const SIZES = ["UK 6", "UK 8", "UK 10", "UK 12", "UK 14", "UK 16", "UK 18", "UK 20"];

// TODO: replace with Jojo's real pieces and prices
export const products: Product[] = [
  {
    slug: "classic-trouser-suit",
    name: "Classic Two-Piece Trouser Suit",
    price: 185000,
    category: "trouser-suits",
    fit: "suit",
    description: "A single-breasted jacket with a nipped waist, paired with high-rise straight-leg trousers.",
    details: ["Wool-blend suiting", "Fully lined jacket", "Single-button closure", "Sold as a set"],
    images: img("classic-trouser-suit"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "double-breasted-suit",
    name: "Double-Breasted Power Suit",
    price: 210000,
    category: "trouser-suits",
    fit: "suit",
    description: "Strong shoulders, peak lapels and wide-leg trousers: a suit made to be noticed.",
    details: ["Structured shoulders", "Peak lapels", "Wide-leg trousers with pressed crease", "Sold as a set"],
    images: img("double-breasted-suit"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "pencil-skirt-suit",
    name: "Pencil Skirt Suit",
    price: 175000,
    category: "skirt-suits",
    fit: "skirt-suit",
    description: "A fitted cropped jacket with a knee-length pencil skirt, polished for the boardroom and beyond.",
    details: ["Stretch suiting", "Back vent on skirt", "Concealed zip", "Sold as a set"],
    images: img("pencil-skirt-suit"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "three-piece-suit",
    name: "Three-Piece Suit",
    price: 245000,
    category: "trouser-suits",
    fit: "suit",
    description: "Jacket, waistcoat and tailored trousers, made to be worn together or styled apart.",
    details: ["Jacket, waistcoat and trousers", "Satin-lined waistcoat back", "Tapered trousers"],
    images: img("three-piece-suit"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "tailored-blazer",
    name: "Tailored Single-Breasted Blazer",
    price: 120000,
    category: "blazers",
    fit: "jacket",
    description: "The foundation of any wardrobe: a sharply cut blazer with a clean, defined waist.",
    details: ["Notch lapels", "Flap pockets", "Fully lined"],
    images: img("tailored-blazer"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "wide-leg-trousers",
    name: "Wide-Leg Tailored Trousers",
    price: 70000,
    category: "trousers",
    fit: "trousers",
    description: "High-waisted trousers with a front crease and a long, flowing leg.",
    details: ["Pressed front crease", "Side pockets", "Hook-and-bar closure"],
    images: img("wide-leg-trousers"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "tailored-waistcoat",
    name: "Tailored Waistcoat",
    price: 65000,
    category: "waistcoats",
    fit: "waistcoat",
    description: "A fitted V-neck waistcoat, worn alone or layered under a blazer.",
    details: ["Adjustable back strap", "Welt pockets", "Satin back"],
    images: img("tailored-waistcoat"),
    sizes: SIZES,
    featured: true,
  },
  {
    slug: "pencil-skirt",
    name: "Tailored Pencil Skirt",
    price: 60000,
    category: "skirts",
    fit: "skirt",
    description: "A high-waisted pencil skirt that skims the figure and finishes at the knee.",
    details: ["Stretch suiting", "Back vent", "Fully lined"],
    images: img("pencil-skirt"),
    sizes: SIZES,
    featured: true,
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

// Lookbook: 30 slots that repeat endlessly in every direction. Until there are
// 30 different photos, the photo library is cycled to fill them; add new photo
// names to photoLibrary (or list 30 paths here) as more come in.
export const lookbook: { src: string; caption: string }[] = Array.from({ length: 30 }, (_, i) => ({
  src: photoLibrary[i % photoLibrary.length],
  caption: `Jojo's Fashion look ${(i % photoLibrary.length) + 1}`,
}));
