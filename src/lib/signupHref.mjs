// gy-ufxgo.11, changed by gm-1jc.3 (gtm pm rulings B-D, 3 Dec 2026): the channel the Start free link carries.
//
//   1. the visit came with utm_source on the known list: its utm tags cross as typed (funnel v2 counts channels by them);
//   2. it came with any other utm_*: dropped, the site tuple applies;
//   3. it came with no utm_* and no ref, from a search engine or social site: that source, organic / organic_social;
//   4. otherwise `base` as is (src=landing + getgymbo/website/launch_dec26).
//
// src=landing ALWAYS (it names the page). ref (referral code) crosses on its own. Other values must be token-shaped
// (no spaces, no @, no run of 7+ digits) and a referral never carries utm_campaign, the trainer's code (registry v6).

// The funnel v2 sources, plus referral (the /r/ links) and partner (approved funnel v2 row).
export const KNOWN_SOURCES = new Set(["getgymbo", "instagram", "facebook", "linkedin", "google", "youtube", "waitlist", "isb", "qr", "partner", "referral"]);
const SEARCH = new Set(["google", "bing", "duckduckgo", "yahoo", "yandex"]);
const SOCIAL = new Set(["instagram", "facebook", "linkedin"]);
const CARRIED = ["utm_medium", "utm_campaign", "utm_content", "utm_term"];

const TOKEN = /^[A-Za-z0-9_.-]{1,64}$/;
const PHONE_LIKE = /\d{7,}/;
const safe = (value) => Boolean(value) && TOKEN.test(value) && !PHONE_LIKE.test(value);

/** What to forward for an arrival: its query string, and the source its referrer resolves to (or null). */
export function pickTags(search, referrerSource = null) {
  const query = new URLSearchParams(search);
  const tags = {};
  const source = query.get("utm_source");
  const tagged = [...query.keys()].some((key) => key.startsWith("utm_") || key === "ref");
  if (source && KNOWN_SOURCES.has(source.toLowerCase())) {
    tags.utm_source = source;
    for (const key of CARRIED) if (safe(query.get(key))) tags[key] = query.get(key);
    if (source.toLowerCase() === "referral") {
      tags.utm_medium = "referral";
      delete tags.utm_campaign;
    }
  } else if (!tagged && (SEARCH.has(referrerSource) || SOCIAL.has(referrerSource))) {
    tags.utm_source = referrerSource;
    tags.utm_medium = SEARCH.has(referrerSource) ? "organic" : "organic_social";
    tags.utm_campaign = "launch_dec26";
  }
  if (safe(query.get("ref"))) tags.ref = query.get("ref");
  return tags;
}

/** The sign-up URL for this visitor. `base` is APP_SIGNUP_URL; `tags` is pickTags() of the arrival, or null. */
export function signupHref(base, tags) {
  const entries = Object.entries(tags ?? {});
  if (entries.length === 0) return base;
  const url = new URL(base);
  if (tags.utm_source) for (const key of ["utm_source", ...CARRIED]) url.searchParams.delete(key);
  for (const [key, value] of entries) url.searchParams.set(key, value);
  return url.toString();
}
