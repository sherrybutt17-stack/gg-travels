"use client";

import * as m from "motion/react-m";
import { AnimatePresence, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { nav, phones, whatsapp, generalWhatsAppMessage } from "@/config/site";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";
import { Magnetic } from "./motion";

/**
 * Sticky header. When `overDark` is true it starts transparent with white text
 * (for dark hero images) and turns into a frosted white bar after scrolling.
 */
export function Header({ overDark = true }: { overDark?: boolean }) {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > 480 && y > prev && !open);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const light = overDark && !scrolled && !open;

  return (
    <>
      <m.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Soft scrim keeps the light logo/nav legible over any hero photo */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-x-2.5 top-2.5 -z-10 h-36 rounded-t-[20px] bg-gradient-to-b md:inset-x-3 md:top-3 md:rounded-t-[24px] from-navy-950/70 via-navy-950/30 to-transparent transition-opacity duration-500 ${light ? "opacity-100" : "opacity-0"}`}
        />
        <div
          className={`mx-auto mt-3 flex max-w-7xl items-center justify-between gap-6 rounded-2xl px-4 transition-all duration-500 sm:px-6 md:mt-4 ${
            scrolled || open
              ? "mx-3 border border-white/60 bg-white/80 py-2.5 shadow-soft backdrop-blur-xl sm:mx-4 xl:mx-auto"
              : "border border-transparent py-4"
          }`}
        >
          <Logo light={light} />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`group relative px-3 py-2 text-[0.92rem] font-medium transition-colors ${
                        light ? "text-white/85 hover:text-white" : "text-slate-brand hover:text-navy-900"
                      } ${active ? (light ? "text-white" : "text-navy-900") : ""}`}
                    >
                      {item.label}
                      <span
                        className={`absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:scale-x-100 ${
                          active ? "scale-x-100" : ""
                        } ${light ? "bg-gold-400" : "bg-navy-900"}`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Magnetic className="hidden sm:inline-block">
              <Link
                href="/contact/"
                className="group inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-900 shadow-glow transition-colors hover:bg-gold-500"
              >
                Free Consultation
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`grid size-11 place-items-center rounded-full transition-colors lg:hidden ${
                light ? "bg-white/15 text-white backdrop-blur" : "bg-navy-900 text-white"
              }`}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>
      </m.header>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-40 flex flex-col bg-navy-900 px-6 pb-10 pt-28 text-white lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 44px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 44px)" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile">
              <m.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
                className="space-y-1"
              >
                {nav.map((item) => (
                  <m.li key={item.href} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 font-display text-4xl font-semibold tracking-tight hover:text-gold-400"
                    >
                      {item.label}
                    </Link>
                  </m.li>
                ))}
              </m.ul>
            </nav>
            <div className="mt-auto space-y-3">
              <a
                href={whatsapp("general", generalWhatsAppMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 font-semibold text-white"
              >
                <WhatsAppIcon className="size-5" /> WhatsApp {phones.general.display}
              </a>
              <Link
                href="/contact/"
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center justify-center rounded-xl bg-gold-400 px-6 font-semibold text-navy-900"
              >
                Free Consultation
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
