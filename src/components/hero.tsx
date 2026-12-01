"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { announcement, images, site } from "@/lib/site";
import { OverlayNav } from "./nav";

const INTERVAL = 5000;
const EASE = "transition-transform duration-[1200ms] ease-[cubic-bezier(0.7,0,0.2,1)]";

/**
 * One half of the hero. `from` is the side the incoming photo slides in from;
 * the outgoing photo leaves through the opposite side. Wraps seamlessly.
 * Photos blur while sliding and sharpen once they land (see globals.css).
 */
function Strip({
  srcs,
  index,
  prev,
  from,
  delay = 0,
  sizes,
}: {
  srcs: string[];
  index: number;
  prev: number | null;
  from: "left" | "right";
  delay?: number;
  sizes: string;
}) {
  const enter = from === "right" ? "100%" : "-100%";
  const exit = from === "right" ? "-100%" : "100%";
  return (
    <div className="relative h-full overflow-hidden">
      {srcs.map((src, i) => {
        const active = i === index;
        const leaving = i === prev;
        const x = active ? "0%" : leaving ? exit : enter;
        return (
          <div
            key={`${src}-${i}`}
            aria-hidden={!active}
            className={`absolute inset-0 ${active || leaving ? EASE : ""}`}
            style={{ transform: `translateX(${x})`, transitionDelay: `${delay}ms`, zIndex: active ? 2 : leaving ? 1 : 0 }}
          >
            {/* Blur only after the first change, so the page loads sharp. */}
            <div className={`absolute inset-0 scale-[1.04] ${prev === null ? "" : active ? "hero-blur-in" : leaving ? "hero-blur-out" : ""}`}>
              <Image src={src} alt="" fill priority={i === 0} sizes={sizes} className="object-cover object-[center_20%]" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export const BAR_KEY = "jojos-announcement-closed";

/** Dismissible "New Drop" bar that sits above the hero. */
function AnnouncementBar({ onClose }: { onClose: () => void }) {
  return (
    <div className="announcement-bar relative flex h-11 items-center justify-center bg-neutral-100 px-12 text-sm text-neutral-900">
      <p className="truncate">
        {announcement.text}{" "}
        <Link href={announcement.href} className="underline underline-offset-4 hover:no-underline">
          {announcement.linkText}
        </Link>
      </p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close announcement"
        className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center text-neutral-600 hover:text-black"
      >
        <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M3 3l10 10M13 3L3 13" />
        </svg>
      </button>
    </div>
  );
}

export function Hero() {
  // A script in <head> marks <html data-bar-closed> before first paint when this
  // drop was dismissed earlier, so CSS hides the bar without a flash or jump.
  const [barOpen, setBarOpen] = useState(announcement.enabled);

  const closeBar = () => {
    setBarOpen(false);
    document.documentElement.dataset.barClosed = "";
    try {
      localStorage.setItem(BAR_KEY, announcement.id);
    } catch {}
  };

  const slides = images.heroSlides; // two photos per slide
  const total = slides.length;
  const [{ index, prev }, setPos] = useState<{ index: number; prev: number | null }>({ index: 0, prev: null });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setPos(({ index: i }) => ({ index: (i + 1) % total, prev: i })), INTERVAL);
    return () => clearInterval(t);
  }, [paused, total]);

  const first = slides.map((p) => p[0]);
  const second = slides.map((p) => p[1]);

  return (
    <>
    {barOpen && <AnnouncementBar onClose={closeBar} />}
    <section
      aria-roledescription="carousel"
      aria-label="Featured looks"
      className={`relative isolate min-h-[560px] ${barOpen ? "hero-under-bar" : "h-svh"} w-full overflow-hidden bg-neutral-900 text-white`}
    >
      {/* Mobile: top photo enters from the right, bottom photo from the left */}
      <div className="grid h-full grid-rows-2 md:hidden">
        <Strip srcs={first} index={index} prev={prev} from="right" sizes="100vw" />
        <Strip srcs={second} index={index} prev={prev} from="left" delay={120} sizes="100vw" />
      </div>

      {/* Desktop: left photo enters from the right, right photo from the left */}
      <div className="hidden h-full grid-cols-2 md:grid">
        <Strip srcs={first} index={index} prev={prev} from="right" sizes="50vw" />
        <Strip srcs={second} index={index} prev={prev} from="left" delay={120} sizes="50vw" />
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] h-32 bg-gradient-to-b from-black/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-32 bg-gradient-to-t from-black/35 to-transparent" />

      <OverlayNav />

      <h1 className="pointer-events-none absolute inset-0 z-[4] flex flex-col items-center justify-center text-center font-display leading-[0.85] text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.5),0_1px_3px_rgb(0_0_0/0.25)]">
        {site.heroLines.map((line) => (
          <span key={line} className="text-[clamp(3rem,11vw,9rem)]">
            {line}
          </span>
        ))}
      </h1>

      <div className="absolute inset-x-0 bottom-0 z-[5] flex items-end justify-between gap-4 px-4 py-5 text-xs uppercase tracking-[0.2em] md:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-full border border-white/70 px-3 py-1.5 backdrop-blur-sm hover:bg-white hover:text-black"
          >
            {paused ? "Play" : "Pause"}
          </button>
          <span aria-live="polite" className="tabular-nums [text-shadow:0_1px_8px_rgb(0_0_0/0.45)]">
            {index + 1} <span className="font-display normal-case italic">of</span> {total}
          </span>
        </div>
        <Link href="/shop" className="font-medium underline-offset-4 [text-shadow:0_1px_8px_rgb(0_0_0/0.45)] hover:underline">
          Shop the collection ›
        </Link>
      </div>
    </section>
    </>
  );
}
