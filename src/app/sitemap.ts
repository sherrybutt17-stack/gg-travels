import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { visaHref, visas } from "@/data/visas";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/visa-services/", "/destinations/", "/about/", "/contact/"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...visas.map((v) => ({ url: `${site.url}${visaHref(v.slug)}`, changeFrequency: "monthly" as const, priority: v.trending ? 0.9 : 0.7 })),
  ];
}
