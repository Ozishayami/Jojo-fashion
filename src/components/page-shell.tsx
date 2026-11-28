import { Footer } from "./footer";
import { Header } from "./nav";

export function PageShell({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <>
      <Header />
      <main className={`mx-auto w-full flex-1 px-4 py-12 md:py-16 ${wide ? "max-w-none" : "max-w-6xl"}`}>{children}</main>
      <Footer />
    </>
  );
}
