import type { Metadata } from "next";
import { Header } from "@/components/nav";
import { LookbookStrip } from "@/components/lookbook-strip";
import { lookbook } from "@/lib/site";

export const metadata: Metadata = { title: "Lookbook" };

export default function LookbookPage() {
  return (
    <>
      <Header />
      <main className="flex h-[calc(100svh-57px)] min-h-[520px] flex-col gap-6 py-6">
        <h1 className="flex items-center gap-2.5 px-4 font-display text-3xl leading-none md:px-7 md:text-4xl">
          Drag or scroll to explore <span aria-hidden>→</span>
        </h1>
        <div className="min-h-0 flex-1">
          <LookbookStrip looks={lookbook} />
        </div>
      </main>
    </>
  );
}
