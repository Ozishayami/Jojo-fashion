import type { Metadata } from "next";
import { Bodoni_Moda, Geist } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { site } from "@/lib/site";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${bodoni.variable}`}>
      <body className="flex min-h-svh flex-col">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
