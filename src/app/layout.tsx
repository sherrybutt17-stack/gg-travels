import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Providers } from "@/components/Providers";
import { site } from "@/config/site";
import { JsonLd, organizationLd } from "@/components/JsonLd";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  referrer: "strict-origin-when-cross-origin",
  title: {
    default: "GG Travels & Tours | Visa Services & Tailor-Made Trips from Pakistan",
    template: "%s | GG Travels & Tours",
  },
  description:
    "Visa assistance and tailor-made international trips from Pakistan — Thailand, Malaysia, Indonesia, Azerbaijan, Turkey, Dubai, UK, USA, Schengen and more.",
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/icon.png` },
  openGraph: {
    type: "website",
    siteName: site.name,
    images: [{ url: "/images/hero-collage.webp", width: 1536, height: 1024, alt: "World landmarks collage — GG Travels & Tours" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#02264a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-slate-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-gold-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-navy-900">
          Skip to content
        </a>
        <JsonLd data={organizationLd} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
