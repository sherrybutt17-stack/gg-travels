import { phones, site } from "@/config/site";

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here; escape "<" to avoid closing the script tag early.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/images/hero-collage.webp`,
  email: site.email,
  telephone: [phones.general.tel, phones.premium.tel],
  areaServed: { "@type": "Country", name: "Pakistan" },
  sameAs: [site.instagram, site.facebook],
  description:
    "Pakistan-based travel boutique offering visa assistance and tailor-made international trips for Malaysia, Thailand, Indonesia, Azerbaijan, Turkey, UK, USA, Schengen and more.",
  contactPoint: [
    { "@type": "ContactPoint", telephone: phones.general.tel, contactType: "customer service", areaServed: "PK", availableLanguage: ["English", "Urdu"] },
    { "@type": "ContactPoint", telephone: phones.premium.tel, contactType: "sales", description: "UK, USA and Schengen visas", areaServed: "PK" },
  ],
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  };
}
