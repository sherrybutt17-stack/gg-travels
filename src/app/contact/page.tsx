import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { InquiryForm } from "@/components/InquiryForm";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import { Reveal } from "@/components/motion";
import { JsonLd, breadcrumbLd } from "@/components/JsonLd";
import { generalWhatsAppMessage, phones, site, socialsReady, whatsapp } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact GG Travels & Tours: WhatsApp ${phones.general.display} (general) or ${phones.premium.display} (UK, USA & Schengen), or email ${site.email}.`,
  alternates: { canonical: "/contact/" },
};

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact/" },
];

const premiumMessage = "Hello GG Travels & Tours, I would like to inquire about UK, USA or Schengen visa services.";

export default function Page() {
  return (
    <SiteShell>
      <JsonLd data={breadcrumbLd(crumbs)} />
      <PageHero
        eyebrow="Contact Us"
        title="Let's plan your next journey"
        intro="Free consultation, no obligation. Reach us on WhatsApp for the fastest reply, or send the form and our team will contact you shortly."
        image="/images/dubai.webp"
        imageAlt="Dubai skyline at twilight"
        crumbs={crumbs}
      />

      <section className="panel panel-light"><div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8 lg:py-28">
        {/* Left: contact information */}
        <div className="lg:col-span-5">
          <Reveal>
            <h2 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">Get in touch</h2>
            <p className="mt-3 text-slate-ink/65">Our travel desk replies fastest on WhatsApp.</p>
          </Reveal>

          <div className="mt-8 space-y-4">
            <Reveal delay={0.05} className="rounded-2xl border border-navy-900/8 bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-700">General, tours &amp; visas</p>
              <a href={`tel:${phones.general.tel}`} className="mt-2 flex items-center gap-3 font-display text-2xl font-semibold text-navy-900 hover:text-sky-700">
                <Phone className="size-5" /> {phones.general.display}
              </a>
              <a
                href={whatsapp("general", generalWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 font-semibold text-white transition hover:brightness-110"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp {phones.general.display}
              </a>
            </Reveal>

            <Reveal delay={0.1} className="rounded-2xl border border-gold-400/40 bg-white p-5 shadow-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-700">UK, USA &amp; Schengen visas</p>
              <a href={`tel:${phones.premium.tel}`} className="mt-2 flex items-center gap-3 font-display text-2xl font-semibold text-navy-900 hover:text-sky-700">
                <Phone className="size-5" /> {phones.premium.display}
              </a>
              <a
                href={whatsapp("premium", premiumMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 font-semibold text-white transition hover:brightness-110"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp {phones.premium.display}
              </a>
            </Reveal>

            <Reveal delay={0.15} className="space-y-4 rounded-2xl bg-mist p-5">
              <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all font-medium text-navy-900 hover:text-sky-700">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white"><Mail className="size-5 text-sky-700" /></span>
                {site.email}
              </a>
              <SocialRow label="Instagram" href={site.instagram} ready={socialsReady.instagram} icon={<InstagramIcon className="size-5 text-sky-700" />} />
              <SocialRow label="Facebook" href={site.facebook} ready={socialsReady.facebook} icon={<FacebookIcon className="size-5 text-sky-700" />} />
              <p className="flex items-center gap-3 font-medium text-navy-900">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white"><MapPin className="size-5 text-sky-700" /></span>
                {site.address ?? site.addressPlaceholder}
              </p>
              <p className="flex items-center gap-3 font-medium text-navy-900">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white"><Clock className="size-5 text-sky-700" /></span>
                24/7 WhatsApp support
              </p>
            </Reveal>
          </div>
        </div>

        {/* Right: inquiry form */}
        <Reveal delay={0.1} className="h-fit rounded-[20px] bg-white p-6 shadow-lift ring-1 ring-navy-900/5 sm:p-10 lg:sticky lg:top-28 lg:col-span-7">
          <h2 className="font-display text-3xl font-semibold text-navy-900">Send an inquiry</h2>
          <p className="mt-2 text-slate-brand">Fields marked * are required. We usually reply within 2 hours.</p>
          <div className="mt-8">
            <InquiryForm variant="full" />
          </div>
        </Reveal>
      </div></section>
    </SiteShell>
  );
}

function SocialRow({ label, href, ready, icon }: { label: string; href: string; ready: boolean; icon: React.ReactNode }) {
  const inner = (
    <>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white">{icon}</span>
      {label}
      {!ready && <span className="text-sm font-normal text-slate-brand">(link coming soon)</span>}
    </>
  );
  return ready ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-medium text-navy-900 hover:text-sky-700">
      {inner}
    </a>
  ) : (
    <p className="flex items-center gap-3 font-medium text-navy-900">{inner}</p>
  );
}
