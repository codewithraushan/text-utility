/**
 * Production URL. Overridable at build time via NEXT_PUBLIC_SITE_URL (a public,
 * non-secret value) so previews/staging resolve correct canonical + sitemap
 * URLs. Defaults to the production subdomain.
 */
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://text-utility.sarkariworld.com"
).replace(/\/$/, "");

/** Central site config - single source of truth for SEO + branding. */
export const siteConfig = {
  name: "Text Utility",
  shortName: "Text Utility",
  poweredBy: "Sarkari World",
  domain: "text-utility.sarkariworld.com",
  url: SITE_URL,
  tagline: "Free Online Text Tools",
  description:
    "Free online text tools that work right in your browser - word and character counter, case converter, sort and remove duplicate lines, find and replace, compare text and lorem ipsum generator. No upload, no sign-up; your text never leaves your device. From Sarkari World.",
  contact: {
    email: "info@sarkariworld.com",
    phone: "9060702491",
  },
  // Used as the OpenGraph image generator route fallback.
  ogImage: "/opengraph-image",
  locale: "en_IN",
  themeColor: {
    light: "#ffffff",
    dark: "#0a0e1a",
  },
} as const;

export type SiteConfig = typeof siteConfig;
