import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Every crawler, AI crawlers included, may read the site (same as before this file existed).
// The spec leaves blocking or allowing AI crawlers to the founders; add per-bot rules here once decided.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/loading"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
