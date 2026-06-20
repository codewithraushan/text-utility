import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { toolsByPriority } from "@/data/tools";
import { ToolIcon } from "@/components/tools/tool-icon";

export const metadata: Metadata = {
  title: "All Text Tools",
  description: `Browse every free, browser-based text tool from ${siteConfig.name}: word counter, case converter, sort & remove duplicate lines, find & replace, text compare and lorem ipsum. No upload, no sign-up.`,
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <div className="container max-w-5xl py-10">
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">All Text Tools</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Every tool runs entirely in your browser. Your text is never uploaded.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {toolsByPriority.map((t) => (
          <Link
            key={t.slug}
            href={`/${t.slug}`}
            className="group flex gap-4 rounded-2xl border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-md"
          >
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ToolIcon name={t.icon} className="h-5 w-5" />
            </span>
            <span>
              <span className="flex items-center gap-1 font-semibold">
                {t.name}
                <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">{t.description}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
