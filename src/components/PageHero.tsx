"use client";

import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { useScroll, useTransform } from "motion/react";
import { ChevronRight } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { SplitWords } from "./motion";

export type Crumb = { name: string; path: string };

/** Dark hero for inner pages — same visual language as the homepage hero. */
export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt = "",
  crumbs,
  children,
  big,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  imageAlt?: string;
  crumbs: Crumb[];
  children?: ReactNode;
  /** Large decorative glyph (e.g. a flag) shown when there is no image. */
  big?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <section ref={ref} className="panel hero-screen grain relative isolate flex flex-col overflow-hidden bg-navy-950 text-white">
      {image ? (
        <m.div style={{ y }} className="absolute inset-0 -z-10 scale-110">
          <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="object-cover" />
        </m.div>
      ) : (
        <div className="absolute inset-0 -z-10 bg-brand-gradient" />
      )}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgb(1_26_51/0.94)_0%,rgb(2_38_74/0.8)_45%,rgb(6_45_75/0.35)_100%)]" />
      {big && (
        <m.span
          aria-hidden
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 0.9, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="pointer-events-none absolute -right-6 bottom-0 z-0 hidden select-none text-[16rem] leading-none drop-shadow-2xl md:block lg:right-16"
        >
          {big}
        </m.span>
      )}

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-4 pb-[max(4.75rem,10svh)] pt-[max(5.25rem,12svh)] sm:px-6 md:pb-20 md:pt-32 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-white/60">
            {crumbs.map((c, i) => (
              <li key={c.path} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="size-3.5" />}
                {i < crumbs.length - 1 ? (
                  <Link href={c.path} className="inline-block py-1 hover:text-white">{c.name}</Link>
                ) : (
                  <span aria-current="page" className="text-white/90">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p
          style={{ animationDelay: "0.05s" }}
          className="anim-rise mt-8 inline-flex w-fit items-center rounded-md border border-gold-400/50 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-gold-400"
        >
          {eyebrow}
        </p>
        <h1 className="mt-[min(1rem,2svh)] max-w-4xl text-balance font-display text-[clamp(2.1rem,min(6.5svh,11vw),3rem)] font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
          <SplitWords text={title} immediate delay={0.1} stagger={0.05} />
        </h1>
        {intro && (
          <p
            style={{ animationDelay: "0.3s" }}
            className="anim-rise mt-[min(1.5rem,2.5svh)] max-w-2xl text-pretty text-base leading-relaxed text-white/75 sm:text-xl [@media(max-height:700px)]:line-clamp-3"
          >
            {intro}
          </p>
        )}
        {children && (
          <div style={{ animationDelay: "0.45s" }} className="anim-rise mt-[min(2.25rem,3.5svh)]">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
