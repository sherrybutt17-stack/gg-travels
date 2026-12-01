"use client";

import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { faqs } from "@/data/content";

export function Faq({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className={`divide-y ${dark ? "divide-white/10 border-y border-white/10" : "divide-navy-900/10 border-y border-navy-900/10"}`}>
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className={`flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold transition-colors ${
                  dark ? "text-white hover:text-gold-400" : "text-navy-900 hover:text-sky-700"
                }`}
              >
                {f.q}
                <m.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  className={`grid size-9 shrink-0 place-items-center rounded-full ${dark ? "bg-white/10" : "bg-mist"}`}
                >
                  <Plus className="size-4" />
                </m.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className={`pb-6 pr-12 ${dark ? "text-white/70" : "text-slate-ink/70"}`}>{f.a}</p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
