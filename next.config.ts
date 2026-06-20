import type { NextConfig } from "next";

/*
 * Static export for GitHub Pages.
 *
 * `output: "export"` emits a fully static `out/` directory (HTML + JS + assets)
 * with no Node/edge server - exactly what GitHub Pages serves. Because there's
 * no server, runtime features are off by design: no `headers()` (GitHub Pages
 * can't set custom HTTP headers - security headers are added via a CSP <meta>
 * in the root layout instead) and no server image optimization (`unoptimized`).
 *
 * The site is served at a subdomain (pdf-utility.sarkariworld.com via CNAME),
 * at the domain root, so no basePath/assetPrefix is needed.
 */
const nextConfig: NextConfig = {
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
