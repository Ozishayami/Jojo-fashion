import type { Metadata } from "next";
import Link from "next/link";
import { MeasureDiagram } from "@/components/measure-diagram";
import { MeasurementWorksheet } from "@/components/measurement-worksheet";
import { PageShell } from "@/components/page-shell";
import { SizeChart } from "@/components/size-chart";
import { GROUPS, MEASURES } from "@/lib/measurements";

export const metadata: Metadata = {
  title: "How to measure for a suit",
  description: "A simple step-by-step guide to taking your own measurements for a made-to-measure women's suit.",
};

const before = [
  ["A soft tape measure", "The bendy fabric kind, not a metal one. No tape? Use a piece of string and lay it against a ruler."],
  ["Light, fitted clothing", "A vest or thin top and leggings, plus the bra you'll wear under the suit."],
  ["A mirror, and a friend if you can", "You can do most of it alone; shoulders and back length are much easier with help."],
  ["Snug, not tight", "The tape should lie flat against your body without pressing in. Stand relaxed and breathe normally."],
  ["Measure twice", "If the two numbers differ, use the average. Write each one down as you go, or fill in the form below."],
];

export default function MeasurementsPage() {
  return (
    <PageShell>
      <div className="space-y-20">
        {/* Intro */}
        <section className="max-w-3xl space-y-5">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Made to measure</p>
          <h1 className="font-display text-4xl leading-tight sm:text-5xl">How to measure yourself for a suit</h1>
          <p className="text-lg text-neutral-600">
            A great suit starts with good numbers. Follow these {MEASURES.length} simple steps at home. It takes about ten minutes,
            and Jojo will cut your jacket, trousers or skirt to fit you exactly.
          </p>
          <div className="flex flex-wrap gap-x-8 gap-y-2 pt-2 text-xs uppercase tracking-[0.2em]">
            <span>{MEASURES.length} measurements</span>
            <span>About 10 minutes</span>
            <span>Inches or cm</span>
          </div>
        </section>

        {/* Before you start */}
        <section className="space-y-6">
          <h2 className="font-display text-3xl">Before you start</h2>
          <ol className="grid gap-px overflow-hidden rounded border bg-neutral-200 sm:grid-cols-2 lg:grid-cols-5">
            {before.map(([t, b], i) => (
              <li key={t} className="space-y-2 bg-white p-5">
                <p className="text-xs text-neutral-400">0{i + 1}</p>
                <h3 className="font-medium">{t}</h3>
                <p className="text-sm text-neutral-600">{b}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Diagram + steps */}
        <section className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-16">
          <div className="md:sticky md:top-24 md:self-start">
            <div className="rounded bg-neutral-50 p-6">
              <MeasureDiagram className="mx-auto h-auto w-full max-w-[300px]" />
            </div>
            <p className="mt-3 text-center text-xs text-neutral-500">Numbers on the figure match the steps.</p>
          </div>

          <div className="space-y-14">
            {GROUPS.map((g) => (
              <div key={g.id} className="space-y-2">
                <h2 className="font-display text-3xl">{g.title}</h2>
                <p className="text-sm text-neutral-500">{g.note}</p>
                <ol className="mt-4 divide-y border-y">
                  {MEASURES.filter((x) => x.group === g.id).map((x) => (
                    <li key={x.key} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5">
                      <span className="flex size-8 items-center justify-center rounded-full bg-black text-sm font-semibold text-white">
                        {MEASURES.indexOf(x) + 1}
                      </span>
                      <div className="space-y-2">
                        <h3 className="font-medium">{x.label}</h3>
                        <p className="text-neutral-700">{x.how}</p>
                        <p className="text-sm text-neutral-500">
                          <span className="font-medium text-neutral-700">Tip:</span> {x.tip}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        {/* Worksheet */}
        <section id="my-measurements" className="scroll-mt-24 space-y-6">
          <div className="max-w-2xl space-y-3">
            <h2 className="font-display text-3xl">Write them down here</h2>
            <p className="text-neutral-600">
              Fill in your numbers as you measure. Save them for your next order, or send them straight to Jojo on WhatsApp.
            </p>
          </div>
          <MeasurementWorksheet />
        </section>

        <SizeChart />

        <section className="rounded bg-neutral-900 px-6 py-12 text-center text-white md:px-12">
          <h2 className="font-display text-3xl sm:text-4xl">Rather we measured you?</h2>
          <p className="mx-auto mt-3 max-w-xl text-white/80">
            Book a fitting at the studio. We&apos;ll take every measurement, talk through fabric and style, and fit your suit before it&apos;s finished.
          </p>
          <Link href="/visit-us" className="mt-6 inline-block bg-white px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-black hover:bg-white/85">
            Book a fitting
          </Link>
        </section>
      </div>
    </PageShell>
  );
}
