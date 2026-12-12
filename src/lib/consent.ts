/**
 * gy-2vvvgl.1: Google Tag Manager behind consent.
 *
 * NOTHING from Google loads until the visitor presses Accept: no gtm.js, no cookie, no ping.
 * The standard <noscript> iframe is left out on purpose: a visitor without JavaScript cannot
 * consent, and the iframe would call Google anyway.
 */
export const GTM_ID = "GTM-M9DFKW9H";
export const CONSENT_KEY = "gymbo-cookie-consent";
/** Bump when the banner sentence changes: an older choice is then asked again. */
export const CONSENT_COPY_VERSION = "2026-12-12";
export const OPEN_CONSENT_EVENT = "gymbo:cookie-settings";
const SCRIPT_ID = "gymbo-gtm";

export type Choice = "granted" | "denied";

export function readChoice(): Choice | null {
  try {
    const saved = JSON.parse(window.localStorage.getItem(CONSENT_KEY) ?? "null");
    if (saved?.version !== CONSENT_COPY_VERSION) return null;
    return saved.choice === "granted" || saved.choice === "denied" ? saved.choice : null;
  } catch {
    return null; // unreadable storage means "not asked", which loads nothing
  }
}

function saveChoice(choice: Choice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify({ choice, version: CONSENT_COPY_VERSION, at: new Date().toISOString() }));
  } catch {
    /* storage blocked: the choice holds for this page view only */
  }
}

// Consent Mode reads the `arguments` object itself, so this cannot be a rest-parameter array.
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (window as any).dataLayer.push(arguments);
}

const DENIED = { analytics_storage: "denied", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" } as const;

/**
 * gm-cz1.21 (compliance + pm ruling, gy-lczjoj): no Google tag on the free tool pages. They promise "Nothing
 * you type is stored or sent", and what is typed there is often a trainer's client who never saw the banner.
 * Google's automatic form detection after Accept would break that promise, so the loader skips /tools and
 * /tools/**, for a fresh Accept and for a stored one. Umami is not affected.
 */
export function isToolPath(pathname: string): boolean {
  return pathname === "/tools" || pathname.startsWith("/tools/");
}

export function loadGtm() {
  if (isToolPath(window.location.pathname)) return;
  if (document.getElementById(SCRIPT_ID)) return;
  const w = window as any;
  w.dataLayer = w.dataLayer || [];
  gtag("consent", "default", DENIED);
  // The banner names Analytics and Ads cookies and the hashed form email or phone, so those storages and
  // ad_user_data are granted (gm-cz1.21, compliance text on gy-rmdtke). There is no ad personalisation:
  // it is not disclosed, so ad_personalization stays denied.
  gtag("consent", "update", { analytics_storage: "granted", ad_storage: "granted", ad_user_data: "granted" });
  w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = SCRIPT_ID;
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(s);
}

function deleteGoogleCookies() {
  const parts = window.location.hostname.split(".");
  // GA sets its cookie on the widest domain it can, so expire every suffix of the hostname.
  const domains = ["", ...parts.map((_, i) => parts.slice(i).join(".")).flatMap((d) => [d, `.${d}`])];
  for (const name of document.cookie.split(";").map((c) => c.split("=")[0].trim())) {
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ""}`;
    }
  }
}

export function accept() {
  saveChoice("granted");
  loadGtm();
}

export function decline() {
  saveChoice("denied");
  const loaded = !!document.getElementById(SCRIPT_ID);
  if (loaded) gtag("consent", "update", DENIED);
  deleteGoogleCookies();
  // Loaded code cannot be unloaded: reload so the page runs without it.
  if (loaded) window.location.reload();
}
