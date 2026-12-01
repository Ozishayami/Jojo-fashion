import type { Metadata } from "next";
import { InfiniteLookbook } from "@/components/infinite-lookbook";
import { JojoLogo } from "@/components/logo";
import { Header } from "@/components/nav";
import { lookbook } from "@/lib/site";

export const metadata: Metadata = { title: "Lookbook" };

export default function LookbookPage() {
  return (
    <div className="flex h-svh flex-col overflow-hidden">
      <Header />
      <main className="relative min-h-0 flex-1 bg-white">
        <InfiniteLookbook photos={lookbook} />
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-4 bg-[#0f1624] px-4 py-3 text-white shadow-lg md:bottom-6 md:left-6 md:gap-5 md:px-5 md:py-4">
          <JojoLogo className="h-14 w-auto md:h-16" />
          <div>
            <h1 className="font-display text-3xl leading-none md:text-4xl">Lookbook</h1>
            <p className="mt-1.5 text-[10px] uppercase tracking-[0.2em] text-white/60">Drag or scroll to explore</p>
          </div>
        </div>
      </main>
    </div>
  );
}
