import type { NextConfig } from "next";

// Static export for GitHub Pages: `next build` writes the whole site to `out/`.
// PAGES_BASE_PATH is set by the deploy workflow: "/<repo>" while the site lives at
// <user>.github.io/<repo>/, and empty once the custom domain (ggtravelsandtours.com) is connected.
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: {
    // Static export can't optimise images at request time, so we serve pre-generated widths.
    loader: "custom",
    loaderFile: "./src/image-loader.ts",
    deviceSizes: [640, 828, 1080, 1440, 1920],
    imageSizes: [64, 128, 256, 384],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
