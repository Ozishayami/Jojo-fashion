"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { images, site } from "@/lib/site";
import { OverlayNav } from "./nav";

const INTERVAL = 5000;

export function Hero() {
  const slides = images.heroSlides; // desktop: pairs
  const singles = slides.flat(); // mobile: one photo per slide
  const [mobile, setMobile] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = mobile ? singles.length : slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => {
      setMobile(mq.matches);
      setIndex(0);
    };
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % total), INTERVAL);
    return () => clearInterval(t);
  }, [paused, total]);

  const track = { transform: `translateX(-${index * 100}%)` };
  const trackCls = "flex h-full transition-transform duration-[1200ms] ease-[cubic-bezier(0.7,0,0.2,1)]";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured looks"
      className="relative h-svh min-h-[560px] w-full overflow-hidden bg-neutral-900 text-white"
    >
      {/* Mobile: one full-screen photo per slide */}
      <div className="h-full md:hidden">
        <div className={trackCls} style={track}>
          {singles.map((src, i) => (
            <div key={src} className="relative h-full w-full shrink-0" aria-hidden={i !== index}>
              <Image src={src} alt="" fill priority={i === 0} sizes="100vw" className="object-cover object-[center_25%]" />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: two columns slide with a slight stagger */}
      <div className="hidden h-full grid-cols-2 md:grid">
        {[0, 1].map((col) => (
          <div key={col} className="relative overflow-hidden">
            <div className={trackCls} style={{ ...track, transitionDelay: col ? "120ms" : "0ms" }}>
              {slides.map((pair, i) => (
                <div key={i} className="relative h-full w-full shrink-0" aria-hidden={i !== index}>
                  <Image src={pair[col]} alt="" fill priority={i === 0} sizes="50vw" className="object-cover object-[center_25%]" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/35 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      <OverlayNav />

      <h1 className="pointer-events-none absolute inset-x-0 bottom-20 flex flex-col items-center text-center font-display text-[clamp(3.25rem,13vw,10rem)] leading-[0.85] text-white [text-shadow:0_2px_24px_rgb(0_0_0/0.35)] md:bottom-16">
        {site.heroLines.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-4 py-5 text-xs uppercase tracking-[0.2em] md:px-8">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-full border border-white/70 px-3 py-1.5 backdrop-blur-sm hover:bg-white hover:text-black"
          >
            {paused ? "Play" : "Pause"}
          </button>
          <span aria-live="polite" className="[text-shadow:0_1px_8px_rgb(0_0_0/0.45)]">
            {index + 1} of {total}
          </span>
        </div>
        <Link href="/shop" className="font-medium underline-offset-4 [text-shadow:0_1px_8px_rgb(0_0_0/0.45)] hover:underline">
          Shop the collection ›
        </Link>
      </div>
    </section>
  );
}
