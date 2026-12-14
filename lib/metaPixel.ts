// Meta Pixel for measuring ads, in the browser. It loads only after the
// visitor accepts cookies (the consent banner, components/CookieConsent.tsx);
// before that, or after a refusal, every call here does nothing.
// The pixel id is public (it is in every page that uses it).
export const META_PIXEL_ID = "2369738670202744";

const KEY = "cookie_consent";
export type Consent = "granted" | "denied";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; loaded?: boolean; version?: string; push?: unknown };
declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

export function getConsent(): Consent | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(v: Consent) {
  try {
    localStorage.setItem(KEY, v);
  } catch {
    /* storage blocked: the choice lasts for this page only */
  }
  if (v === "denied") clearAdCookies();
  window.dispatchEvent(new Event("cookie-consent"));
}

/** Meta's standard loader: queue calls until fbevents.js arrives. */
function loadPixel() {
  if (window.fbq) return;
  const q = function (...args: unknown[]) {
    if (q.callMethod) q.callMethod(...args);
    else q.queue.push(args);
  } as Fbq;
  q.push = q;
  q.loaded = true;
  q.version = "2.0";
  q.queue = [];
  window.fbq = q;
  window._fbq = q;
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(s);
  q("init", META_PIXEL_ID);
}

/** Send an event (PageView, CompleteRegistration, InitiateCheckout, Purchase). */
export function track(event: string, params?: Record<string, unknown>, eventId?: string) {
  if (typeof window === "undefined" || getConsent() !== "granted") return;
  loadPixel();
  window.fbq?.("track", event, params ?? {}, eventId ? { eventID: eventId } : undefined);
}

function readCookie(name: string) {
  const m = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : undefined;
}

/** Meta's browser cookies, sent with an order so the server can report the purchase. */
export function adCookies(): { fbp?: string; fbc?: string } | null {
  if (typeof window === "undefined" || getConsent() !== "granted") return null;
  let fbc = readCookie("_fbc");
  // Arrived from an ad but the pixel hasn't set _fbc yet: build it from the click id.
  const click = new URLSearchParams(window.location.search).get("fbclid");
  if (!fbc && click) fbc = `fb.1.${Date.now()}.${click}`;
  return { fbp: readCookie("_fbp"), fbc };
}

function clearAdCookies() {
  const host = window.location.hostname.replace(/^www\./, "");
  for (const name of ["_fbp", "_fbc"]) {
    for (const domain of ["", `; domain=.${host}`]) {
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
}
