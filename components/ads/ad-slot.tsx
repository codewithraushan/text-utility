"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";
import { ADSENSE_CLIENT } from "./adsense-script";

/*
 * A single AdSense display unit.
 *
 * Renders the standard <ins class="adsbygoogle"> placeholder and asks AdSense to
 * fill it after mount. The publisher id and the per-unit slot id are PUBLIC,
 * non-secret values by design (they ship to every visitor). The slot id is
 * allow-listed to digits before use so a malformed prop can't be smuggled into
 * the data attribute. Until you create real ad units in the AdSense dashboard
 * and pass their numeric slot ids, the unit simply stays blank - it never
 * breaks the page. A subtle "Advertisement" label keeps us AdSense-policy safe.
 */
type AdSlotProps = {
  /** Numeric ad-unit slot id from the AdSense dashboard. */
  slot?: string;
  format?: string;
  className?: string;
};

export function AdSlot({ slot, format = "auto", className }: AdSlotProps) {
  const ref = useRef<HTMLModElement>(null);
  const pushed = useRef(false);

  const safeSlot = slot && /^[0-9]{6,20}$/.test(slot) ? slot : "";

  useEffect(() => {
    if (!ADSENSE_CLIENT || !safeSlot || pushed.current) return;
    try {
      // @ts-expect-error - adsbygoogle is injected by the AdSense loader script.
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushed.current = true;
    } catch {
      // AdSense not loaded yet (e.g. blocked) - safe to ignore.
    }
  }, [safeSlot]);

  if (!ADSENSE_CLIENT || !safeSlot) {
    // No configured unit yet: reserve nothing, render nothing.
    return null;
  }

  return (
    <div className={cn("my-6 w-full text-center", className)}>
      <span className="mb-1 block text-[10px] uppercase tracking-widest text-muted-foreground/60">
        Advertisement
      </span>
      <ins
        ref={ref}
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={safeSlot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
}
