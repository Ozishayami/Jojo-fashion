"use client";

import { useState } from "react";

// UK women's sizes, body measurements in inches. TODO: confirm against Jojo's own block patterns.
const ROWS: [string, [number, number], [number, number], [number, number]][] = [
  ["UK 6", [30, 31], [23, 24], [33, 34]],
  ["UK 8", [32, 33], [25, 26], [35, 36]],
  ["UK 10", [34, 35], [27, 28], [37, 38]],
  ["UK 12", [36, 37], [29, 30], [39, 40]],
  ["UK 14", [38, 39], [31, 32], [41, 42]],
  ["UK 16", [40, 41], [33, 34], [43, 44]],
  ["UK 18", [42, 43.5], [35, 36.5], [45, 46.5]],
  ["UK 20", [44.5, 46], [37.5, 39], [47.5, 49]],
];

export function SizeChart() {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const fmt = ([a, b]: [number, number]) =>
    unit === "in" ? `${a}–${b}` : `${Math.round(a * 2.54)}–${Math.round(b * 2.54)}`;
  const toggle = "aria-pressed:bg-foreground aria-pressed:text-background";

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-3xl">Size chart</h2>
          <p className="text-sm text-neutral-500">Body measurements ({unit === "in" ? "inches" : "cm"}). Between sizes? Choose made to measure.</p>
        </div>
        <div className="inline-flex overflow-hidden rounded border text-sm">
          <button type="button" aria-pressed={unit === "in"} onClick={() => setUnit("in")} className={`px-4 py-2 ${toggle}`}>Inches</button>
          <button type="button" aria-pressed={unit === "cm"} onClick={() => setUnit("cm")} className={`px-4 py-2 ${toggle}`}>cm</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm tabular-nums">
          <thead className="border-b text-xs uppercase tracking-[0.15em] text-neutral-500">
            <tr><th className="py-3 pr-4">Size</th><th className="py-3 pr-4">Bust</th><th className="py-3 pr-4">Waist</th><th className="py-3">Hips</th></tr>
          </thead>
          <tbody className="divide-y">
            {ROWS.map(([s, c, w, h]) => (
              <tr key={s}>
                <td className="py-3 pr-4 font-medium">{s}</td>
                <td className="py-3 pr-4">{fmt(c)}</td>
                <td className="py-3 pr-4">{fmt(w)}</td>
                <td className="py-3">{fmt(h)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
