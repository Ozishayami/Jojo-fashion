import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { SizeChart } from "@/components/size-chart";

export const metadata: Metadata = { title: "Measurements" };

const steps = [
  ["Chest", "Measure around the fullest part of your chest or bust, keeping the tape under your arms and level across your back."],
  ["Waist", "Measure around your natural waistline, the narrowest part of your torso. Keep the tape comfortably loose."],
  ["Hips", "Stand with feet together and measure around the fullest part of your hips and seat."],
  ["Inseam", "Measure from the top of your inner thigh down to the bottom of your ankle."],
  ["Sleeve", "With your arm relaxed, measure from the centre back of your neck, over the shoulder, down to your wrist."],
];

export default function MeasurementsPage() {
  return (
    <PageShell>
      <div className="mx-auto max-w-3xl space-y-14">
        <section className="space-y-4">
          <h1 className="font-display text-4xl">How to take your measurements</h1>
          <p className="text-neutral-600">
            Use a soft measuring tape and wear light clothing. Measure in inches or centimetres. Keep the tape snug but not
            tight, and compare your numbers with the size chart below.
          </p>
        </section>
        <section>
          <ol className="divide-y border-y">
            {steps.map(([title, body], i) => (
              <li key={title} className="grid grid-cols-[3rem_1fr] gap-4 py-5">
                <span className="font-display text-3xl leading-none">{i + 1}</span>
                <div className="space-y-1">
                  <h2 className="font-medium">{title}</h2>
                  <p className="text-neutral-600">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        <SizeChart />
        <p className="text-neutral-600">
          Between sizes, or want it made to your exact numbers? Add your measurements on any product, or{" "}
          <Link href="/visit-us" className="underline underline-offset-4">book a fitting at the studio</Link>.
        </p>
      </div>
    </PageShell>
  );
}
