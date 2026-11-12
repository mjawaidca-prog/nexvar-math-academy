import type { MetadataRoute } from "next";

/**
 * Robots rules (SEO basics, 2026-11-12): everything public is open
 * to crawlers; the API and the signed-in dashboard stay out of the
 * index. Points crawlers at the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/dashboard"],
    },
    sitemap: "https://math.nexvarlab.com/sitemap.xml",
  };
}
