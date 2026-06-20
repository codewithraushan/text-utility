import Link from "next/link";

import { siteConfig } from "@/lib/site";
import { toolsByPriority } from "@/data/tools";

const legal = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/disclaimer", label: "Disclaimer" },
];

export function Footer() {
  return (
    <footer className="mt-16 border-t bg-muted/30">
      <div className="container grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="text-lg font-bold">{siteConfig.name}</p>
          <p className="mt-2 max-w-xs text-sm text-muted-foreground">
            Free, private text tools that run entirely in your browser. Your
            text never leaves your device.
          </p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Tools</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {toolsByPriority.map((t) => (
              <li key={t.slug}>
                <Link href={`/${t.slug}`} className="hover:text-foreground">
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Site</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold">Contact</p>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>
              <a href={`mailto:${siteConfig.contact.email}`} className="hover:text-foreground">
                {siteConfig.contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t py-6">
        <p className="container text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.name} &middot; Powered by{" "}
          {siteConfig.poweredBy}. All processing happens locally in your browser.
        </p>
      </div>
    </footer>
  );
}
