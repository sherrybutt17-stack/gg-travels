import type { Metadata } from "next";
import Image from "next/image";
import { Compass, HeartHandshake, MessageCircle, ShieldCheck } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { CountUp, MaskReveal, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaBand, TestimonialGrid } from "@/components/sections";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { stats } from "@/config/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "GG Travels & Tours: a Pakistan-based travel boutique for tailor-made trips and visa consulting. 10,000+ happy travelers, 50+ destinations, 24/7 support.",
  alternates: { canonical: "/about/" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about/" },
];

// Values are drawn from commitments already stated on the original site (FAQ, enquiry copy).
// TODO(client): add founding story, team and office details when supplied — do not invent them.
const values = [
  { icon: Compass, title: "Tailor-made by default", body: "80% of our bookings are tailor-made around your dates, budget and preferences." },
  { icon: ShieldCheck, title: "Honest visa guidance", body: "From documentation to interview prep, we manage your end-to-end visa journey — with clear expectations." },
  { icon: MessageCircle, title: "Always reachable", body: "Our travel desk is one WhatsApp away, with 24/7 customer support." },
  { icon: HeartHandshake, title: "Every detail handled", body: "Flights, hotels, transfers and tours — fully managed by our specialists." },
];

export default function Page() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PageHero
        eyebrow="About GG Travels & Tours"
        title="Explore more. Travel better."
        intro="We're a Pakistan-based travel boutique for people who want more from a journey — handpicked destinations, honest visa guidance and every detail handled."
        image="/images/uzbekistan.webp"
        imageAlt="The Registan, Samarkand, Uzbekistan"
        crumbs={crumbs}
      />

      <section className="panel panel-light"><div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-32">
        <div>
          <SectionHeading
            eyebrow="Who we are"
            title="From Bangkok beaches to Cappadocia skies"
            body="GG Travels & Tours plans tailor-made international trips and provides worldwide visa consulting for travelers from Pakistan. Whether it's a family holiday in Dubai, a honeymoon in Bali or a visa for your next business trip, our specialists take care of the details so you can focus on the journey."
          />
          <dl className="mt-12 grid grid-cols-2 gap-6">
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-mist p-5">
                <dd className="font-display text-4xl font-semibold text-navy-900"><CountUp to={s.value} suffix={s.suffix} /></dd>
                <dt className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-brand">{s.label}</dt>
              </div>
            ))}
          </dl>
        </div>
        <MaskReveal className="relative aspect-[4/5] overflow-hidden rounded-[20px] shadow-lift">
          <Image src="/images/bali-terraces.webp" alt="Lush green rice terraces and palm trees in Bali" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
        </MaskReveal>
      </div></section>

      <section className="panel grain relative overflow-hidden bg-navy-900 py-24 lg:py-28">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow="What we stand for" title="How we look after every traveler" />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" gap={0.08}>
            {values.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title}>
                <div className="h-full rounded-2xl border border-white/10 bg-white/5 p-6">
                  <Icon className="size-7 text-gold-400" />
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="panel bg-mist py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeading align="center" eyebrow="Testimonials" title="What others are saying" />
          </Reveal>
          <div className="mt-12">
            <TestimonialGrid />
          </div>
        </div>
      </section>

      <CtaBand />
    </SiteShell>
  );
}
