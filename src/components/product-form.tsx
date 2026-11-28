"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FIELDS_FOR, labelOf, loadProfile, numberOf, saveProfile, type FitType, type Measurements } from "@/lib/measurements";
import { formatPrice } from "@/lib/site";
import { useCart } from "./cart";

export function ProductForm({
  slug,
  name,
  price,
  image,
  sizes,
  fit,
}: {
  slug: string;
  name: string;
  price: number;
  image: string;
  sizes: string[];
  fit: FitType;
}) {
  const FIELDS = FIELDS_FOR[fit];
  const { add } = useCart();
  const [size, setSize] = useState(sizes.length === 1 ? sizes[0] : "");
  const [custom, setCustom] = useState(false);
  const [m, setM] = useState<Measurements>({ unit: "in" });
  const [added, setAdded] = useState(false);
  const [prefilled, setPrefilled] = useState(false);
  const [remember, setRemember] = useState(true);

  // Pre-fill from the customer's saved measurements, if any.
  useEffect(() => {
    if (!custom) return;
    const saved = loadProfile();
    if (saved && !FIELDS.some((f) => m[f])) {
      setM(saved);
      setPrefilled(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [custom]);

  useEffect(() => {
    if (!added) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAdded(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [added]);

  const filled = FIELDS.filter((f) => m[f]).length;
  const hasMeasurements = filled === FIELDS.length;
  const canAdd = custom ? hasMeasurements : !!size;

  function submit() {
    if (!canAdd) return;
    if (custom && remember) saveProfile({ ...loadProfile(), ...m });
    add({
      slug,
      size: custom ? "Made to measure" : size,
      measurements: custom ? { ...Object.fromEntries(FIELDS.map((f) => [f, m[f]])), unit: m.unit, height: m.height, notes: m.notes } : undefined,
    });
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
          <span className="block text-sm font-medium">Make it to my measurements</span>
          <span className="block text-sm text-neutral-600">
            Every suit can be cut to your exact numbers. It takes about 10 minutes with a soft tape.{" "}
            <Link href="/measurements" target="_blank" className="underline underline-offset-4">Step-by-step guide ↗</Link>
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
          {prefilled && <p className="text-sm text-neutral-600">Filled in from your saved measurements. Check they&apos;re still right.</p>}
          <div className="grid grid-cols-2 gap-3">
            {FIELDS.map((f) => (
              <label key={f} className="block space-y-1 text-sm">
                <span>
                  <span className="text-neutral-400">{numberOf(f)}.</span> {labelOf(f)} ({m.unit})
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
            <span>Height ({m.unit}, optional)</span>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              value={m.height ?? ""}
              onChange={(e) => setM({ ...m, height: e.target.value })}
              className="w-full rounded-sm border px-3 py-2 text-base outline-none focus:border-black"
            />
          </label>
          <label className="block space-y-1 text-sm">
            <span>Notes for the tailor (optional)</span>
            <textarea
              rows={2}
              value={m.notes ?? ""}
              onChange={(e) => setM({ ...m, notes: e.target.value })}
              placeholder="e.g. longline jacket, trousers to wear with 4-inch heels"
              className="w-full rounded-sm border px-3 py-2 text-base outline-none focus:border-black"
            />
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="size-4 accent-black" />
            Save my measurements on this device for next time
          </label>
        </div>
      )}

      <button
        type="button"
        disabled={!canAdd}
        onClick={submit}
        className="w-full rounded bg-foreground px-4 py-3 text-background disabled:opacity-50"
      >
        {canAdd ? "Add to cart" : custom ? `Enter your measurements (${filled}/${FIELDS.length})` : "Select a size"}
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
                <p className="text-neutral-600">{custom ? "Made to measure" : size}</p>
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
