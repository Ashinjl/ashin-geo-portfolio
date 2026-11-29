"use client";

import { useEffect, useSyncExternalStore } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Button } from "@/components/ui/button";
import { getConsent, setConsent, subscribeConsent, track } from "@/lib/analytics";
import { site } from "@/lib/site";

/** Which event a link click counts as, or null for links that aren't tracked. */
function eventFor(link: HTMLAnchorElement): string | null {
  const url = new URL(link.href, location.href);
  if (url.protocol === "mailto:") return "email_click";
  if (url.hostname === "wa.me") return "whatsapp_click";
  if (url.href.startsWith(site.linkedin)) return "linkedin_click";
  if (url.origin === location.origin) return url.hash === "#contact" ? "contact_cta_click" : null;
  return "project_visit";
}

/**
 * Google Analytics, loaded only after the visitor accepts. Also records contact and project link clicks
 * with one listener, so new links are covered without extra code.
 */
export function Analytics() {
  // `undefined` on the server and during hydration, so the banner never flashes for returning visitors.
  const consent = useSyncExternalStore(subscribeConsent, getConsent, () => undefined);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;
      const event = eventFor(link);
      if (!event) return;
      // Only project links send their address; contact links would include a phone number or email.
      track(event, event === "project_visit" ? { link_url: link.href } : { link_text: link.textContent?.trim() ?? "" });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      {consent === "granted" && process.env.NODE_ENV === "production" && <GoogleAnalytics gaId={site.gaId} />}
      {consent === null && (
        <section
          aria-label="Cookie choice"
          className="fixed inset-x-3 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[60] rounded-3xl border border-line bg-background p-5 shadow-[0_20px_40px_-20px_rgba(60,30,90,0.5)] sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-sm"
        >
          <p className="text-sm leading-relaxed text-pretty">
            May I use Google Analytics cookies to see how this site is used? Nothing is tracked unless you accept.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={() => setConsent("denied")}>
              Decline
            </Button>
            <Button variant="primary" onClick={() => setConsent("granted")}>
              Accept
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
