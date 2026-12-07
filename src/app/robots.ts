import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Allow all standard crawlers
      { userAgent: "*", allow: "/" },
      // Explicitly allow AI search crawlers (these answer queries, not train models)
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "bingbot", allow: "/" },
      { userAgent: "anthropic-ai", allow: "/" },
      // Block model-training crawlers (keep content out of training data)
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "CCBot", disallow: "/" },
      { userAgent: "Common Crawl", disallow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
