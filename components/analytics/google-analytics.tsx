"use client";

import Script from "next/script";

/*
 * Google Analytics 4 (gtag.js).
 *
 * The measurement id is a PUBLIC, non-secret value that ships to every visitor
 * by design (like the Clarity project id), so it's safe in the client bundle.
 * Set it per-deployment via NEXT_PUBLIC_GA_MEASUREMENT_ID. The env value is
 * treated as untrusted build input and allow-listed to GA's id format before
 * being interpolated into the inline config, so a malformed value can't break
 * out of the string literal (script-injection safe). Loaded `afterInteractive`
 * so it never blocks paint. Renders nothing until a valid id is provided.
 */
const RAW_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
const GA_ID = /^G-[A-Z0-9]{4,16}$/.test(RAW_ID) ? RAW_ID : "";

export function GoogleAnalytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script
        id="ga-loader"
        strategy="afterInteractive"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
      </Script>
    </>
  );
}
