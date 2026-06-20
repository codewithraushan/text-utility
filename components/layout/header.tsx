"use client";

import Link from "next/link";
import { useState } from "react";
import { Type, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";
import { toolsByPriority } from "@/data/tools";
import { ThemeToggle } from "@/components/layout/theme-toggle";

const topTools = toolsByPriority.slice(0, 5);

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Type className="h-5 w-5" />
          </span>
          <span className="text-lg leading-tight">
            {siteConfig.name}
            <span className="block text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              by {siteConfig.poweredBy}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {topTools.map((t) => (
            <Link
              key={t.slug}
              href={`/${t.slug}`}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.name}
            </Link>
          ))}
          <Link
            href="/tools"
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            All Tools
          </Link>
          <ThemeToggle />
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div className={cn("border-t md:hidden", open ? "block" : "hidden")}>
        <nav className="container flex flex-col py-2">
          {toolsByPriority.map((t) => (
            <Link
              key={t.slug}
              href={`/${t.slug}`}
              onClick={() => setOpen(false)}
              className="rounded-lg px-2 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {t.name}
            </Link>
          ))}
          <Link
            href="/tools"
            onClick={() => setOpen(false)}
            className="rounded-lg px-2 py-2.5 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            All Tools
          </Link>
        </nav>
      </div>
    </header>
  );
}
