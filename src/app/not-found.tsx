import Link from "next/link";
import { PageShell } from "@/components/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <div className="space-y-6 py-20 text-center">
        <h1 className="font-display text-5xl">Page not found</h1>
        <Link href="/shop" className="inline-block text-xs uppercase tracking-[0.2em] underline underline-offset-4">Back to the shop ›</Link>
      </div>
    </PageShell>
  );
}
