import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { phones, site, socialsReady, whatsapp, generalWhatsAppMessage } from "@/config/site";
import { Logo } from "./Logo";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Destinations", href: "/destinations/" },
  { label: "Visa Services", href: "/visa-services/" },
  { label: "Contact Us", href: "/contact/" },
];

export function Footer() {
  return (
    <footer className="panel grain relative mb-2.5 bg-navy-950 text-white md:mb-3">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-sky-500/20 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light />
            <p className="mt-6 max-w-sm text-pretty text-white/65">
              Tailor-made trips and worldwide visa consulting from Pakistan. Explore more, travel better.
            </p>
            <div className="mt-6 flex gap-3">
              <SocialLink href={site.instagram} ready={socialsReady.instagram} label="Instagram">
                <InstagramIcon className="size-5" />
              </SocialLink>
              <SocialLink href={site.facebook} ready={socialsReady.facebook} label="Facebook">
                <FacebookIcon className="size-5" />
              </SocialLink>
              <a
                href={whatsapp("general", generalWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-whatsapp hover:bg-whatsapp hover:text-white"
              >
                <WhatsAppIcon className="size-5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Explore</h2>
            <ul className="mt-4 space-y-1">
              {footerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1 text-white/75 transition hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">Get in touch</h2>
            <ul className="mt-5 space-y-4 text-white/80">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-5 shrink-0 text-gold-400" />
                <span>
                  <a href={`tel:${phones.general.tel}`} className="inline-block py-1 hover:text-white">{phones.general.display}</a>
                  <span className="text-white/45"> · General &amp; tours</span>
                  <br />
                  <a href={`tel:${phones.premium.tel}`} className="inline-block py-1 hover:text-white">{phones.premium.display}</a>
                  <span className="text-white/45"> · UK, USA &amp; Schengen</span>
                </span>
              </li>
              <li className="flex gap-3">
                <WhatsAppIcon className="mt-0.5 size-5 shrink-0 text-gold-400" />
                <span className="flex flex-wrap gap-x-3">
                  <a href={whatsapp("general", generalWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="inline-block py-1 hover:text-white">
                    WhatsApp {phones.general.display}
                  </a>
                  <a
                    href={whatsapp("premium", "Hello GG Travels & Tours, I would like to inquire about UK, USA or Schengen visa services.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block py-1 hover:text-white"
                  >
                    WhatsApp {phones.premium.display}
                  </a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-5 shrink-0 text-gold-400" />
                <a href={`mailto:${site.email}`} className="inline-block break-all py-1 hover:text-white">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-5 shrink-0 text-gold-400" />
                <span>{site.address ?? site.addressPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} GG Travels &amp; Tours. All rights reserved.</p>
          <p>
            Visa approval is at the sole discretion of the embassy or consulate. ·{" "}
            <Link href="/photo-credits/" className="inline-block py-1 underline-offset-4 hover:text-white hover:underline">Photo credits</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, ready, label, children }: { href: string; ready: boolean; label: string; children: React.ReactNode }) {
  if (!ready) {
    return (
      <span
        title={`${label} link coming soon`}
        className="grid size-11 cursor-not-allowed place-items-center rounded-full border border-white/10 text-white/35"
      >
        {children}
        <span className="sr-only">{label} (link coming soon)</span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-gold-400 hover:text-gold-400"
    >
      {children}
    </a>
  );
}
