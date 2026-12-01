"use client";

import * as m from "motion/react-m";
import { AnimatePresence } from "motion/react";
import { useId, useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send, AlertTriangle } from "lucide-react";
import { site, whatsapp, generalWhatsAppMessage, phones } from "@/config/site";
import { serviceOptions } from "@/data/visas";
import { WhatsAppIcon } from "./icons";

/**
 * Inquiry form → Web3Forms → email to ggtravelsandtourspk@gmail.com.
 * The access key is read from NEXT_PUBLIC_WEB3FORMS_KEY at build time (set in .env.local
 * locally and as a GitHub Actions secret in CI). Success is shown ONLY after the API
 * confirms delivery — never faked.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "";
const ENDPOINT = "https://api.web3forms.com/submit";

export const SUCCESS_MESSAGE =
  "Thank you for contacting GG Travels & Tours! Your inquiry has been received. Our team will contact you shortly.";

type Status = "idle" | "sending" | "success" | "error";

export function InquiryForm({ variant = "full", dark = false }: { variant?: "full" | "compact"; dark?: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const uid = useId();
  const configured = ACCESS_KEY.length > 0;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!configured) {
      setStatus("error");
      setError("The online form is not connected yet. Please reach us on WhatsApp or email in the meantime.");
      return;
    }
    const form = e.currentTarget;
    // Plain text only, trimmed, with line breaks removed from single-line fields (they feed the email subject).
    const data: Record<string, string> = {};
    for (const [k, v] of new FormData(form).entries()) {
      if (typeof v !== "string") continue;
      data[k] = k === "Message" ? v.trim().slice(0, 3000) : v.replace(/[\r\n]+/g, " ").trim().slice(0, 254);
    }
    if (data.botcheck) return; // honeypot ticked: a bot, drop it silently
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          access_key: ACCESS_KEY,
          subject: `New website inquiry — ${data["Service Interested In"] || "General"} — ${data["Full Name"] || ""}`,
          from_name: "GG Travels & Tours Website",
          replyto: data["Email Address"],
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (res.ok && json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        // Don't show raw API messages (e.g. "Invalid access key") to visitors.
        console.error("Web3Forms error:", json.message);
        setError("Sorry, your inquiry couldn't be sent right now. Please try again in a moment, or contact us on WhatsApp or email.");
      }
    } catch {
      setStatus("error");
      setError("We couldn't reach the server. Please check your connection, or contact us on WhatsApp.");
    }
  }

  const label = `block text-sm font-medium ${dark ? "text-white/80" : "text-slate-brand"}`;
  const input = `mt-1.5 block w-full min-h-12 rounded-xl border px-4 text-base outline-none transition focus:ring-4 ${
    dark
      ? "border-white/15 bg-white/10 text-white placeholder:text-white/40 focus:border-gold-400 focus:ring-gold-400/20"
      : "border-navy-900/12 bg-white text-slate-ink placeholder:text-slate-ink/35 focus:border-sky-500 focus:ring-sky-500/15"
  }`;
  const compact = variant === "compact";

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <m.div
            key="ok"
            role="status"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className={`flex flex-col items-center rounded-2xl p-8 text-center ${dark ? "bg-white/10 text-white" : "bg-mist text-navy-900"}`}
          >
            <m.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14, delay: 0.1 }}>
              <CheckCircle2 className="size-14 text-whatsapp" />
            </m.span>
            <p className="mt-4 max-w-md font-display text-xl font-semibold">{SUCCESS_MESSAGE}</p>
            <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold underline underline-offset-4">
              Send another inquiry
            </button>
          </m.div>
        ) : (
          <m.form key="form" onSubmit={onSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} noValidate={false}>
            {/* Honeypot for spam bots — hidden from people and assistive tech */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

            <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-name`} className={label}>Full Name *</label>
                <input id={`${uid}-name`} name="Full Name" required maxLength={100} autoComplete="name" className={input} placeholder="Your full name" />
              </div>
              <div>
                <label htmlFor={`${uid}-phone`} className={label}>Phone Number *</label>
                <input id={`${uid}-phone`} name="Phone Number" type="tel" required maxLength={20} pattern="[0-9+\(\)\-\s]{7,20}" title="Digits, spaces, +, - and brackets only" autoComplete="tel" inputMode="tel" className={input} placeholder="03XX XXXXXXX" />
              </div>
              <div>
                <label htmlFor={`${uid}-email`} className={label}>Email Address *</label>
                <input id={`${uid}-email`} name="Email Address" type="email" required maxLength={254} autoComplete="email" className={input} placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor={`${uid}-dest`} className={label}>Country / Visa Destination *</label>
                <input id={`${uid}-dest`} name="Country / Visa Destination" required maxLength={80} className={input} placeholder="e.g. Malaysia" />
              </div>
              <div>
                <label htmlFor={`${uid}-service`} className={label}>Service Interested In *</label>
                <select id={`${uid}-service`} name="Service Interested In" required defaultValue="" className={`${input} appearance-none bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10`} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23${dark ? "ffffff" : "4c5666"}' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")` }}>
                  <option value="" disabled>Select a service</option>
                  {serviceOptions.map((o) => (
                    <option key={o} value={o} className="text-slate-ink">{o}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor={`${uid}-travelers`} className={label}>Number of Travelers *</label>
                <input id={`${uid}-travelers`} name="Number of Travelers" type="number" min={1} max={500} required inputMode="numeric" className={input} placeholder="1" />
              </div>
              <div>
                <label htmlFor={`${uid}-date`} className={label}>Travel Date <span className="font-normal">(optional)</span></label>
                <input id={`${uid}-date`} name="Travel Date" type="date" className={input} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor={`${uid}-msg`} className={label}>Message / Additional Details</label>
                <textarea id={`${uid}-msg`} name="Message" maxLength={3000} rows={compact ? 3 : 5} className={`${input} py-3`} placeholder="Tell us about your plans, dates and budget" />
              </div>
            </div>

            <AnimatePresence>
              {status === "error" && (
                <m.div
                  role="alert"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className={`mt-4 rounded-xl border p-4 text-sm ${dark ? "border-red-300/30 bg-red-400/10 text-red-100" : "border-red-200 bg-red-50 text-red-800"}`}>
                    <p className="flex gap-2"><AlertTriangle className="size-4 shrink-0" /> {error}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a href={whatsapp("general", generalWhatsAppMessage)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-xl bg-whatsapp px-3 py-1.5 font-semibold text-white">
                        <WhatsAppIcon className="size-4" /> {phones.general.display}
                      </a>
                      <a href={`mailto:${site.email}`} className="inline-flex items-center rounded-xl border border-current px-3 py-1.5 font-semibold">
                        Email us
                      </a>
                    </div>
                  </div>
                </m.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group mt-6 inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-gold-400 px-8 py-3.5 font-semibold text-navy-900 shadow-glow transition hover:bg-gold-500 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
            >
              {status === "sending" ? (
                <>
                  <Loader2 className="size-5 animate-spin" /> Sending…
                </>
              ) : (
                <>
                  Submit Inquiry <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
            {!configured && (
              <p className={`mt-3 text-xs ${dark ? "text-white/50" : "text-slate-brand"}`}>
                Form delivery not yet configured (missing Web3Forms key). Submissions will not be sent until it is set.
              </p>
            )}
          </m.form>
        )}
      </AnimatePresence>
    </div>
  );
}
