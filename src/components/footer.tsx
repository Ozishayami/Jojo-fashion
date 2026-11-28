import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-8 text-sm text-neutral-500">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-1">
          <Link href="/#about" className="hover:text-black">About</Link>
          <Link href="/shop" className="hover:text-black">Shop</Link>
          <Link href="/lookbook" className="hover:text-black">Lookbook</Link>
          <Link href="/visit-us" className="hover:text-black">Visit Us</Link>
          <Link href="/collaborations" className="hover:text-black">Collaborations</Link>
          <Link href="/measurements" className="hover:text-black">Measurements</Link>
          <a href={site.instagram} target="_blank" rel="noreferrer" className="hover:text-black">Instagram</a>
          <a href={site.tiktok} target="_blank" rel="noreferrer" className="hover:text-black">TikTok</a>
        </nav>
      </div>
    </footer>
  );
}
