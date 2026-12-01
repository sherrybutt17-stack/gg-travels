import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="panel hero-screen grain relative isolate flex items-center overflow-hidden bg-brand-gradient px-4 pt-28 text-white">
        <div className="relative z-10 mx-auto max-w-2xl text-center">
          <p className="font-display text-8xl font-semibold text-gold-400">404</p>
          <h1 className="mt-4 font-display text-4xl font-semibold">This page took a different flight</h1>
          <p className="mt-4 text-white/75">The page you&apos;re looking for doesn&apos;t exist. Let&apos;s get you back on route.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-gold-400 px-6 font-semibold text-navy-900">Go home</Link>
            <Link href="/visa-services/" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-6 font-semibold">Visa services</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
