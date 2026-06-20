"use client";

import Script from "next/script";

/*
 * Google AdSense loader (enables Auto ads / page-level ads once approved).
 *
 * The publisher id (ca-pub-…) is PUBLIC by design - it ships to every visitor
 * and appears in ads.txt - so it is not a secret. Overridable via
 * NEXT_PUBLIC_ADSENSE_CLIENT, validated against AdSense's id format before use
 * so a malformed build value can't be smuggled into the script URL.
 * Loaded `afterInteractive` so it never blocks first paint.
 */
const RAW_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-2346698639969755";
export const ADSENSE_CLIENT = /^ca-pub-[0-9]{10,20}$/.test(RAW_CLIENT) ? RAW_CLIENT : "";

export function AdsenseScript() {
  if (!ADSENSE_CLIENT) return null;

  return (
    <Script
      id="google-adsense"
      strategy="afterInteractive"
      async
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
    />
  );
}
