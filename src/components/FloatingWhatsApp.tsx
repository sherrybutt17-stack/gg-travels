"use client";

import * as m from "motion/react-m";

import { whatsapp, generalWhatsAppMessage } from "@/config/site";
import { WhatsAppIcon } from "./icons";

export function FloatingWhatsApp() {
  return (
    <m.a
      href={whatsapp("general", generalWhatsAppMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GG Travels & Tours on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-whatsapp p-3.5 text-white shadow-[0_12px_32px_-8px_rgb(37_211_102/0.6)] sm:bottom-7 sm:right-7"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.2 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.95 }}
    >
      <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-whatsapp/40 [animation-duration:2.6s]" />
      <WhatsAppIcon className="size-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap pr-0 text-sm font-semibold transition-all duration-500 group-hover:max-w-40 group-hover:pr-2 sm:inline">
        Chat with us
      </span>
    </m.a>
  );
}
