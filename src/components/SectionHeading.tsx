import { Reveal, SplitWords } from "./motion";

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      <Reveal y={12}>
        <p
          className={`inline-flex items-center rounded-md border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] ${
            dark ? "border-gold-400/50 text-gold-400" : "border-sky-700/30 bg-white/70 text-sky-700"
          }`}
        >
          {eyebrow}
        </p>
      </Reveal>
      <h2 className={`mt-4 text-balance font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.5rem] ${dark ? "text-white" : "text-navy-900"}`}>
        <SplitWords text={title} />
      </h2>
      {body && (
        <Reveal delay={0.15}>
          <p className={`mt-5 text-pretty text-lg leading-relaxed ${dark ? "text-white/70" : "text-slate-ink/65"}`}>{body}</p>
        </Reveal>
      )}
    </div>
  );
}
