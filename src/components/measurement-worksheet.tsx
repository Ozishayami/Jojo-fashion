"use client";

import { useEffect, useState } from "react";
import { describe, GROUPS, loadProfile, MEASURES, saveProfile, type Measurements } from "@/lib/measurements";
import { whatsappHref } from "@/lib/site";

/** Fill in once, saved on this device and reused on every product page. */
export function MeasurementWorksheet() {
  const [m, setM] = useState<Measurements>({ unit: "in" });
  const [name, setName] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const p = loadProfile();
    if (p) setM(p);
  }, []);

  const set = (patch: Partial<Measurements>) => {
    setM((prev) => ({ ...prev, ...patch }));
    setSaved(false);
  };

  const filled = MEASURES.filter((x) => m[x.key]).length;
  const toggle = "aria-pressed:bg-foreground aria-pressed:text-background";
  const input = "w-full rounded-sm border px-3 py-2 text-base outline-none focus:border-black";

  const message = [
    "Hello Jojo's Fashion, here are my measurements for a suit:",
    describe(m),
    m.notes ? `Notes: ${m.notes}` : "",
    name ? `Name: ${name}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        saveProfile(m);
        setSaved(true);
      }}
      className="space-y-8 rounded border p-5 md:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-neutral-600">
          {filled} of {MEASURES.length} filled in
        </p>
        <div className="inline-flex overflow-hidden rounded border text-sm">
          {(["in", "cm"] as const).map((u) => (
            <button key={u} type="button" aria-pressed={m.unit === u} onClick={() => set({ unit: u })} className={`px-4 py-2 ${toggle}`}>
              {u === "in" ? "Inches" : "cm"}
            </button>
          ))}
        </div>
      </div>

      {GROUPS.map((g) => (
        <fieldset key={g.id} className="space-y-3">
          <legend className="mb-3 text-xs uppercase tracking-[0.2em] text-neutral-500">{g.title}</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {MEASURES.filter((x) => x.group === g.id).map((x) => (
              <label key={x.key} className="block space-y-1 text-sm">
                <span>
                  <span className="text-neutral-400">{MEASURES.indexOf(x) + 1}.</span> {x.label}
                </span>
                <input type="number" inputMode="decimal" min={0} step="0.25" value={m[x.key] ?? ""} onChange={(e) => set({ [x.key]: e.target.value })} className={input} />
              </label>
            ))}
          </div>
        </fieldset>
      ))}

      <div className="grid gap-3 sm:grid-cols-3">
        <label className="block space-y-1 text-sm">
          <span>Height (optional)</span>
          <input type="number" inputMode="decimal" min={0} value={m.height ?? ""} onChange={(e) => set({ height: e.target.value })} className={input} />
        </label>
        <label className="block space-y-1 text-sm sm:col-span-2">
          <span>Your name (optional)</span>
          <input value={name} onChange={(e) => setName(e.target.value)} className={input} />
        </label>
        <label className="block space-y-1 text-sm sm:col-span-3">
          <span>Notes for the tailor (optional)</span>
          <textarea
            rows={2}
            value={m.notes ?? ""}
            onChange={(e) => set({ notes: e.target.value })}
            placeholder="e.g. I prefer a longline jacket; trousers to wear with heels"
            className={input}
          />
        </label>
      </div>

      <div className="flex flex-col gap-3 text-xs uppercase tracking-[0.2em] sm:flex-row">
        <button type="submit" className="bg-foreground px-6 py-3.5 text-background hover:opacity-90">
          {saved ? "Saved ✓" : "Save my measurements"}
        </button>
        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noreferrer"
          aria-disabled={filled === 0}
          className="border border-foreground px-6 py-3.5 text-center hover:bg-neutral-100 aria-disabled:pointer-events-none aria-disabled:opacity-40"
        >
          Send to Jojo on WhatsApp
        </a>
      </div>
      <p className="text-sm text-neutral-500">
        Saved measurements stay on this device and fill in automatically when you choose &ldquo;Make it to my measurements&rdquo; on any piece.
      </p>
    </form>
  );
}
