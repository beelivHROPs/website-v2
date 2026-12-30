import type { MetadataRoute } from "next";
import { isProductionEnv } from "@/lib/env/sample-data";
import { SITE_URL } from "@/lib/public-site/seo";

/**
 * /robots.txt. Production: crawl everything except the API. Local and staging stay fully blocked,
 * matching the noindex these environments already send (app/layout.tsx, next.config.ts).
 */
export default function robots(): MetadataRoute.Robots {
  if (!isProductionEnv()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
