import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/data/content";

export const metadata: Metadata = {
  title: { absolute: "GG Travels & Tours | Visa Services & Tailor-Made Trips from Pakistan" },
  description:
    "Visa services and tailor-made trips from Pakistan. Malaysia & Thailand visas PKR 20,000, Indonesia PKR 28,000, Azerbaijan PKR 15,000, plus UK, USA & Schengen.",
  alternates: { canonical: "/" },
};

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Page() {
  return (
    <SiteShell>
      <JsonLd data={faqLd} />
      <HomePage />
    </SiteShell>
  );
}
