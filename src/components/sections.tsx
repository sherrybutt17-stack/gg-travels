"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import { ArrowUpRight, CalendarDays, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsapp, generalWhatsAppMessage } from "@/config/site";
import { testimonials, type Destination } from "@/data/content";
import { visaSteps } from "@/data/visas";
import { WhatsAppIcon } from "./icons";
import { Magnetic, Reveal, Stagger, StaggerItem } from "./motion";

export const quoteMessage = (what: string) =>
  `Hello GG Travels & Tours, I would like a free quote for ${what}. Please share options and pricing.`;

/** "a Thailand trip" / "an Azerbaijan trip" */
export const withArticle = (word: string) => `${/^[aeiou]/i.test(word) ? "an" : "a"} ${word}`;

/* ---------- Buttons ---------- */

export function PrimaryButton({ href, children, external = false, className = "", wrapperClassName }: { href: string; children: React.ReactNode; external?: boolean; className?: string; wrapperClassName?: string }) {
  const cls = `group inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-gold-400 px-4 py-3.5 text-[0.95rem] font-semibold sm:px-7 sm:text-base text-navy-900 shadow-glow transition-colors duration-300 hover:bg-gold-500 ${className}`;
  const inner = (
    <>
      {children}
      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  return (
    <Magnetic className={wrapperClassName ?? "inline-block"}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
      ) : (
        <Link href={href} className={cls}>{inner}</Link>
      )}
    </Magnetic>
  );
}

export function GhostButton({ href, children, dark = true, className = "" }: { href: string; children: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-xl border px-4 text-center py-3.5 text-[0.95rem] font-semibold sm:px-7 sm:text-base backdrop-blur transition-colors duration-300 ${
        dark ? "border-white/30 bg-white/5 text-white hover:bg-white hover:text-navy-900" : "border-navy-900/15 text-navy-900 hover:bg-navy-900 hover:text-white"
      } ${className}`}
    >
      {children}
    </Link>
  );
}

export function WhatsAppButton({ message = generalWhatsAppMessage, label = "WhatsApp Us", className = "" }: { message?: string; label?: string; className?: string }) {
  return (
    <a
      href={whatsapp("general", message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-13 items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3.5 text-[0.95rem] font-semibold sm:px-7 sm:text-base text-white transition hover:brightness-110 ${className}`}
    >
      <WhatsAppIcon className="size-5" /> {label}
    </a>
  );
}

/* ---------- Destination card ---------- */

export function DestinationCard({ d, tall = false, className = "" }: { d: Destination; tall?: boolean; className?: string }) {
  return (
    <m.article
      whileHover="hover"
      className={`group relative isolate overflow-hidden rounded-[var(--radius-card)] bg-navy-900 shadow-lift ring-1 ring-navy-900/10 ${tall ? "aspect-[3/4.2]" : "aspect-square"} ${className}`}
    >
      <m.div className="absolute inset-0" variants={{ hover: { scale: 1.08 } }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}>
        <Image src={d.image} alt={d.alt} fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 90vw" className="object-cover" />
      </m.div>
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/25 to-transparent" />
      {/* Quote button sits in the corner so the text block below is identical on every tile */}
      <a
        href={whatsapp("general", quoteMessage(`${withArticle(d.name)} trip`))}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Get a free quote for ${d.name}`}
        className="absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-xl bg-white text-navy-900 shadow-soft transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold-400"
      >
        <ArrowUpRight className="size-4" />
      </a>
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-400">{d.region}</p>
        <h3 className="mt-1 font-display text-3xl font-semibold leading-tight">{d.name}</h3>
        <p className="mt-1 line-clamp-2 min-h-[2.5rem] text-sm leading-5 text-white/75">{d.blurb}</p>
        <p className="mt-3 flex min-h-[3.125rem] items-start gap-1.5 border-t border-white/15 pt-2.5 text-xs font-medium leading-5 text-white/85">
          <CalendarDays className="mt-0.5 size-3.5 shrink-0 text-gold-400" />
          <span className="line-clamp-2">Best time: {d.bestTime}</span>
        </p>
      </div>
    </m.article>
  );
}

/* ---------- Visa steps ---------- */

export function VisaSteps({ dark = true }: { dark?: boolean }) {
  return (
    <Stagger className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4" gap={0.12}>
      <div className={`absolute left-0 right-0 top-7 hidden h-px lg:block ${dark ? "bg-white/15" : "bg-navy-900/10"}`} />
      {visaSteps.map((s, i) => (
        <StaggerItem key={s.title} className="relative">
          <span
            className={`relative grid size-14 place-items-center rounded-full font-display text-xl font-bold ${
              dark ? "bg-gold-400 text-navy-900 ring-8 ring-navy-900" : "bg-navy-900 text-gold-400 ring-8 ring-white"
            }`}
          >
            0{i + 1}
          </span>
          <h3 className={`mt-5 font-display text-xl font-semibold ${dark ? "text-white" : "text-navy-900"}`}>{s.title}</h3>
          <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-white/65" : "text-slate-ink/65"}`}>{s.body}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- Testimonials ---------- */

export function TestimonialGrid() {
  return (
    <Stagger className="grid gap-6 md:grid-cols-3" gap={0.1}>
      {testimonials.map((t) => (
        <StaggerItem key={t.name} className="h-full">
          <figure className="flex h-full flex-col rounded-[var(--radius-card)] bg-white p-7 shadow-soft ring-1 ring-navy-900/5">
            <div className="flex gap-0.5 text-gold-500" role="img" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </div>
            <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-navy-900">“{t.quote}”</blockquote>
            <figcaption className="mt-6 flex min-h-16 items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-brand-gradient font-semibold text-white">
                {t.name.split(" ").map((n) => n[0]).join("")}
              </span>
              <span>
                <span className="block font-semibold text-navy-900">{t.name}</span>
                <span className="block text-sm text-slate-brand">{t.trip}</span>
              </span>
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function TestimonialSlider() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % testimonials.length), 6500);
    return () => clearInterval(t);
  }, []);
  const t = testimonials[i];
  return (
    <div className="mx-auto max-w-4xl text-center">
      <Quote className="mx-auto size-12 text-gold-400" />
      <div className="relative mt-8 min-h-[13rem] sm:min-h-[11rem]">
        <AnimatePresence mode="wait">
          <m.figure
            key={t.name}
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <blockquote className="text-balance font-display text-3xl font-medium leading-tight text-navy-900 sm:text-4xl">“{t.quote}”</blockquote>
            <figcaption className="mt-6 text-slate-brand">
              <span className="font-semibold text-navy-900">{t.name}</span> · {t.trip}
            </figcaption>
          </m.figure>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex justify-center gap-2">
        {testimonials.map((x, idx) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setI(idx)}
            aria-label={`Show testimonial from ${x.name}`}
            className="grid h-11 w-11 place-items-center"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-500 ${idx === i ? "w-8 bg-navy-900" : "w-1.5 bg-navy-900/25"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- CTA band ---------- */

export function CtaBand() {
  return (
    <section className="panel grain relative bg-brand-gradient">
      <Reveal className="relative px-6 py-20 text-center text-white sm:px-12 lg:py-28">
        <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-gold-400/25 blur-3xl" />
        <div className="relative z-10">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-400">Free Consultation</p>
          <h2 className="mx-auto mt-4 max-w-3xl text-balance font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Not sure where to go? Let our travel experts plan it for you.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/75">
            Tell us your dates and budget — we&apos;ll craft a personalised itinerary within 24 hours.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryButton href="/contact/">Plan My Trip</PrimaryButton>
            <WhatsAppButton />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
