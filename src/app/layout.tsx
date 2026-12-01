import type { Metadata } from "next";
import { Bodoni_Moda, Geist } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { announcement, site } from "@/lib/site";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni" });

export const metadata: Metadata = {
  title: { default: site.name, template: `%s · ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geist.variable} ${bodoni.variable}`} suppressHydrationWarning>
      <head>
        {/* Hide the New Drop bar before first paint if this drop was dismissed. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("jojos-announcement-closed")===${JSON.stringify(announcement.id)})document.documentElement.dataset.barClosed=""}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-svh flex-col">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
