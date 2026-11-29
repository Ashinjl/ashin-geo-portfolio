"use client";

import { setConsent } from "@/lib/analytics";

/** Brings the cookie banner back so a visitor can change or withdraw their choice. */
export function CookieSettings() {
  return (
    <button type="button" onClick={() => setConsent(null)} className="transition-colors hover:text-foreground">
      Cookie settings
    </button>
  );
}
