import Image from "next/image";
import Link from "next/link";

export function Logo({ light = false, className = "" }: { light?: boolean; className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`} aria-label="GG Travels & Tours — home">
      <Image
        src="/images/logo.webp"
        alt="GG Travels & Tours logo"
        width={56}
        height={49}
        loading="eager"
        className="h-11 w-auto transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-6deg] group-hover:scale-105 md:h-12"
      />
      <span className="leading-none">
        <span className={`block font-display text-[1.15rem] font-bold tracking-wide ${light ? "text-white" : "text-navy-900"}`}>
          GG TRAVELS
        </span>
        <span className={`mt-1 block text-[0.68rem] font-medium uppercase tracking-[0.28em] ${light ? "text-gold-400" : "text-slate-brand"}`}>
          Travel &amp; Tours
        </span>
      </span>
    </Link>
  );
}
