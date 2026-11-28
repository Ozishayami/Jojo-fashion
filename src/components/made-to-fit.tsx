import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/site";

const steps = [
  {
    title: "Measure yourself",
    body: "Grab a soft tape and follow our simple suit guide: bust, waist, hips, shoulders, sleeves and lengths. About ten minutes.",
  },
  {
    title: "Made to your measure",
    body: "Pick a UK size, or add your measurements to any suit and Jojo will cut the jacket, trousers or skirt to fit you exactly.",
  },
  {
    title: "Or visit for a fitting",
    body: "Come to the studio. We'll take every measurement, talk fabric and style, and fit your suit before it's finished.",
  },
];

/** Full-screen stacked panels: each one sticks while the next slides over it. */
export function MadeToFit() {
  return (
    <section className="relative bg-neutral-900">
      <h2 className="sr-only">Made to fit: how to find your size</h2>
      {steps.map((s, i) => (
        <div key={s.title} className="sticky top-0 h-svh min-h-[560px] overflow-hidden text-white">
          <div className="absolute inset-0">
            <Image src={images.fit[i]} alt="" fill sizes="100vw" className="object-cover object-[center_20%]" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/40" />
          <div className="relative mx-auto flex h-full max-w-6xl flex-col justify-between px-4 py-10 md:py-14">
            <p className="text-xs uppercase tracking-[0.25em] text-white/80">
              Made to fit · Step {i + 1} of {steps.length}
            </p>
            <div className="max-w-2xl space-y-5 pb-[12svh] md:pb-[16svh]">
              <p className="font-display text-[clamp(6rem,26vw,13rem)] leading-[0.8] text-white/90">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display text-5xl leading-tight sm:text-6xl">{s.title}</h3>
              <p className="text-xl text-white/85 sm:text-2xl">{s.body}</p>
              {i < steps.length - 1 ? (
                <p className="pt-2 text-xs uppercase tracking-[0.25em] text-white/70">Scroll ↓</p>
              ) : (
                <div className="flex flex-wrap gap-3 pt-2 text-xs uppercase tracking-[0.2em]">
                  <Link href="/measurements" className="bg-white px-6 py-3.5 text-black hover:bg-white/85">
                    How to measure for a suit
                  </Link>
                  <Link href="/visit-us" className="border border-white px-6 py-3.5 hover:bg-white hover:text-black">
                    Book a fitting
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
