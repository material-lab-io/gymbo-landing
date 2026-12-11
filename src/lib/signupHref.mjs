// gy-ufxgo.11 — the Start free link forwards the visitor's RESOLVED source to the app's /signup.
//
// Registry v6 'The app sign-up hop' (Gymbo-v1 docs/marketing/attribution/acquisition-source-registry.md, #3851):
// append the resolved tuple, never the raw inputs. src=landing stays (entry surface); a NULL key is omitted;
// unknown is forwarded as utm_source=unknown; a referral goes as utm_source=referral&utm_medium=referral with
// NO campaign until the opaque ref_<32hex> token ships (gy-ufxgo.9).
//
// 🔴 WHY A LIST HERE AND NOT resolveSource()'s OUTPUT AS IS. sourceSlug() bounds utm_source by SHAPE (gy-0v33y),
// so ?utm_source=damini-rathi or ?utm_source=9876543210 resolve to those literal slugs. Forwarding that into the
// app URL would carry a name or a phone number across the hop (registry AC3: a slug-shaped value is still a raw
// value). So only a registry source is forwarded by name; any other resolved value goes as unknown, which is
// exactly how reporting reads an off-registry value. When gy-ufxgo.8's allowlist replaces the shape rule this list
// should be read from it instead of repeated here.
//
// Landing resolves the SOURCE only: there is no medium/campaign resolver on landing yet, so medium and campaign
// are NULL and therefore omitted, except the referral medium the registry states outright.

export const FORWARDED_SOURCES = new Set([
  "instagram",
  "google",
  "bing",
  "duckduckgo",
  "yahoo",
  "yandex",
  "referral",
  "directory",
  "linkedin",
  "chatgpt",
  "unknown",
]);

// gm-krg — a COMPLETE registry row on the current page URL is forwarded as is (source + medium + campaign).
// Gymbo acquisition-source registry v7 (Gymbo-v1 docs/marketing/attribution/acquisition-source-registry.md, #3930;
// v6 28 Nov + v7 rows: linkedin/organic_social/founder_post, google/cpc/brand|nonbrand, chatgpt/ai_answer/NULL):
// AC2 rows are canonical tuples, not three independent enums; AC3 no raw values; "Channel links (v6)": a link not in
// that table is not a channel. Only these channels ENTER BY URL TAGS: IG bio, IG DM, directory listing, referral,
// and from v7 LinkedIn founder posts and Google paid search, so only those rows are accepted from the page URL.
// ChatGPT is resolved (tag or referrer, sourceSlug.mjs) and forwarded below as chatgpt + ai_answer.
// /ig (pm ruling 11 Dec, option B): our own redirect emits instagram/social/bio, pinned by ops/utm-vocabulary.md
// (gm-7e6, closed medium set). That exact triple is the IG bio channel, so it crosses as the registry row
// instagram/organic_social/bio; the landing URL and Umami keep "social". Organic search and the IG Android app are referrer-only rows: a URL
// claiming google/organic or instagram/organic_social/android_referrer is not that channel and keeps today's link.
// Anything else, including paid tags such as google/cpc/x that have no row yet, falls back to the resolved source
// below (exact, lowercase, each key once). A raw ?ref= is never forwarded; a referral crosses only as the opaque
// ref_<32hex> campaign that the /r/:token boundary mints.
const DIRECTORY_SLUGS = ["softwaresuggest", "capterra", "getapp", "alternativeto", "saashub", "g2"];
const REFERRAL_CAMPAIGN = /^ref_[0-9a-f]{32}$/;

/** @returns {{ source: string, medium: string, campaign: string } | null} */
export function registryRow(search) {
  let q;
  try {
    q = new URLSearchParams(search ?? "");
  } catch {
    return null;
  }
  const one = (k) => {
    const all = q.getAll(k);
    return all.length === 1 ? all[0] : all.length === 0 ? null : undefined; // undefined = repeated key: not a row
  };
  const source = one("utm_source"), medium = one("utm_medium"), campaign = one("utm_campaign");
  if (source === undefined || medium === undefined || campaign === undefined || !source || !medium) return null;
  const row = (c) => ({ source, medium, campaign: c });
  if (source === "instagram") {
    if (medium === "organic_social" && campaign === "bio") return row(campaign);
    if (medium === "social" && campaign === "bio") return { source, medium: "organic_social", campaign }; // the /ig target
    if (medium === "direct_message" && campaign === "founder_outreach") return row(campaign);
    return null;
  }
  if (source === "linkedin") return medium === "organic_social" && campaign === "founder_post" ? row(campaign) : null;
  if (source === "google") return medium === "cpc" && (campaign === "brand" || campaign === "nonbrand") ? row(campaign) : null;
  if (source === "directory") return medium === "listing" && DIRECTORY_SLUGS.includes(campaign ?? "") ? row(campaign) : null;
  if (source === "referral") return medium === "referral" && REFERRAL_CAMPAIGN.test(campaign ?? "") ? row(campaign) : null;
  return null;
}

/**
 * The sign-up URL for this visitor. `base` is the app sign-up URL with src=landing; `source` is the stored
 * resolved source, or null when this visit was never classified (storage blocked, capture not run).
 * Null forwards nothing: an unmeasured visit is not the same answer as unknown.
 * `search` is the current page's query string: a complete registry row there wins (gm-krg); otherwise as before.
 */
export function signupHref(base, source, search) {
  const url = new URL(base);
  const row = registryRow(search);
  if (row) {
    url.searchParams.set("utm_source", row.source);
    url.searchParams.set("utm_medium", row.medium);
    url.searchParams.set("utm_campaign", row.campaign);
    return url.toString();
  }
  if (source === null || source === undefined) return url.toString();
  const s = FORWARDED_SOURCES.has(source) ? source : "unknown";
  url.searchParams.set("utm_source", s);
  if (s === "referral") url.searchParams.set("utm_medium", "referral");
  if (s === "chatgpt") url.searchParams.set("utm_medium", "ai_answer"); // v7 row chatgpt / ai_answer / NULL
  return url.toString();
}
