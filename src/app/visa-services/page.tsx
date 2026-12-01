import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { InquiryVisaCard, TrendingVisaCard } from "@/components/VisaCards";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaBand, PrimaryButton, VisaSteps, WhatsAppButton } from "@/components/sections";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { otherVisas, trendingVisas, visaDisclaimer, visaHref, visas } from "@/data/visas";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: { absolute: "Visa Services from Pakistan | GG Travels & Tours" },
  description:
    "Apply for international visas with GG Travels & Tours. Get visa assistance for Malaysia, Thailand, Indonesia, Azerbaijan, UK, USA, Schengen, Turkey and other destinations.",
  alternates: { canonical: "/visa-services/" },
  openGraph: { images: [{ url: "/images/malaysia.webp", alt: "Petronas Twin Towers, Kuala Lumpur" }] },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Visa Services", path: "/visa-services/" },
];

const catalogLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Visa assistance",
  name: "Visa Services from Pakistan",
  provider: { "@id": `${site.url}/#organization` },
  areaServed: { "@type": "Country", name: "Pakistan" },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Visa destinations",
    itemListElement: visas.map((v) => ({
      "@type": "Offer",
      name: `${v.label} visa assistance`,
      url: `${site.url}${visaHref(v.slug)}`,
      ...(v.price ? { price: v.price.replace(/[^\d]/g, ""), priceCurrency: "PKR" } : {}),
    })),
  },
};

export default function Page() {
  return (
    <SiteShell>
      <JsonLd data={[breadcrumbLd(crumbs), catalogLd]} />
      <PageHero
        eyebrow="Visa Services"
        title="Visa services from Pakistan, handled end to end"
        intro="Clear prices, honest guidance and paperwork handled by specialists. Choose your destination below and apply on WhatsApp in under a minute."
        image="/images/hero-collage.webp"
        imageAlt="Collage of world landmarks"
        crumbs={crumbs}
      >
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-3">
          <PrimaryButton href="#trending" className="w-full" wrapperClassName="block sm:inline-block">Trending visas</PrimaryButton>
          <WhatsAppButton message="Hello GG Travels & Tours, I would like help with a visa application. Please share the next steps." />
        </div>
      </PageHero>

      <section id="trending" className="panel panel-light"><div className="mx-auto max-w-7xl scroll-mt-24 px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
        <SectionHeading
          eyebrow="🔥 Trending right now"
          title="Malaysia, Thailand, Indonesia & Azerbaijan"
          body="Our most-requested visas, with fixed prices and typical processing times."
        />
        <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4" gap={0.1}>
          {trendingVisas.map((v) => (
            <StaggerItem key={v.slug} className="h-full">
              <div id={v.slug} className="h-full scroll-mt-28">
                <TrendingVisaCard visa={v} />
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div></section>

      <section className="panel bg-mist py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="More destinations"
            title="Philippines, Vietnam, Uzbekistan, Georgia, Turkey, UK, USA & Schengen"
            body="Requirements and fees for these destinations change often, so we confirm the latest details with you directly. UK, USA and Schengen inquiries go to our dedicated specialist line."
          />
          <Stagger className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
            {otherVisas.map((v) => (
              <StaggerItem key={v.slug} className="h-full">
                <div id={v.slug} className="h-full scroll-mt-28">
                  <InquiryVisaCard visa={v} />
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-10 rounded-2xl border border-gold-400/40 bg-white p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-navy-900">UK, USA &amp; Schengen visa support</h2>
            <ul className="mt-4 grid gap-3 text-slate-ink/80 sm:grid-cols-3">
              <li><strong className="text-navy-900">Paperwork handling</strong> — UK, USA and Schengen</li>
              <li><strong className="text-navy-900">Free consultation</strong> — UK, USA and Schengen</li>
              <li><strong className="text-navy-900">Free interview training</strong> — USA visa only</li>
            </ul>
            <p className="mt-5 text-sm text-slate-brand">{visaDisclaimer}</p>
          </Reveal>
        </div>
      </section>

      <section className="panel grain relative overflow-hidden bg-navy-900 py-24 lg:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow="How it works" title="Your visa in four simple steps" />
          <div className="mt-14">
            <VisaSteps dark />
          </div>
          <Reveal className="mt-14 text-white/70">
            Planning a full trip? Browse our{" "}
            <Link href="/destinations/" className="inline-block py-1 font-semibold text-gold-400 underline-offset-4 hover:underline">popular destinations</Link> or{" "}
            <Link href="/contact/" className="inline-block py-1 font-semibold text-gold-400 underline-offset-4 hover:underline">ask for a free quote</Link>.
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
