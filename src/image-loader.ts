"use client";

import manifest from "@/data/image-manifest.json";

/**
 * Static-export image loader. Each photo in /public/images has pre-generated widths
 * (e.g. hero-collage.w640.webp) listed in src/data/image-manifest.json — regenerate
 * them when you add or replace a photo (see README). Picks the smallest file that is
 * at least as wide as the browser asks for; falls back to the original.
 */
const widths = manifest as Record<string, number[]>;
// next/image does not add basePath to `src` itself (see next.config.ts).
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const available = widths[src];
  if (!available) return src.startsWith("/") ? base + src : src;
  const original = available[available.length - 1];
  const pick = available.find((w) => w >= width) ?? original;
  return base + (pick === original ? src : src.replace(/\.webp$/, `.w${pick}.webp`));
}
