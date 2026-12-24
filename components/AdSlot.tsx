"use client";

import { useEffect } from "react";

interface AdSlotProps {
  slotId?: string;
  label?: string;
  variant?: "banner" | "rectangle" | "in-article";
  className?: string;
}

/**
 * Policy-friendly Google AdSense container.
 * Replace NEXT_PUBLIC_ADSENSE_CLIENT in .env.local (e.g. ca-pub-XXXXXXXXXXXX)
 * and pass your AdSense data-ad-slot ID to activate live ads.
 */
export function AdSlot({
  slotId,
  label = "Advertisement",
  variant = "banner",
  className = "",
}: AdSlotProps) {
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  useEffect(() => {
    if (adsenseClient && slotId && typeof window !== "undefined") {
      try {
        const w = window as unknown as { adsbygoogle?: unknown[] };
        w.adsbygoogle = w.adsbygoogle || [];
        w.adsbygoogle.push({});
      } catch {
        // Ignore AdSense push errors during local development
      }
    }
  }, [adsenseClient, slotId]);

  if (adsenseClient && slotId) {
    return (
      <div className={`w-full overflow-hidden rounded-xl border border-border bg-card p-2 ${className}`}>
        <p className="mb-1 text-center text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <ins
          className="adsbygoogle block"
          style={{ display: "block" }}
          data-ad-client={adsenseClient}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    );
  }

  return null;
}
