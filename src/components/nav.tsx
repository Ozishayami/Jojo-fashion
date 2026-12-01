"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { categories, site } from "@/lib/site";
import { useCart } from "./cart";
import { JojoLogo } from "./logo";

const linkBase =
  "whitespace-nowrap px-1 py-2 text-[11px] font-medium uppercase tracking-[0.12em] sm:px-2 sm:tracking-[0.2em] hover:underline underline-offset-4";

function ShopMenu({ overlay }: { overlay: boolean }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`${linkBase} ${overlay ? "text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.45)]" : ""}`}
      >
        Shop
      </button>
      {open && (
        <div className="absolute left-1/2 top-full z-30 -translate-x-1/2 pt-2 text-left">
          <div className="min-w-48 rounded-sm bg-white px-6 py-5 text-sm normal-case tracking-normal text-neutral-900 shadow-xl ring-1 ring-black/5">
            <Link onClick={() => setOpen(false)} href="/shop" className="block py-1.5 text-neutral-700 underline-offset-4 hover:text-black hover:underline">
              Shop All
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                onClick={() => setOpen(false)}
                href={`/shop?category=${c.slug}`}
                className="block py-1.5 text-neutral-700 underline-offset-4 hover:text-black hover:underline"
              >
                {c.label}
              </Link>
            ))}
            <div className="my-2 border-t" />
            <Link onClick={() => setOpen(false)} href="/collaborations" className="block py-1.5 text-neutral-700 underline-offset-4 hover:text-black hover:underline">
              Collaborations
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

function CartLink({ className }: { className: string }) {
  const { count, ready } = useCart();
  return (
    <Link href="/cart" className={className}>
      Cart{ready && count > 0 ? ` (${count})` : ""}
    </Link>
  );
}

/** Transparent nav that sits on top of the home hero. */
export function OverlayNav() {
  const cls = `${linkBase} text-white [text-shadow:0_1px_8px_rgb(0_0_0/0.45)]`;
  return (
    <nav className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-3 py-4 md:grid md:grid-cols-5 md:px-7">
      <div className="flex items-center gap-1 md:justify-self-start">
        <Link href="/" aria-label={`${site.name} home`} className="text-white [filter:drop-shadow(0_1px_6px_rgb(0_0_0/0.45))]">
          <JojoLogo className="h-6 w-auto sm:h-7" />
        </Link>
        <Link href="/lookbook" className={`${cls} pl-0!`}>
          Lookbook
        </Link>
      </div>
      <div className="flex md:justify-self-center">
        <ShopMenu overlay />
      </div>
      <span className="hidden md:block" aria-hidden />
      <Link href="/visit-us" className={`${cls} md:justify-self-center`}>
        Visit Us
      </Link>
      <CartLink className={`${cls} md:justify-self-end`} />
    </nav>
  );
}

/** Solid header used on every inner page. */
export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur">
      <nav className="flex items-center justify-between px-3 py-3 md:grid md:grid-cols-5 md:px-7">
        <div className="flex items-center gap-1 md:justify-self-start">
          <Link href="/" aria-label={`${site.name} home`}>
            <JojoLogo className="h-6 w-auto sm:h-7" />
          </Link>
          <Link href="/lookbook" className={`${linkBase} hidden pl-0! md:block`}>
            Lookbook
          </Link>
        </div>
        <div className="flex md:justify-self-center">
          <ShopMenu overlay={false} />
        </div>
        <Link href="/" className="font-display text-xl leading-none tracking-wide md:justify-self-center md:text-2xl">
          {site.name}
        </Link>
        <Link href="/visit-us" className={`${linkBase} hidden md:block md:justify-self-center`}>
          Visit Us
        </Link>
        <CartLink className={`${linkBase} md:justify-self-end`} />
      </nav>
    </header>
  );
}
