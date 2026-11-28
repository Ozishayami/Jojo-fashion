import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-card";
import { ProductForm } from "@/components/product-form";
import { categories, formatPrice, getProduct, products } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  return p ? { title: p.name, description: p.description } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  const category = categories.find((c) => c.slug === product.category);
  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4);
  const more = related.length ? related : products.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <PageShell>
      <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-14">
        <div className="space-y-4">
          {product.images.map((src, i) => (
            <div key={src} className="relative aspect-[3/4] overflow-hidden rounded bg-neutral-200">
              <Image src={src} alt={`${product.name}, view ${i + 1}`} fill priority={i === 0} sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
            </div>
          ))}
        </div>

        <div className="space-y-6 md:sticky md:top-24 md:self-start">
          <nav className="text-xs uppercase tracking-[0.15em] text-neutral-500">
            <Link href="/shop" className="hover:underline">Shop</Link>
            {category && (
              <>
                {" / "}
                <Link href={`/shop?category=${category.slug}`} className="hover:underline">{category.label}</Link>
              </>
            )}
          </nav>
          <div className="space-y-2">
            <h1 className="text-3xl font-semibold">{product.name}</h1>
            <p className="text-lg">{formatPrice(product.price)}</p>
          </div>
          <p className="text-neutral-700">{product.description}</p>
          <ul className="list-inside list-disc space-y-1 text-sm text-neutral-600">
            {product.details.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <ProductForm slug={product.slug} name={product.name} price={product.price} image={product.images[0]} sizes={product.sizes} fit={product.fit} />
          <p className="text-sm text-neutral-600">
            Not sure about your size? <Link href="/measurements" className="underline underline-offset-4">See how to measure for a suit</Link>, or{" "}
            <Link href="/visit-us" className="underline underline-offset-4">book a fitting</Link>.
          </p>
        </div>
      </div>

      <section className="mt-24 space-y-6">
        <h2 className="font-display text-3xl">You may also like</h2>
        <ProductGrid products={more} />
      </section>
    </PageShell>
  );
}
