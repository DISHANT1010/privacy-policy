import type { MetadataRoute } from "next";
import { LAST_UPDATED_ISO, SITE_URL, legalPages } from "@/lib/site";

export const dynamic = "force-static";

/**
 * Sitemap for the legal pages. If www.qunosis.com already serves its own
 * sitemap.xml, merge these three <url> entries into it instead of replacing it.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return legalPages.map((p) => ({
    url: `${SITE_URL}${p.href}`,
    lastModified: LAST_UPDATED_ISO,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));
}
