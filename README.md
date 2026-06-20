# Text Utility

Free, private, browser-based text tools by **Sarkari World** — word counter,
case converter, sort & remove duplicate lines, find & replace, text compare,
remove extra spaces and lorem ipsum generator. Every tool runs entirely in the
browser; text is never uploaded.

Live: https://text-utility.sarkariworld.com

## Stack

- **Next.js 15** (App Router) with `output: "export"` — a fully static site.
- **Tailwind CSS** for styling, **next-themes** for dark mode.
- No backend and no heavy dependencies — all tools are pure client-side string
  operations (the diff tool uses a small in-house LCS line diff).

## Develop

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to ./out
npm run lint
npm run typecheck
```

## Adding a tool

1. Add an entry to `data/tools.ts`.
2. Create the interactive client in `components/tools/clients/`.
3. Create the route at `app/<slug>/page.tsx` using the shared `ToolPage`.

The home grid, navigation, sitemap and cross-links update automatically from
the registry.

## Deployment

Static export to GitHub Pages. The custom domain is configured via
`public/CNAME` (`text-utility.sarkariworld.com`). Built `out/` is published to a
`gh-pages` branch.

### Build-time configuration (all public, non-secret)

| Env var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical/sitemap base URL |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Search Console verification token |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics 4 id (`G-…`) |
| `NEXT_PUBLIC_CLARITY_PROJECT_ID` | Microsoft Clarity project id |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | AdSense publisher id (`ca-pub-…`) |

## Privacy

No backend. All processing is client-side, so user text never leaves the
device. A Content-Security-Policy is delivered via `<meta>` (GitHub Pages can't
set HTTP headers) as a defence-in-depth baseline.
