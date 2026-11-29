import { sendGAEvent } from "@next/third-parties/google";
import { site } from "@/lib/site";

export type Consent = "granted" | "denied";

const KEY = "analytics-consent";
const CHANGE = "analytics-consent-change";
/** Holds the choice for this visit when storage is blocked. */
let fallback: Consent | null = null;

export function getConsent(): Consent | null {
  try {
    const value = localStorage.getItem(KEY);
    if (value === "granted" || value === "denied") return value;
  } catch {
    /* storage can be blocked */
  }
  return fallback;
}

export function setConsent(value: Consent | null) {
  const wasGranted = getConsent() === "granted";
  fallback = value;
  try {
    if (value) localStorage.setItem(KEY, value);
    else localStorage.removeItem(KEY);
  } catch {
    /* the choice still applies for this visit */
  }
  window.dispatchEvent(new Event(CHANGE));

  // A loaded Google script can't be unloaded: switch it off, remove its cookies and reload.
  if (wasGranted && value !== "granted") {
    (window as unknown as Record<string, unknown>)[`ga-disable-${site.gaId}`] = true;
    const parts = location.hostname.split(".");
    const domains = ["", ...parts.map((_, i) => `; domain=.${parts.slice(i).join(".")}`)];
    document.cookie.split(";").forEach((cookie) => {
      const name = cookie.split("=")[0].trim();
      if (name === "_ga" || name.startsWith("_ga_")) {
        domains.forEach((domain) => (document.cookie = `${name}=; Max-Age=0; path=/${domain}`));
      }
    });
    location.reload();
  }
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGE, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Sends a GA4 event, only after consent and only in production. Never pass names, emails or message text. */
export function track(event: string, params: Record<string, string> = {}) {
  if (process.env.NODE_ENV !== "production" || getConsent() !== "granted") return;
  sendGAEvent("event", event, params);
}
