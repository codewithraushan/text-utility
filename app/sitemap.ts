import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";
import { tools } from "@/data/tools";

// Required for `output: export` - emit a static sitemap.xml at build time.
export const dynamic = "force-static";

// Stable publish date for evergreen content pages. Pinned (not `new Date()`) so
// lastmod reflects real content change, not every deploy - noise to crawlers.
const CONTENT_PAGES_UPDATED = new Date("2026-06-20");

function newestToolDate(): Date {
  const newest = tools.reduce(
    (max, t) => (t.addedAt > max ? t.addedAt : max),
    "1970-01-01",
  );
  return new Date(newest);
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  const lastAdded = newestToolDate();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: base, lastModified: lastAdded, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/tools`, lastModified: lastAdded, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, lastModified: CONTENT_PAGES_UPDATED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/contact`, lastModified: CONTENT_PAGES_UPDATED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/privacy`, lastModified: CONTENT_PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: CONTENT_PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/disclaimer`, lastModified: CONTENT_PAGES_UPDATED, changeFrequency: "yearly", priority: 0.3 },
  ];

  const toolRoutes: MetadataRoute.Sitemap = tools.map((t) => ({
    url: `${base}/${t.slug}`,
    lastModified: new Date(t.addedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...toolRoutes];
}
