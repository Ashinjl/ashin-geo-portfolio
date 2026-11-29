"use client";

import { useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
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
          className="fixed bottom-[calc(0.75rem+env(safe-area-inset-bottom))] left-3 right-[5.25rem] z-[60] rounded-2xl border border-line bg-background p-3 shadow-[0_20px_40px_-20px_rgba(60,30,90,0.5)] sm:bottom-24 sm:left-auto sm:right-6 sm:w-72 sm:p-4"
        >
          <p className="text-xs leading-relaxed text-pretty sm:text-[0.8125rem]">
            May I use Google Analytics cookies to see how this site is used? Nothing is tracked unless you accept.{" "}
            <Link href="/privacy" className="font-semibold underline underline-offset-2">
              Privacy policy
            </Link>
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            <Button variant="outline" className="h-9 px-3" onClick={() => setConsent("denied")}>
              Decline
            </Button>
            <Button variant="primary" className="h-9 px-3" onClick={() => setConsent("granted")}>
              Accept
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
