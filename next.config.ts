import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com" },
    ],
  },
  // Old studio-concept pages were replaced by the portfolio (Dec 2026).
  async redirects() {
    return ["sable-and-stone", "tavola", "atrium", "haneul", "meridian", "lumen", "coraline", "wellspring", "atlas-academy", "northstar-academy", "agape-delights", "atelier-form", "yonah-studios-brand", "dos-monos", "verve", "marula-and-co", "ember", "lela", "fiore", "nova", "paramo", "bloom", "studio-kin", "aurelle"].map((slug) => ({
      source: `/work/${slug}`,
      destination: "/work",
      permanent: false,
    }));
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
