"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight, Check, Clock, FileText, ShieldCheck, Wallet } from "lucide-react";
import { whatsapp } from "@/config/site";
import { visaHref, type Visa } from "@/data/visas";
import { WhatsAppIcon } from "./icons";

export function TrendingBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-navy-900 shadow-glow ${className}`}
    >
      <m.span
        aria-hidden
        animate={{ scale: [1, 1.25, 1], rotate: [0, -8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.2 }}
        className="inline-block"
      >
        🔥
      </m.span>
      Trending
    </span>
  );
}

/** Full card for the four trending visas: image, badge, price, processing time, documents, CTA. */
export function TrendingVisaCard({ visa, headingLevel = "h3", showDetails = true }: { visa: Visa; headingLevel?: "h2" | "h3"; showDetails?: boolean }) {
  const H = headingLevel;
  return (
    <m.article
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[var(--radius-card)] bg-white shadow-soft ring-1 ring-navy-900/5 transition-shadow duration-500 hover:shadow-lift"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {visa.image && (
          <Image
            src={visa.image}
            alt={visa.alt ?? `${visa.name} visa`}
            fill
            sizes="(min-width: 1280px) 300px, (min-width: 768px) 45vw, 92vw"
            className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-out-expo)] group-hover:scale-110"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
        <TrendingBadge className="absolute left-4 top-4" />
        <div className="absolute inset-x-4 bottom-4 text-white">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/70">{visa.region}</p>
          {/* Fixed two-line block so titles line up across cards */}
          <H className="mt-1 flex min-h-[2.4em] items-end font-display text-2xl font-semibold leading-[1.2]">
            <span>
              <span aria-hidden className="mr-2">{visa.flag}</span>
              {visa.name} Visa
            </span>
          </H>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <dl className="grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-mist p-3">
            <dt className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-brand">
              <Wallet className="size-3.5" /> Price
            </dt>
            <dd className="mt-1 whitespace-nowrap font-display text-lg font-bold text-navy-900">{visa.price}</dd>
          </div>
          <div className="rounded-2xl bg-mist p-3">
            <dt className="flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-brand">
              <Clock className="size-3.5" /> Processing
            </dt>
            <dd className="mt-1 min-h-[2.5rem] text-sm font-semibold leading-5 text-navy-900">{visa.processing}</dd>
          </div>
        </dl>

        <div className="mt-4 flex-1">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-brand">
            <FileText className="size-3.5" /> Required documents
          </p>
          {visa.documents ? (
            <ul className="mt-2 space-y-1.5 text-sm text-slate-ink/80">
              {visa.documents.map((d) => (
                <li key={d} className="flex gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-sky-700" />
                  {d}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-ink/80">{visa.documentsNote}</p>
          )}
        </div>

        <a
          href={whatsapp(visa.whatsapp, visa.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-whatsapp"
        >
          <WhatsAppIcon className="size-4.5" />
          {visa.cta}
        </a>
        {showDetails && (
          <Link href={visaHref(visa.slug)} className="mt-2 py-1.5 text-center text-sm font-semibold text-sky-700 underline-offset-4 hover:underline">
            {visa.label} visa details
          </Link>
        )}
      </div>
    </m.article>
  );
}

/** Compact card for inquiry-only destinations (no price/time/documents). */
export function InquiryVisaCard({ visa, headingLevel = "h3", showDetails = true }: { visa: Visa; headingLevel?: "h2" | "h3"; showDetails?: boolean }) {
  const H = headingLevel;
  return (
    <m.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group flex h-full flex-col rounded-[var(--radius-card)] border border-navy-900/8 bg-white p-5 shadow-soft transition-shadow duration-500 hover:shadow-lift"
    >
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid size-12 place-items-center rounded-2xl bg-mist text-2xl transition-transform duration-500 group-hover:scale-110">
          {visa.flag}
        </span>
        <div>
          <H className="font-display text-lg font-semibold text-navy-900">{visa.name} Visa</H>
          <p className="text-xs uppercase tracking-wider text-slate-brand">{visa.region}</p>
        </div>
      </div>

      {visa.benefits ? (
        <ul className="mt-4 flex-1 space-y-1.5 text-sm text-slate-ink/80">
          {visa.benefits.map((b) => (
            <li key={b} className="flex gap-2">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-600" />
              {b}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-4 flex-1 text-sm text-slate-ink/70">Ask us for current requirements, fees and processing times.</p>
      )}

      <a
        href={whatsapp(visa.whatsapp, visa.message)}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-navy-900/15 px-4 text-sm font-semibold text-navy-900 transition-colors duration-300 hover:border-whatsapp hover:bg-whatsapp hover:text-white"
      >
        <WhatsAppIcon className="size-4" />
        {visa.cta}
      </a>
      {showDetails && (
        <Link href={visaHref(visa.slug)} className="mt-2 py-1.5 text-center text-sm font-semibold text-sky-700 underline-offset-4 hover:underline">
          {visa.label} visa details
        </Link>
      )}
    </m.article>
  );
}

/** Whole-card link to a visa's own page — bold navy square tile (homepage + visa pages).
 *  Square from the sm breakpoint; if content ever needs more room the tile grows instead of clipping. */
export function VisaLinkCard({ visa }: { visa: Visa }) {
  return (
    <Link
      href={visaHref(visa.slug)}
      className="group relative isolate flex h-full flex-col rounded-[var(--radius-card)] bg-navy-900 p-5 text-white shadow-lift lg:p-4 xl:p-5 ring-1 ring-white/5 transition-all duration-500 hover:-translate-y-1.5 hover:ring-2 hover:ring-gold-400 sm:aspect-square"
    >
      {/* decorative layer is clipped on its own so the tile itself never clips text */}
      <span aria-hidden className="grain pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[var(--radius-card)]">
        <span className="absolute -right-12 -top-12 size-40 rounded-full bg-sky-500/25 blur-3xl transition-colors duration-700 group-hover:bg-gold-400/30" />
      </span>
      <div className="flex items-start justify-between gap-3">
        <span aria-hidden className="grid size-12 place-items-center rounded-xl bg-white/10 text-[1.6rem] lg:size-10 lg:text-2xl xl:size-12 xl:text-[1.6rem] ring-1 ring-white/10 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
          {visa.flag}
        </span>
        {visa.trending ? (
          <span className="rounded-md bg-gold-400 px-2 py-1 text-[0.62rem] font-bold uppercase tracking-wider text-navy-900">🔥 Trending</span>
        ) : (
          <span className="grid size-10 place-items-center rounded-xl border border-white/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-gold-400 group-hover:bg-gold-400 group-hover:text-navy-900">
            <ArrowUpRight className="size-4" />
          </span>
        )}
      </div>
      <h3 className="mt-4 font-display text-xl font-semibold leading-tight lg:mt-3 xl:mt-4 xl:text-2xl">{visa.label} Visa</h3>
      <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-white/60">{visa.region}</p>
      {visa.price ? (
        <p className="mt-3 text-sm leading-5 text-white/75">
          <span className="font-display text-xl font-bold text-gold-400">{visa.price}</span>
          <span className="block">{visa.processing}</span>
        </p>
      ) : visa.benefits ? (
        <ul className="mt-3 flex flex-wrap gap-1.5 lg:mt-2 lg:gap-1 xl:mt-3 xl:gap-1.5">
          {visa.benefits.map((b) => (
            <li key={b} className="rounded-md border border-gold-400/40 bg-gold-400/10 px-2 py-0.5 text-[0.7rem] font-semibold text-gold-400 lg:px-1.5 lg:text-[0.64rem] xl:px-2 xl:text-[0.7rem]">
              {b}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm leading-5 text-white/70">Requirements, fees &amp; processing on request.</p>
      )}
      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-gold-400 lg:hidden xl:flex">
        View visa details <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
