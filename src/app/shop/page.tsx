import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { ProductGrid } from "@/components/product-card";
import { categories, products } from "@/lib/site";

export const metadata: Metadata = { title: "Shop" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const active = categories.find((c) => c.slug === category);
  const list = active ? products.filter((p) => p.category === active.slug) : products;

  const pill = (on: boolean) =>
    `whitespace-nowrap rounded-full border px-4 py-1.5 text-xs uppercase tracking-[0.15em] ${
      on ? "border-black bg-black text-white" : "border-neutral-300 hover:border-black"
    }`;

  return (
    <PageShell>
      <div className="space-y-8">
        <div className="space-y-2">
          <h1 className="font-display text-4xl sm:text-5xl">{active ? active.label : "Shop All"}</h1>
          <p className="text-neutral-600">
            {list.length} {list.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
        <nav aria-label="Categories" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4">
          <Link href="/shop" className={pill(!active)}>All</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/shop?category=${c.slug}`} className={pill(active?.slug === c.slug)}>
              {c.label}
            </Link>
          ))}
        </nav>
        {list.length ? (
          <ProductGrid products={list} />
        ) : (
          <p className="py-20 text-center text-neutral-500">New pieces in this category are coming soon.</p>
        )}
      </div>
    </PageShell>
  );
}
