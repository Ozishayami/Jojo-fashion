"use client";

import Image from "next/image";
import { useRef } from "react";

/** Horizontal gallery: drag with the mouse, swipe on touch, or scroll the wheel. */
export function LookbookStrip({ looks }: { looks: { src: string; caption: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  return (
    <div
      ref={ref}
      className="no-scrollbar flex h-full cursor-grab snap-x snap-proximity scroll-px-4 md:scroll-px-7 gap-3 overflow-x-auto px-4 active:cursor-grabbing md:gap-4 md:px-7"
      onWheel={(e) => {
        const el = ref.current;
        if (el && Math.abs(e.deltaY) > Math.abs(e.deltaX)) el.scrollLeft += e.deltaY;
      }}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || !ref.current) return;
        drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || !ref.current) return;
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 3) d.moved = true;
        ref.current.scrollLeft = d.left - dx;
      }}
      onPointerUp={() => (drag.current = null)}
      onPointerLeave={() => (drag.current = null)}
      onKeyDown={(e) => {
        if (!ref.current) return;
        if (e.key === "ArrowRight") ref.current.scrollBy({ left: 400, behavior: "smooth" });
        if (e.key === "ArrowLeft") ref.current.scrollBy({ left: -400, behavior: "smooth" });
      }}
      tabIndex={0}
      aria-label="Lookbook gallery"
    >
      {looks.map((l, i) => (
        <figure key={`${l.src}-${i}`} className="relative h-full shrink-0 snap-start select-none">
          <div className="relative aspect-[3/4] h-[calc(100%-2rem)] overflow-hidden bg-neutral-200">
            <Image src={l.src} alt={l.caption} fill draggable={false} priority={i < 3} sizes="(min-width: 768px) 40vw, 80vw" className="pointer-events-none object-cover" />
          </div>
          <figcaption className="mt-2 text-xs uppercase tracking-[0.15em] text-neutral-500">
            {String(i + 1).padStart(2, "0")} · {l.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
