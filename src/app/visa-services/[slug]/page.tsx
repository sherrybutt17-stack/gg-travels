import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, FileText, MessageCircle, ShieldCheck, Wallet } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { InquiryForm } from "@/components/InquiryForm";
import { TrendingBadge, VisaLinkCard } from "@/components/VisaCards";
import { WhatsAppIcon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { VisaSteps } from "@/components/sections";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { getVisa, visaDisclaimer, visaHref, visas } from "@/data/visas";
import { phones, site, whatsapp } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return visas.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata(props: PageProps<"/visa-services/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const v = getVisa(slug);
  if (!v) return {};
  const article = /^[aeiou]/i.test(v.label) ? "an" : "a";
  const description = v.price
    ? `Apply for ${article} ${v.label} visa from Pakistan with GG Travels & Tours. Price ${v.price}, processing ${v.processing}. Apply on WhatsApp ${phones[v.whatsapp].display}.`
    : v.benefits
      ? `${v.label} visa help from Pakistan: ${v.benefits.join(", ").toLowerCase()}. Latest requirements and fees on WhatsApp ${phones[v.whatsapp].display}.`
      : `${v.label} visa assistance from Pakistan by GG Travels & Tours. Get the latest requirements, fees and processing times on WhatsApp ${phones[v.whatsapp].display}.`;
  return {
    title: `${v.label} Visa from Pakistan`,
    description,
    alternates: { canonical: visaHref(v.slug) },
    openGraph: {
      images: [v.image ? { url: v.image, alt: v.alt } : { url: "/images/hero-collage.webp", alt: "World landmarks collage — GG Travels & Tours" }],
    },
  };
}

export default async function Page(props: PageProps<"/visa-services/[slug]">) {
  const { slug } = await props.params;
  const v = getVisa(slug);
  if (!v) notFound();

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Visa Services", path: "/visa-services/" },
    { name: `${v.label} Visa`, path: visaHref(v.slug) },
  ];
  const others = visas.filter((x) => x.slug !== v.slug).slice(0, 4);
  const intro = v.trending
    ? `Fast, guided ${v.label} visa applications from Pakistan — ${v.price}, typically ${v.processing!.toLowerCase()}.`
    : `Expert help with your ${v.label} visa application from Pakistan. Message us for the latest requirements, fees and processing times.`;

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Visa assistance",
    name: `${v.label} visa assistance from Pakistan`,
    provider: { "@id": `${site.url}/#organization` },
    areaServed: { "@type": "Country", name: "Pakistan" },
    url: `${site.url}${visaHref(v.slug)}`,
    ...(v.price
      ? { offers: { "@type": "Offer", price: v.price.replace(/[^\d]/g, ""), priceCurrency: "PKR", description: `Processing: ${v.processing}` } }
      : {}),
  };

  return (
    <SiteShell>
      <JsonLd data={[breadcrumbLd(crumbs), serviceLd]} />
      <PageHero
        eyebrow={`${v.region} · Visa`}
        title={`${v.label} Visa from Pakistan`}
        intro={intro}
        image={v.image}
        imageAlt={v.alt}
        big={v.image ? undefined : v.flag}
        crumbs={crumbs}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {v.trending && <TrendingBadge />}
          <a
            href={whatsapp(v.whatsapp, v.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-whatsapp px-7 font-semibold text-white transition hover:brightness-110"
          >
            <WhatsAppIcon className="size-5" /> {v.trending ? v.cta : `Inquire about ${v.label} visa`}
          </a>
        </div>
      </PageHero>

      <section className="panel panel-light"><div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-28">
        <div className="lg:col-span-7">
          {v.trending ? (
            <>
              <div>
                <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">{v.label} visa at a glance</h2>
              </div>
              <div>
                <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl bg-mist p-6">
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-brand"><Wallet className="size-4" /> Price</dt>
                    <dd className="mt-2 font-display text-4xl font-bold text-navy-900">{v.price}</dd>
                  </div>
                  <div className="rounded-2xl bg-mist p-6">
                    <dt className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-brand"><Clock className="size-4" /> Processing time</dt>
                    <dd className="mt-2 font-display text-2xl font-semibold text-navy-900">{v.processing}</dd>
                  </div>
                </dl>
              </div>
              <Reveal delay={0.1} className="mt-10">
                <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy-900"><FileText className="size-5 text-sky-700" /> Required documents</h3>
                {v.documents ? (
                  <ul className="mt-5 space-y-3">
                    {v.documents.map((d) => (
                      <li key={d} className="flex items-center gap-3 rounded-2xl border border-navy-900/8 bg-white px-5 py-4 text-slate-ink shadow-soft">
                        <Check className="size-5 shrink-0 text-sky-700" /> {d}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-4 text-lg text-slate-ink/75">{v.documentsNote} Message us on WhatsApp and we&apos;ll send you the current checklist.</p>
                )}
              </Reveal>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">How we help with your {v.label} visa</h2>
                <p className="mt-5 text-lg leading-relaxed text-slate-ink/70">
                  Visa rules, fees and processing times for {v.label} change regularly, so we confirm the latest requirements with you
                  directly before you apply. Send us a message and our team will guide you through every step.
                </p>
              </div>
              {v.benefits && (
                <Reveal delay={0.1} className="mt-10">
                  <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-navy-900"><ShieldCheck className="size-5 text-gold-600" /> Included with our {v.label} visa service</h3>
                  <ul className="mt-5 space-y-3">
                    {v.benefits.map((b) => (
                      <li key={b} className="flex items-center gap-3 rounded-2xl border border-navy-900/8 bg-white px-5 py-4 text-slate-ink shadow-soft">
                        <Check className="size-5 shrink-0 text-gold-600" /> {b}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
              <Reveal delay={0.15} className="mt-10 flex items-start gap-3 rounded-2xl bg-mist p-5 text-slate-ink/75">
                <MessageCircle className="mt-0.5 size-5 shrink-0 text-sky-700" />
                <p>
                  {v.label} visa inquiries are handled on <strong className="text-navy-900">{phones[v.whatsapp].display}</strong>
                  {v.whatsapp === "premium" ? " — our dedicated UK, USA & Schengen line." : "."}
                </p>
              </Reveal>
            </>
          )}
          <p className="mt-8 text-sm text-slate-brand">{visaDisclaimer}</p>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-[20px] bg-white p-6 shadow-lift ring-1 ring-navy-900/5 sm:p-8 lg:sticky lg:top-28">
            <h2 className="font-display text-2xl font-semibold text-navy-900">Apply for your {v.label} visa</h2>
            <p className="mt-2 text-sm text-slate-brand">Fastest on WhatsApp — or send the form and we&apos;ll call you back.</p>
            <a
              href={whatsapp(v.whatsapp, v.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex min-h-13 items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 font-semibold text-white transition hover:brightness-110"
            >
              <WhatsAppIcon className="size-5" /> WhatsApp {phones[v.whatsapp].display}
            </a>
            <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-widest text-slate-brand">
              <span className="h-px flex-1 bg-navy-900/10" /> or <span className="h-px flex-1 bg-navy-900/10" />
            </div>
            <InquiryForm variant="compact" />
          </div>
        </div>
      </div></section>

      <section className="panel grain relative overflow-hidden bg-navy-900 py-24">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading dark eyebrow="How it works" title="Your visa in four simple steps" />
          <div className="mt-14">
            <VisaSteps dark />
          </div>
        </div>
      </section>

      <section className="panel panel-light"><div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading eyebrow="Explore more" title="Other visa destinations" />
          <Link href="/visa-services/" className="font-semibold text-navy-900 underline-offset-4 hover:underline">
            All 12 visa services
          </Link>
        </div>
        <Stagger className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
          {others.map((o) => (
            <StaggerItem key={o.slug} className="h-full">
              <VisaLinkCard visa={o} />
            </StaggerItem>
          ))}
        </Stagger>
      </div></section>
    </SiteShell>
  );
}
