"use client";

import * as m from "motion/react-m";
/**
 * Homepage — "Classic Elevated" design (chosen by the client from three previews).
 * Same section order and personality as the original ggtravels.tours, rebuilt with premium polish.
 */
import Image from "next/image";
import Link from "next/link";
import { useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { stats } from "@/config/site";
import { destinations, destinationsIntro, hero } from "@/data/content";
import { otherVisas, trendingVisas, visaDisclaimer } from "@/data/visas";
import { SectionHeading } from "@/components/SectionHeading";
import { InquiryForm } from "@/components/InquiryForm";
import { Faq } from "@/components/Faq";
import { TrendingVisaCard, VisaLinkCard } from "@/components/VisaCards";
import { CountUp, Reveal, SplitWords, Stagger, StaggerItem } from "@/components/motion";
import { CtaBand, DestinationCard, GhostButton, PrimaryButton, TestimonialGrid, VisaSteps } from "@/components/sections";

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="panel hero-screen relative isolate flex flex-col overflow-hidden bg-navy-950 text-white">
      <m.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <Image src="/images/hero-collage.webp" alt="Collage of world landmarks — Burj Al Arab, Petronas Towers, Thai temples and Big Ben over turquoise water" fill preload sizes="100vw" className="object-cover" />
      </m.div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(1_26_51/0.92)_0%,rgb(2_38_74/0.75)_38%,rgb(6_45_75/0.25)_70%,transparent_100%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-navy-950/70 to-transparent" />

      <m.div style={{ opacity: fade }} className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 pb-[max(5.5rem,10svh)] pt-[max(5.5rem,12svh)] sm:px-6 md:pb-36 md:pt-32 lg:px-8">
        <p
          style={{ animationDelay: "0.1s" }}
          className="anim-rise inline-flex w-fit items-center gap-2 rounded-md border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-gold-400 backdrop-blur"
        >
          <span className="size-1.5 rounded-full bg-gold-400" /> {hero.eyebrow}
        </p>
        <h1 className="mt-[min(1.5rem,2.5svh)] font-display text-[clamp(2.2rem,min(7svh,12.5vw),4.5rem)] font-semibold leading-[0.98] tracking-tight lg:text-[clamp(3.5rem,10svh,6.5rem)]">
          <SplitWords text={hero.titleA} immediate delay={0.05} className="block" />
          {" "}
          <SplitWords text={hero.titleB} immediate delay={0.2} className="block italic" wordClassName="text-gold-gradient pr-[0.06em]" />
        </h1>
        <p
          style={{ animationDelay: "0.12s" }}
          className="anim-rise mt-[min(1.75rem,3svh)] max-w-xl text-pretty text-base leading-relaxed text-white/80 sm:text-xl [@media(max-height:700px)]:line-clamp-3"
        >
          {hero.body}
        </p>
        <div
          style={{ animationDelay: "0.25s" }}
          className="anim-rise mt-[min(2.5rem,4svh)] grid grid-cols-2 gap-2.5 sm:flex sm:flex-row sm:flex-wrap sm:gap-3"
        >
          <PrimaryButton href="/visa-services/" className="w-full" wrapperClassName="col-span-2 sm:col-span-1">Apply for Visa</PrimaryButton>
          <GhostButton href="/destinations/">Explore Destinations</GhostButton>
          <GhostButton href="/contact/">Book Consultation</GhostButton>
        </div>
      </m.div>

      {/* Glass stats bar */}
      <div
        style={{ animationDelay: "0.35s" }}
        className="anim-rise absolute inset-x-0 bottom-0 hidden px-4 pb-6 sm:px-6 md:block lg:px-8"
      >
        <dl className="mx-auto grid max-w-7xl grid-cols-2 overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-xl md:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-5 py-5 sm:px-7 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10 md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}>
              <dt className="order-2 text-xs font-medium uppercase tracking-[0.18em] text-white/60">{s.label}</dt>
              <dd className="font-display text-3xl font-semibold text-white sm:text-4xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
        <Hero />
        {/* On phones the stats sit in their own box so the hero stays one screen tall */}
        <section className="panel bg-navy-900 text-white md:hidden" aria-label="Key figures">
          <dl className="grid grid-cols-2">
            {stats.map((s, i) => (
              <div key={s.label} className={`flex flex-col-reverse px-5 py-5 ${i % 2 ? "border-l border-white/10" : ""} ${i > 1 ? "border-t border-white/10" : ""}`}>
                <dt className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/60">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold"><CountUp to={s.value} suffix={s.suffix} /></dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Popular destinations */}
        <section id="destinations" className="panel panel-light"><div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Popular Destinations" title="Places our travelers love most" body={destinationsIntro} />
            <Reveal>
              <Link href="/destinations/" className="group inline-flex items-center gap-2 font-semibold text-navy-900">
                View all destinations <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.07}>
            {destinations.map((d) => (
              <StaggerItem key={d.slug}>
                <DestinationCard d={d} />
              </StaggerItem>
            ))}
          </Stagger>
        </div></section>

        {/* Trending visas */}
        <section id="visas" className="panel bg-mist py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Visa Services"
              title="Expert visa consulting with 95% success guidance"
              body="From documentation to interview prep — we manage your end-to-end visa journey. These destinations are trending right now."
            />
            <Reveal>
              <Link href="/visa-services/" className="group inline-flex items-center gap-2 font-semibold text-navy-900">
                All 12 visa destinations <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4" gap={0.1}>
            {trendingVisas.map((v) => (
              <StaggerItem key={v.slug} className="h-full">
                <TrendingVisaCard visa={v} />
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <h3 className="font-display text-3xl font-semibold text-navy-900 sm:text-4xl">More visa destinations</h3>
              <p className="mt-2 max-w-xl text-slate-ink/65">
                UK, USA and Schengen include paperwork handling and a free consultation — plus free interview training for USA.
              </p>
            </Reveal>
          </div>
          <Stagger className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" gap={0.06}>
            {otherVisas.map((v) => (
              <StaggerItem key={v.slug} className="h-full">
                <VisaLinkCard visa={v} />
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-6 text-xs text-slate-brand">{visaDisclaimer}</p>
          </div>
        </section>

        {/* Steps */}
        <section className="panel grain relative overflow-hidden bg-navy-900 py-24 lg:py-28">
          <div className="pointer-events-none absolute -left-40 top-0 size-[32rem] rounded-full bg-sky-500/20 blur-3xl" />
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading dark eyebrow="How it works" title="Your visa in four simple steps" />
            <div className="mt-14">
              <VisaSteps dark />
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="panel bg-mist py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <SectionHeading align="center" eyebrow="Testimonials" title="What others are saying" />
            <div className="mt-14">
              <TestimonialGrid />
            </div>
          </div>
        </section>

        {/* FAQ + quick enquiry */}
        <section className="panel panel-light"><div className="mx-auto grid max-w-7xl gap-14 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-32">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions, answered" body="Still have a query? Our travel desk is one WhatsApp away." />
            <Reveal className="mt-10">
              <Faq />
            </Reveal>
          </div>
          <Reveal delay={0.1} className="h-fit rounded-[20px] bg-white p-6 shadow-lift ring-1 ring-navy-900/5 sm:p-10 lg:sticky lg:top-28">
            <h2 className="font-display text-3xl font-semibold text-navy-900">Quick Trip Enquiry</h2>
            <p className="mt-2 text-slate-brand">Free consultation · No obligation · Reply within 2 hours.</p>
            <div className="mt-8">
              <InquiryForm variant="compact" />
            </div>
          </Reveal>
        </div></section>

        <CtaBand />
    </>
  );
}
