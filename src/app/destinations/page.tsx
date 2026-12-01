import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaBand, DestinationCard, PrimaryButton } from "@/components/sections";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { destinations, destinationsIntro } from "@/data/content";
import { getVisa, visaHref } from "@/data/visas";

export const metadata: Metadata = {
  title: "Popular Destinations",
  description:
    "Top destinations from Pakistan — Thailand, Malaysia, Singapore, Bali, Turkey, Dubai, Azerbaijan & Uzbekistan — with best times to visit and visa help.",
  alternates: { canonical: "/destinations/" },
  openGraph: { images: [{ url: "/images/bali.webp", alt: "Kelingking Beach, Bali" }] },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Destinations", path: "/destinations/" },
];

const visaFor: Record<string, string> = { bali: "indonesia" };

export default function Page() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PageHero
        eyebrow="Destinations"
        title="Places our travelers love most"
        intro={destinationsIntro}
        image="/images/thailand-islands.webp"
        imageAlt="Longtail boats beneath limestone islands at sunset, Phi Phi, Thailand"
        crumbs={crumbs}
      />

      <section className="panel panel-light"><div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-28">
        <h2 className="sr-only">All destinations</h2>
        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
          {destinations.map((d) => {
            const visa = getVisa(visaFor[d.slug] ?? d.slug);
            return (
              <StaggerItem key={d.slug}>
                <div id={d.slug} className="scroll-mt-28">
                  <DestinationCard d={d} />
                  {/* Every tile gets the same bar underneath so rows stay aligned */}
                  <Link
                    href={visa ? visaHref(visa.slug) : "/contact/"}
                    className="mt-3 flex min-h-12 items-center justify-between rounded-xl border border-navy-900/8 bg-white px-4 text-sm font-semibold text-navy-900 transition hover:border-gold-400 hover:bg-gold-400/15"
                  >
                    {visa ? (
                      <span>
                        <span aria-hidden>{visa.flag}</span> {visa.label} visa
                        {visa.price ? <span className="font-normal text-slate-brand"> · {visa.price}</span> : null}
                      </span>
                    ) : (
                      <span>Plan a {d.name} trip</span>
                    )}
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div></section>

      <section className="panel bg-mist py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-end lg:px-8">
          <SectionHeading
            eyebrow="Tailor-made"
            title="Don't see your dream destination?"
            body="We arrange trips to 50+ destinations, and most of our bookings are tailor-made. Share your dates, budget and preferences and we'll design it around you."
          />
          <Reveal className="flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="/contact/">Plan My Trip</PrimaryButton>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
