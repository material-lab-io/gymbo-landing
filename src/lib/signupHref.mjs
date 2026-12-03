// gy-ufxgo.11, changed by gm-1jc.3 (gymbo pm ruling R2, 3 Dec 2026): the Start free link carries the visit's own tags.
//
// The visit arrived with utm_*, src or ref: those are forwarded as typed (funnel v2 counts channels by them) and the
// site's own tuple is NOT added. The visit carried none: `base` as is (src=landing + getgymbo/website/launch_dec26).
// src=landing stays unless the visit brought its own src.
//
// Two limits on "as typed":
//   1. only token-shaped values cross: no spaces, no @, no run of 7+ digits (a phone number);
//   2. a referral never carries utm_campaign, which on /r/ links is the trainer's code (registry v6, gy-ufxgo.9).

export const TAG_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src", "ref"];

const TOKEN = /^[A-Za-z0-9_.-]{1,64}$/;
const PHONE_LIKE = /\d{7,}/;

/** The forwardable tags of an arrival's query string (location.search). */
export function pickTags(search) {
  const query = new URLSearchParams(search);
  const tags = {};
  for (const key of TAG_KEYS) {
    const value = query.get(key);
    if (value && TOKEN.test(value) && !PHONE_LIKE.test(value)) tags[key] = value;
  }
  if (tags.utm_source?.toLowerCase() === "referral") delete tags.utm_campaign;
  return tags;
}

/** The sign-up URL for this visitor. `base` is APP_SIGNUP_URL; `tags` is pickTags() of the arrival, or null. */
export function signupHref(base, tags) {
  const entries = Object.entries(tags ?? {});
  if (entries.length === 0) return base;
  const url = new URL(base);
  for (const key of TAG_KEYS) if (key.startsWith("utm_")) url.searchParams.delete(key);
  for (const [key, value] of entries) url.searchParams.set(key, value);
  return url.toString();
}
