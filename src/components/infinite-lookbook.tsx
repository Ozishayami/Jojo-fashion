"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

/**
 * Endless 2D lookbook. 30 photo slots form one tile (COLS x ROWS) that repeats
 * in every direction. Pan by dragging (mouse or touch), scrolling / trackpad,
 * or arrow keys. Only the cells in view are rendered; the canvas itself moves
 * with a CSS transform, so React only re-renders when a new row/column enters.
 */

const COLS = 6;
const ROWS = 5; // COLS * ROWS = 30 photos
// Each column is nudged down by a fraction of a card height for the staggered look.
const STAGGER = [0, 0.5, 0.2, 0.7, 0.35, 0.85];

const mod = (n: number, m: number) => ((n % m) + m) % m;
const SLOTS = COLS * ROWS;

/**
 * Decide which photo goes in each of the 30 slots. With fewer than 30 photos
 * some repeat, so spread the copies out: no photo sits next to (or diagonally
 * from) a copy of itself, including where the tile wraps around.
 */
function arrange(n: number): number[] {
  if (n >= SLOTS) return Array.from({ length: SLOTS }, (_, i) => i);
  // Distance between two slots as they appear on screen (in card heights),
  // measured across tile edges too.
  const xy = (i: number) => [Math.floor(i / ROWS), i % ROWS] as const;
  const D: number[][] = [];
  for (let a = 0; a < SLOTS; a++) {
    D[a] = [];
    const [ca, ra] = xy(a);
    for (let b = 0; b < SLOTS; b++) {
      const [cb, rb] = xy(b);
      let best = Infinity;
      for (const tx of [-1, 0, 1])
        for (const ty of [-1, 0, 1]) {
          const dx = (cb + tx * COLS - ca) * 0.76;
          const dy = rb + STAGGER[cb] + ty * ROWS - (ra + STAGGER[ca]);
          best = Math.min(best, Math.hypot(dx, dy));
        }
      D[a][b] = best;
    }
  }
  const cost = (x: number[]) => {
    let c = 0;
    for (let i = 0; i < SLOTS; i++) for (let j = i + 1; j < SLOTS; j++) if (x[i] === x[j]) c += 1 / D[i][j] ** 4;
    return c;
  };
  // Start with every photo used evenly, then keep swaps that spread copies out.
  // Seeded, so the layout is the same on every visit.
  const order = Array.from({ length: SLOTS }, (_, i) => i % n);
  let seed = 1;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let current = cost(order);
  for (let k = 0; k < 6000; k++) {
    const i = Math.floor(rand() * SLOTS);
    const j = Math.floor(rand() * SLOTS);
    if (order[i] === order[j]) continue;
    [order[i], order[j]] = [order[j], order[i]];
    const next = cost(order);
    if (next <= current) current = next;
    else [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

type Range = { c0: number; c1: number; r0: number; r1: number };

export function InfiniteLookbook({ photos }: { photos: { src: string; caption: string }[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const vel = useRef({ x: 0, y: 0 });
  const drag = useRef<{ id: number; x: number; y: number; t: number; moved: number } | null>(null);
  const raf = useRef<number | null>(null);
  const slots = useMemo(() => arrange(photos.length), [photos.length]);

  const [size, setSize] = useState({ w: 0, h: 0, card: 220, gap: 16 });
  const [range, setRange] = useState<Range>({ c0: 0, c1: 0, r0: 0, r1: 0 });

  const cellW = size.card + size.gap;
  const cellH = Math.round((size.card * 4) / 3) + size.gap;

  // Measure viewport and choose card size.
  useLayoutEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const card = w < 640 ? 128 : w < 1024 ? 180 : 230;
      const gap = w < 640 ? 10 : 16;
      setSize({ w, h, card, gap });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Apply position: move the canvas and update the visible cell range if it changed.
  const apply = useCallback(() => {
    const { x, y } = pos.current;
    if (canvas.current) canvas.current.style.transform = `translate3d(${-x}px, ${-y}px, 0)`;
    if (!size.w) return;
    const next: Range = {
      c0: Math.floor(x / cellW) - 1,
      c1: Math.floor((x + size.w) / cellW) + 1,
      r0: Math.floor(y / cellH) - 2, // extra row above to cover the stagger
      r1: Math.floor((y + size.h) / cellH) + 1,
    };
    setRange((r) => (r.c0 === next.c0 && r.c1 === next.c1 && r.r0 === next.r0 && r.r1 === next.r1 ? r : next));
  }, [cellW, cellH, size.w, size.h]);

  // Start roughly centred on the first tile.
  useEffect(() => {
    if (!size.w) return;
    pos.current = { x: -size.gap, y: cellH * 0.3 };
    apply();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size.w, size.h]);

  const move = useCallback(
    (dx: number, dy: number) => {
      pos.current.x += dx;
      pos.current.y += dy;
      apply();
    },
    [apply],
  );

  // Momentum after a drag is released.
  const glide = useCallback(() => {
    if (raf.current) cancelAnimationFrame(raf.current);
    const step = () => {
      const v = vel.current;
      v.x *= 0.94;
      v.y *= 0.94;
      if (Math.abs(v.x) < 0.05 && Math.abs(v.y) < 0.05) {
        raf.current = null;
        return;
      }
      move(v.x * 16, v.y * 16);
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [move]);

  useEffect(() => () => void (raf.current && cancelAnimationFrame(raf.current)), []);

  // Wheel / trackpad (non-passive so the page itself doesn't scroll).
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (raf.current) cancelAnimationFrame(raf.current);
      const k = e.deltaMode === 1 ? 32 : 1;
      // Shift+wheel scrolls sideways with a regular mouse.
      if (e.shiftKey && !e.deltaX) move(e.deltaY * k, 0);
      else move(e.deltaX * k, e.deltaY * k);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [move]);

  const reduceMotion = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Build visible cells.
  const cells = [];
  if (size.w) {
    for (let c = range.c0; c <= range.c1; c++) {
      const offset = STAGGER[mod(c, COLS)] * (cellH - size.gap);
      for (let r = range.r0; r <= range.r1; r++) {
        const i = mod(c, COLS) * ROWS + mod(r, ROWS);
        const photo = photos[slots[i] % photos.length];
        cells.push(
          <figure
            key={`${c}:${r}`}
            className="absolute m-0 overflow-hidden bg-neutral-100 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_16px_-6px_rgb(0_0_0/0.18)] after:pointer-events-none after:absolute after:inset-0 after:border after:border-black/15 after:content-['']"
            style={{ left: c * cellW, top: r * cellH + offset, width: size.card, height: cellH - size.gap }}
          >
            <Image src={photo.src} alt={photo.caption} fill draggable={false} sizes={`${size.card}px`} className="pointer-events-none select-none object-cover" />
          </figure>,
        );
      }
    }
  }

  return (
    <div
      ref={viewport}
      tabIndex={0}
      aria-label="Lookbook. Drag, scroll or use the arrow keys to explore."
      className="relative h-full w-full cursor-grab touch-none overflow-hidden outline-none active:cursor-grabbing"
      onPointerDown={(e) => {
        if (raf.current) cancelAnimationFrame(raf.current);
        vel.current = { x: 0, y: 0 };
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), moved: 0 };
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        const dx = d.x - e.clientX;
        const dy = d.y - e.clientY;
        const now = performance.now();
        const dt = Math.max(1, now - d.t);
        vel.current = { x: dx / dt, y: dy / dt };
        d.x = e.clientX;
        d.y = e.clientY;
        d.t = now;
        d.moved += Math.abs(dx) + Math.abs(dy);
        move(dx, dy);
      }}
      onPointerUp={(e) => {
        if (drag.current?.id !== e.pointerId) return;
        const idle = performance.now() - drag.current.t > 80;
        drag.current = null;
        if (!idle && !reduceMotion()) glide();
      }}
      onPointerCancel={() => (drag.current = null)}
      onKeyDown={(e) => {
        const step = cellW * 0.75;
        const map: Record<string, [number, number]> = {
          ArrowLeft: [-step, 0],
          ArrowRight: [step, 0],
          ArrowUp: [0, -step],
          ArrowDown: [0, step],
        };
        const m = map[e.key];
        if (!m) return;
        e.preventDefault();
        move(m[0], m[1]);
      }}
    >
      <div ref={canvas} className="absolute left-0 top-0 will-change-transform">
        {cells}
      </div>
    </div>
  );
}
