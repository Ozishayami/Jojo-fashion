"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { formatPrice } from "@/lib/site";
import { useCart, type Measurements } from "./cart";

const FIELDS = ["chest", "waist", "hips", "inseam", "sleeve"] as const;

export function ProductForm({
  slug,
  name,
  price,
  image,
  sizes,
}: {
  slug: string;
  name: string;
  price: number;
  image: string;
  sizes: string[];
}) {
  const { add } = useCart();
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : "");
  const [custom, setCustom] = useState(false);
  const [m, setM] = useState<Measurements>({ unit: "in" });
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAdded(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [added]);

  const hasMeasurements = FIELDS.some((f) => m[f]);
  const canAdd = custom ? hasMeasurements : !!size;

  function submit() {
    if (!canAdd) return;
    add({ slug, size: custom ? "Custom" : size, measurements: custom ? m : undefined });
    setAdded(true);
  }

  const toggle = "aria-pressed:bg-foreground aria-pressed:text-background";

  return (
    <div className="space-y-6">
      <fieldset disabled={custom} className="space-y-2 disabled:opacity-40">
        <legend className="mb-2 text-sm font-medium">Size</legend>
        <div className="flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => setSize(s)}
              className={`min-w-12 rounded border px-3 py-2 text-sm hover:border-black ${toggle}`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="flex cursor-pointer items-start gap-3">
        <input type="checkbox" checked={custom} onChange={(e) => setCustom(e.target.checked)} className="mt-1 size-4 accent-black" />
        <span>
          <span className="block text-sm font-medium">Need a different fit? Use my measurements</span>
          <span className="block text-sm text-neutral-600">
            For this piece only. Jojo will cut it to your numbers.{" "}
            <Link href="/measurements" className="underline underline-offset-4">How to measure</Link>
          </span>
        </span>
      </label>

      {custom && (
        <div className="space-y-4 rounded border p-4">
          <div className="inline-flex overflow-hidden rounded border text-sm">
            {(["in", "cm"] as const).map((u) => (
              <button key={u} type="button" aria-pressed={m.unit === u} onClick={() => setM({ ...m, unit: u })} className={`px-3 py-1.5 ${toggle}`}>
                {u === "in" ? "Inches" : "cm"}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {FIELDS.map((f) => (
              <label key={f} className="block space-y-1 text-sm">
                <span className="capitalize">
                  {f} ({m.unit})
                </span>
                <input
                  type="number"
                  inputMode="decimal"
                  min={0}
                  value={m[f] ?? ""}
                  onChange={(e) => setM({ ...m, [f]: e.target.value })}
                  className="w-full rounded-sm border px-3 py-2 text-base outline-none focus:border-black"
                />
              </label>
            ))}
          </div>
          <label className="block space-y-1 text-sm">
            <span>Notes for the tailor (optional)</span>
            <textarea
              rows={2}
              value={m.notes ?? ""}
              onChange={(e) => setM({ ...m, notes: e.target.value })}
              placeholder="e.g. slightly longer sleeves"
              className="w-full rounded-sm border px-3 py-2 text-base outline-none focus:border-black"
            />
          </label>
        </div>
      )}

      <button
        type="button"
        disabled={!canAdd}
        onClick={submit}
        className="w-full rounded bg-foreground px-4 py-3 text-background disabled:opacity-50"
      >
        {canAdd ? "Add to cart" : custom ? "Enter your measurements" : "Select a size"}
      </button>

      {added && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center" onClick={() => setAdded(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="added-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-5 rounded bg-white p-6 shadow-xl"
          >
            <div className="flex items-start justify-between">
              <h2 id="added-title" className="font-display text-2xl">Added to your cart</h2>
              <button type="button" aria-label="Close" onClick={() => setAdded(false)} className="-m-2 p-2 text-2xl leading-none text-neutral-500 hover:text-black">
                ×
              </button>
            </div>
            <div className="flex gap-4">
              <div className="relative h-24 w-18 shrink-0 overflow-hidden rounded bg-neutral-200">
                <Image src={image} alt="" fill sizes="72px" className="object-cover" />
              </div>
              <div className="text-sm">
                <p className="font-medium">{name}</p>
                <p className="text-neutral-600">{custom ? "Custom measurements" : `Size ${size}`}</p>
                <p className="text-neutral-600">{formatPrice(price)}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs tracking-[0.15em]">
              <button type="button" onClick={() => setAdded(false)} className="border border-foreground px-4 py-3.5 uppercase hover:bg-neutral-100">
                Keep shopping
              </button>
              <Link href="/cart" className="bg-foreground px-4 py-3.5 text-center uppercase text-background hover:opacity-90">
                View cart
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
