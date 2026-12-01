import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header overDark />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <aside aria-label="Quick contact">
        <FloatingWhatsApp />
      </aside>
    </>
  );
}
