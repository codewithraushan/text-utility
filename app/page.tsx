import Link from "next/link";
import { ArrowRight, ShieldCheck, Zap, WifiOff } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { toolsByPriority } from "@/data/tools";
import { ToolIcon } from "@/components/tools/tool-icon";
import { AdSlot } from "@/components/ads/ad-slot";

const benefits = [
  { icon: ShieldCheck, title: "100% Private", text: "Your text is processed in your browser and never uploaded to any server." },
  { icon: Zap, title: "Instant", text: "No queues, no waiting. Everything updates live as you type." },
  { icon: WifiOff, title: "Works Offline", text: "Once the page loads, the tools keep working even without internet." },
];

export default function HomePage() {
  return (
    <>
      <section className="border-b bg-gradient-to-b from-primary/5 to-background">
        <div className="container py-16 text-center sm:py-20">
          <span className="inline-flex items-center gap-1 rounded-full border bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            No upload · Text never leaves your device
          </span>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Free Online Text Tools That Run in Your Browser
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Count words, convert case, sort and de-duplicate lines, find &amp;
            replace, compare text and generate lorem ipsum &mdash; all privately,
            with no sign-up.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/word-counter"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground hover:bg-primary/90"
            >
              Word Counter <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools"
              className="inline-flex items-center gap-2 rounded-lg border px-6 py-3 font-medium hover:bg-muted"
            >
              Browse all tools
            </Link>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <h2 className="text-2xl font-bold tracking-tight">All text tools</h2>
        <p className="mt-1 text-muted-foreground">Pick a tool to get started. Everything is free.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {toolsByPriority.map((t) => (
            <Link
              key={t.slug}
              href={`/${t.slug}`}
              className="group rounded-2xl border bg-card p-5 transition-all hover:border-primary/50 hover:shadow-md"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ToolIcon name={t.icon} className="h-5 w-5" />
              </span>
              <p className="mt-4 flex items-center gap-1 font-semibold">
                {t.name}
                <ArrowRight className="h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
              </p>
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{t.description}</p>
            </Link>
          ))}
        </div>
      </section>

      <AdSlot />

      <section className="border-t bg-muted/30">
        <div className="container grid gap-8 py-12 sm:grid-cols-3">
          {benefits.map((b) => (
            <div key={b.title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-background text-primary shadow-sm">
                <b.icon className="h-5 w-5" />
              </span>
              <p className="mt-4 font-semibold">{b.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container content py-12">
        <h2>Text tools that respect your privacy</h2>
        <p>
          {siteConfig.name} is a collection of free, fast and private text
          utilities. Unlike many online text editors that send what you type to a
          remote server, every tool here runs entirely inside your web browser.
          Your notes, lists and documents are never transmitted anywhere &mdash;
          they stay on your device from start to finish.
        </p>
        <h3>Everything you need in one place</h3>
        <p>
          You can <Link href="/word-counter">count words and characters</Link>,{" "}
          <Link href="/case-converter">convert text between cases</Link>,{" "}
          <Link href="/remove-duplicate-lines">remove duplicate lines</Link>,{" "}
          <Link href="/sort-text">sort lines alphabetically or numerically</Link>,{" "}
          <Link href="/find-and-replace">find and replace text</Link>,{" "}
          <Link href="/text-compare">compare two texts</Link>,{" "}
          <Link href="/remove-extra-spaces">clean up extra spaces</Link> and{" "}
          <Link href="/lorem-ipsum-generator">generate placeholder text</Link>{" "}
          &mdash; all without installing anything or creating an account.
        </p>
        <h3>Built for writers, students and developers</h3>
        <p>
          Whether you&rsquo;re staying under a word limit, cleaning up a messy
          copy-paste, de-duplicating a list or checking what changed between two
          drafts, these tools handle it instantly. Because the work happens
          locally, even large blocks of text are processed in real time and your
          content stays completely private.
        </p>
      </section>
    </>
  );
}
