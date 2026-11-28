"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart";
import { PageShell } from "@/components/page-shell";
import { formatPrice, getProduct, site, whatsappHref } from "@/lib/site";

export default function CartPage() {
  const { items, subtotal, ready, setQty, remove } = useCart();
  const [name, setName] = useState("");

  const lines = items
    .map((i) => ({ item: i, product: getProduct(i.slug) }))
    .filter((l): l is { item: typeof l.item; product: NonNullable<typeof l.product> } => !!l.product);

  // Orders are sent to Jojo on WhatsApp; swap for a payment provider later if needed.
  const orderText = [
    `Hello ${site.name}, I'd like to order:`,
    ...lines.map(({ item, product }) => {
      let s = `• ${product.name} × ${item.qty}: ${item.size === "Custom" ? "custom fit" : `size ${item.size}`} (${formatPrice(product.price * item.qty)})`;
      if (item.measurements) {
        const mm = item.measurements;
        const parts = (["chest", "waist", "hips", "inseam", "sleeve"] as const)
          .filter((k) => mm[k])
          .map((k) => `${k} ${mm[k]}${mm.unit}`);
        s += `\n   Measurements: ${parts.join(", ")}`;
        if (mm.notes) s += `\n   Notes: ${mm.notes}`;
      }
      return s;
    }),
    `Subtotal: ${formatPrice(subtotal)}`,
    name ? `Name: ${name}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <PageShell>
      <h1 className="mb-10 text-3xl font-semibold">Your cart</h1>

      {!ready ? null : lines.length === 0 ? (
        <div className="space-y-6 py-12 text-center">
          <p className="text-neutral-600">Your cart is empty.</p>
          <Link href="/shop" className="inline-block bg-foreground px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-background">
            Shop the collection
          </Link>
        </div>
      ) : (
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr]">
          <ul className="divide-y border-y">
            {lines.map(({ item, product }) => (
              <li key={item.id} className="flex gap-4 py-5">
                <Link href={`/shop/${product.slug}`} className="relative h-32 w-24 shrink-0 overflow-hidden rounded bg-neutral-200">
                  <Image src={product.images[0]} alt={product.name} fill sizes="96px" className="object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between gap-2 text-sm">
                  <div className="flex justify-between gap-4">
                    <div>
                      <Link href={`/shop/${product.slug}`} className="font-medium hover:underline">{product.name}</Link>
                      <p className="text-neutral-600">{item.size === "Custom" ? "Custom measurements" : `Size ${item.size}`}</p>
                    </div>
                    <p>{formatPrice(product.price * item.qty)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center rounded border">
                      <button type="button" aria-label="Decrease quantity" onClick={() => setQty(item.id, item.qty - 1)} className="px-3 py-1.5">−</button>
                      <span className="min-w-6 text-center">{item.qty}</span>
                      <button type="button" aria-label="Increase quantity" onClick={() => setQty(item.id, item.qty + 1)} className="px-3 py-1.5">+</button>
                    </div>
                    <button type="button" onClick={() => remove(item.id)} className="text-neutral-500 underline underline-offset-4 hover:text-black">
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit space-y-5 rounded border p-6">
            <div className="flex justify-between text-lg">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <p className="text-sm text-neutral-600">
              Send your order to {site.name} on WhatsApp. We&apos;ll confirm availability, delivery and payment with you directly.
            </p>
            <label className="block space-y-1 text-sm">
              <span>Your name (optional)</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-sm border px-3 py-2 text-base outline-none focus:border-black" />
            </label>
            <a
              href={whatsappHref(orderText)}
              target="_blank"
              rel="noreferrer"
              className="block w-full rounded bg-foreground px-4 py-3.5 text-center text-xs uppercase tracking-[0.2em] text-background hover:opacity-90"
            >
              Order on WhatsApp
            </a>
            <Link href="/shop" className="block text-center text-sm underline underline-offset-4">Keep shopping</Link>
          </aside>
        </div>
      )}
    </PageShell>
  );
}
