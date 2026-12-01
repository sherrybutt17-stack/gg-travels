import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Photo Credits",
  alternates: { canonical: "/photo-credits/" },
  robots: { index: false, follow: true },
};

const credits = [
  { what: "Longtail boats at Phi Phi Island, Thailand", by: "Akramul Hasan", license: "CC0 1.0", href: "https://wordpress.org/photos/photo/2146972ff9/" },
  { what: "Rice terraces, Bali", by: "Vyacheslav Argenberg", license: "CC BY 4.0", href: "https://commons.wikimedia.org/w/index.php?curid=152722165", licenseHref: "https://creativecommons.org/licenses/by/4.0/" },
  { what: "Sher Dor Madrasa, The Registan, Samarkand", by: "Fabio Achilli", license: "CC BY 2.0", href: "https://commons.wikimedia.org/w/index.php?curid=109954549", licenseHref: "https://creativecommons.org/licenses/by/2.0/" },
];

export default function Page() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Credits"
        title="Photo credits"
        intro="Other photography on this site belongs to GG Travels & Tours."
        image="/images/bali-terraces.webp"
        imageAlt="Rice terraces in Bali"
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Photo credits", path: "/photo-credits/" },
        ]}
      />
      <section className="panel panel-light"><div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <ul className="divide-y divide-navy-900/10">
          {credits.map((c) => (
            <li key={c.href} className="py-5">
              <a href={c.href} target="_blank" rel="noopener noreferrer" className="inline-block py-1 font-semibold text-navy-900 underline-offset-4 hover:underline">{c.what}</a>
              <p className="text-slate-brand">
                by {c.by} ·{" "}
                {c.licenseHref ? (
                  <a href={c.licenseHref} target="_blank" rel="noopener noreferrer" className="inline-block py-1 underline-offset-4 hover:underline">{c.license}</a>
                ) : (
                  c.license
                )}{" "}
                · resized and compressed
              </p>
            </li>
          ))}
        </ul>
      </div></section>
    </SiteShell>
  );
}
