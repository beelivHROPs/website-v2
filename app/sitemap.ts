import type { MetadataRoute } from "next";
import { SITEMAP_PATHS, SITE_URL } from "@/lib/public-site/seo";

/**
 * /sitemap.xml: the public pages of beeliv.co. Job pages live on talent.beeliv.co (see next.config.ts),
 * a different host, so they belong in that site's own sitemap, not this one.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.8,
  }));
}
