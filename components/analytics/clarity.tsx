"use client";

import Script from "next/script";

/*
 * Microsoft Clarity analytics.
 *
 * The project id is a PUBLIC, non-secret value (it ships to every visitor by
 * design - like a GA measurement id), so it's safe in the client bundle.
 * It's overridable via NEXT_PUBLIC_CLARITY_PROJECT_ID, defaulting to the
 * configured project. The env value is treated as untrusted build input and
 * allow-listed to Clarity's id charset before being interpolated into the
 * inline bootstrap, so a malformed value can't break out of the string literal
 * (script-injection safe). Loaded `afterInteractive` so it never blocks paint.
 */
const RAW_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "";
const CLARITY_ID = /^[a-z0-9]{4,32}$/.test(RAW_ID) ? RAW_ID : "";

export function Clarity() {
  if (!CLARITY_ID) return null;

  return (
    <Script id="ms-clarity" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${CLARITY_ID}");`}
    </Script>
  );
}
