import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/page-shell";
import { images, site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = { title: "Visit Us" };

export default function VisitUsPage() {
  const h2 = "text-xs uppercase tracking-[0.2em] text-neutral-500";
  return (
    <PageShell>
      <div className="grid gap-10 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[3/4] overflow-hidden rounded bg-neutral-200">
          <Image src={images.studio} alt={`${site.name} studio`} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="space-y-10 md:py-6">
          <div className="space-y-4">
            <h1 className="font-display text-4xl sm:text-5xl">Visit Us</h1>
            <p className="text-neutral-600">Come in for a fitting. We&apos;ll take your measurements and help you find the right size, or make it to fit.</p>
          </div>
          <section className="space-y-2">
            <h2 className={h2}>Address</h2>
            <p>{site.address.studio}</p>
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <a href={site.address.mapsUrl} target="_blank" rel="noreferrer" className="inline-block pt-1 text-sm underline underline-offset-4">Get directions ↗</a>
          </section>
          <section className="space-y-2">
            <h2 className={h2}>Opening hours</h2>
            <dl className="grid max-w-xs grid-cols-2 gap-y-1">
              {site.hours.map((h) => (
                <div key={h.days} className="contents">
                  <dt>{h.days}</dt>
                  <dd className="text-right text-neutral-600">{h.time}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="space-y-2">
            <h2 className={h2}>Contact</h2>
            <p><a href={telHref} className="hover:underline">{site.phone}</a></p>
            <p><a href={whatsappHref("Hello, I'd like to book a fitting.")} target="_blank" rel="noreferrer" className="hover:underline">WhatsApp us to book a fitting</a></p>
            <p className="flex gap-5">
              <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:underline">Instagram ↗</a>
              <a href={site.tiktok} target="_blank" rel="noreferrer" className="hover:underline">TikTok ↗</a>
            </p>
          </section>
        </div>
      </div>
    </PageShell>
  );
}
