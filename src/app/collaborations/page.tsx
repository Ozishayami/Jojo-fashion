import type { Metadata } from "next";
import Image from "next/image";
import { PageShell } from "@/components/page-shell";
import { images, site, whatsappHref } from "@/lib/site";

export const metadata: Metadata = { title: "Collaborations" };

const cards = [
  {
    title: "Be a Partner",
    body: `Two names, one release. We co-design a limited capsule with brands we believe in, launch it to both communities and give it a home of its own on ${site.name}.`,
    image: images.collabPartner,
    message: "Hello, I'd like to talk about a partnership.",
  },
  {
    title: "Be a Sponsor",
    body: "Put your name behind what we make next: our shows, shoots and events. Sponsors are seen, credited and part of the story from day one.",
    image: images.collabSponsor,
    message: "Hello, I'd like to talk about sponsorship.",
  },
];

export default function CollaborationsPage() {
  return (
    <PageShell>
      <div className="space-y-12">
        <div className="max-w-2xl space-y-4">
          <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Work with us</p>
          <h1 className="font-display text-4xl sm:text-5xl">Collaborations</h1>
          <p className="text-neutral-600">
            We build with people who care about the details as much as we do. Make something with us, or help us put on the next show.
          </p>
        </div>
        <div className="grid gap-12 md:grid-cols-2">
          {cards.map((c) => (
            <a key={c.title} href={whatsappHref(c.message)} target="_blank" rel="noreferrer" className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-200">
                <Image src={c.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover object-[center_22%] transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <h2 className="mt-4 font-display text-3xl">{c.title}</h2>
              <p className="mt-2 text-neutral-600">{c.body}</p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] group-hover:underline">Get in touch ›</p>
            </a>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
