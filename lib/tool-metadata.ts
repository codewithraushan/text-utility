import type { Metadata } from "next";

import { getTool } from "@/data/tools";

/** Build per-tool <head> metadata from the tool registry. */
export function toolMetadata(slug: string): Metadata {
  const tool = getTool(slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.description,
    keywords: tool.keywords,
    alternates: { canonical: `/${slug}` },
    openGraph: {
      title: tool.title,
      description: tool.description,
      url: `/${slug}`,
      type: "website",
    },
  };
}
