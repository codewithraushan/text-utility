import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { type Tool, toolsByPriority } from "@/data/tools";
import { AdSlot } from "@/components/ads/ad-slot";

export type FaqItem = { q: string; a: string };

type ToolPageProps = {
  tool: Tool;
  /** The interactive client tool. */
  children: React.ReactNode;
  /** SEO long-form content (rendered inside a `.content` wrapper). */
  article: React.ReactNode;
  faqs: FaqItem[];
};

/**
 * Shared chrome for every tool route: breadcrumb, H1, the interactive tool,
 * an ad slot, long-form SEO content, an FAQ with FAQPage + Breadcrumb JSON-LD,
 * and related-tool links. Keeps each tool page focused on its widget.
 */
export function ToolPage({ tool, children, article, faqs }: ToolPageProps) {
  const related = toolsByPriority.filter((t) => t.slug !== tool.slug).slice(0, 4);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Tools", item: `${siteConfig.url}/tools` },
      { "@type": "ListItem", position: 3, name: tool.name, item: `${siteConfig.url}/${tool.slug}` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.title,
    url: `${siteConfig.url}/${tool.slug}`,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: tool.description,
  };

  return (
    <article className="container max-w-4xl py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }} />

      <nav className="flex items-center gap-1 text-xs text-muted-foreground" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-foreground">Home</Link>
        <ChevronRight className="h-3 w-3" />
        <Link href="/tools" className="hover:text-foreground">Tools</Link>
        <ChevronRight className="h-3 w-3" />
        <span className="text-foreground">{tool.name}</span>
      </nav>

      <header className="mt-4">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{tool.title}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{tool.description}</p>
      </header>

      <section className="mt-8 rounded-2xl border bg-card p-4 shadow-sm sm:p-6">{children}</section>

      <AdSlot />

      <section className="content mt-10">{article}</section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold tracking-tight">Frequently Asked Questions</h2>
        <div className="divide-y rounded-2xl border">
          {faqs.map((f, i) => (
            <details key={i} className="group p-4 open:bg-muted/30">
              <summary className="cursor-pointer list-none font-semibold marker:hidden">
                <span className="flex items-center justify-between gap-2">
                  {f.q}
                  <ChevronRight className="h-4 w-4 shrink-0 transition-transform group-open:rotate-90" />
                </span>
              </summary>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold tracking-tight">Related tools</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {related.map((t) => (
            <Link
              key={t.slug}
              href={`/${t.slug}`}
              className="rounded-xl border p-4 transition-colors hover:border-primary/50 hover:bg-muted/40"
            >
              <p className="font-semibold">{t.name}</p>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{t.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
