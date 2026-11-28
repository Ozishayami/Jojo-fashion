"use client";

import { useState } from "react";

// Inches. TODO: confirm Jojo's own size chart.
const ROWS: [string, [number, number], [number, number], [number, number]][] = [
  ["XS", [31, 33], [24, 26], [34, 36]],
  ["S", [33, 35], [26, 28], [36, 38]],
  ["M", [35, 38], [28, 31], [38, 41]],
  ["L", [38, 41], [31, 34], [41, 44]],
  ["XL", [41, 45], [34, 38], [44, 48]],
  ["XXL", [45, 49], [38, 42], [48, 52]],
];

export function SizeChart() {
  const [unit, setUnit] = useState<"in" | "cm">("in");
  const fmt = ([a, b]: [number, number]) =>
    unit === "in" ? `${a}–${b}` : `${Math.round(a * 2.54)}–${Math.round(b * 2.54)}`;
  const toggle = "aria-pressed:bg-foreground aria-pressed:text-background";

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold">Size chart ({unit === "in" ? "inches" : "cm"})</h2>
        <div className="inline-flex overflow-hidden rounded border text-sm">
          <button type="button" aria-pressed={unit === "in"} onClick={() => setUnit("in")} className={`px-4 py-2 ${toggle}`}>Inches</button>
          <button type="button" aria-pressed={unit === "cm"} onClick={() => setUnit("cm")} className={`px-4 py-2 ${toggle}`}>cm</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm tabular-nums">
          <thead className="border-b text-xs uppercase tracking-[0.15em] text-neutral-500">
            <tr><th className="py-3 pr-4">Size</th><th className="py-3 pr-4">Chest</th><th className="py-3 pr-4">Waist</th><th className="py-3">Hips</th></tr>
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
