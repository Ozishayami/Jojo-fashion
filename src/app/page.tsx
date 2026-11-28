import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { MadeToFit } from "@/components/made-to-fit";
import { ProductGrid } from "@/components/product-card";
import { images, products, site, telHref, whatsappHref } from "@/lib/site";

export default function Home() {
  const featured = products.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <Hero />

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl">Featured</h2>
          <Link href="/shop" className="text-xs uppercase tracking-[0.2em] hover:underline">
            Shop all ›
          </Link>
        </div>
        <ProductGrid products={featured} />
      </main>

      <MadeToFit />

      <section id="about" className="scroll-mt-8 border-t bg-white">
        <div className="mx-auto max-w-6xl space-y-20 px-4 py-20">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr] md:gap-16">
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">About {site.name}</h2>
            <div className="space-y-5">
              <p className="font-display text-2xl leading-snug">{site.tagline}</p>
              {/* TODO: replace with Jojo's own story */}
              <p className="text-neutral-600">
                {site.name} is a womenswear label built around one thing: the perfectly fitted suit. From sharp
                trouser suits to polished skirt suits, every piece is designed, cut and finished in Jojo&apos;s studio,
                with obsessive attention to fabric, shape and the small details that make a suit feel like yours.
              </p>
              <p className="text-neutral-600">
                Every suit can be made to measure. Visit the studio for a fitting, or follow our{" "}
                <Link href="/measurements" className="underline underline-offset-4">simple guide</Link> to measure yourself at home.
              </p>
            </div>
          </div>

          <div className="grid items-center gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
            <div className="group relative aspect-[3/4] overflow-hidden bg-neutral-100">
              <Image
                src={images.jojo}
                alt="Jojo, founder and designer"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover grayscale transition duration-500 group-hover:grayscale-0"
              />
            </div>
            <div className="space-y-4">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">Meet the designer</h3>
              <p className="font-display text-3xl leading-snug sm:text-4xl">Jojo</p>
              <p className="text-xs uppercase tracking-[0.15em] text-neutral-500">Founder &amp; Creative Director</p>
              <p className="max-w-prose text-neutral-600">
                {/* TODO: short designer bio */}
                A short introduction to Jojo goes here: where the love for tailoring started, the training, and what
                inspires each new collection of suits.
              </p>
            </div>
          </div>

          <div className="grid gap-10 border-t pt-12 md:grid-cols-3">
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">Visit the studio</h3>
              <p>{site.address.line1}</p>
              <p>{site.address.line2}</p>
              <Link href="/visit-us" className="inline-block text-sm underline underline-offset-4">
                Opening hours &amp; directions
              </Link>
            </div>
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">Get in touch</h3>
              <p>
                <a href={telHref} className="hover:underline">{site.phone}</a>
              </p>
              <p>
                <a href={whatsappHref()} target="_blank" rel="noreferrer" className="hover:underline">WhatsApp us</a>
              </p>
            </div>
            <div className="space-y-3">
              <h3 className="text-xs uppercase tracking-[0.2em] text-neutral-500">Follow us</h3>
              <p>
                <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:underline">Instagram ↗</a>
              </p>
              <p>
                <a href={site.tiktok} target="_blank" rel="noreferrer" className="hover:underline">TikTok ↗</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
