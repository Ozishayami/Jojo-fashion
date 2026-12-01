import type { Metadata } from "next";
import { InfiniteLookbook } from "@/components/infinite-lookbook";
import { Monogram } from "@/components/logo";
import { Header } from "@/components/nav";
import { lookbook } from "@/lib/site";

export const metadata: Metadata = { title: "Lookbook" };

export default function LookbookPage() {
  return (
    <div className="flex h-svh flex-col overflow-hidden">
      <Header />
      <main className="relative min-h-0 flex-1 bg-white">
        <InfiniteLookbook photos={lookbook} />
        <div className="pointer-events-none absolute bottom-4 left-4 bg-white/90 px-4 py-3 shadow-sm backdrop-blur md:bottom-6 md:left-6">
          <h1 className="flex items-center gap-2 font-display text-3xl leading-none md:text-4xl">
            <Monogram className="h-7 w-auto md:h-8" />
            Lookbook
          </h1>
          <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-neutral-500">Drag or scroll to explore</p>
        </div>
      </main>
    </div>
  );
}
