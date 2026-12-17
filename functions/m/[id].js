// gy-a2xps.9 — GET /m/<exercise_media.id>: the public media page.
//
// WHAT THIS PAGE IS. When a trainer sends a workout PDF, the exercise video link
// in that PDF points here. Gymbo is TRAINER-FACING -- there is no client login
// and there never will be -- so this page is the ONLY surface on which a trainee
// ever sees anything we made. It must work with no account, no app, and no
// JavaScript beyond what the video element needs.
//
// AND IT IS THE COMPLIANCE SURFACE. CC-BY-SA 4.0 attribution for wger motion is
// a LICENCE OBLIGATION discharged here, and the takedown route below is the
// mitigation the founder accepted in place of model releases. Both are rendered
// from stored provenance, never hand-authored.
//
// 🔴 THE LINK IS PERMANENT AND WE CANNOT RECALL IT. A PDF on a trainee's phone
// cannot be rewritten. Every id served here must therefore be stable forever,
// which is why the importer UPSERTs on the natural key instead of
// delete-then-insert (ratified by pm). Treat this URL shape as an external API.
import { esc, attributionIsComplete, fetchMediaPage, isHttpUrl, publicObjectUrl } from "./_shared.js";
import { rootVars } from "../_forge.js";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Design tokens, values copied from src/forge/forge.css.
//
// This is a SECOND COPY and I am not pretending otherwise -- a Pages Function
// cannot import the app's hashed CSS bundle. Dual source is a real cost, so it
// is a CHECKED copy: tests/forge-token-drift.test.mjs reads forge.css and fails
// if any value here stops matching. Drift becomes a red test rather than a page
// that slowly stops looking like Gymbo.
const CSS = `
:root{${rootVars(["brand-amber-text-light", "brand-marigold-500", "grey-muted-fg-dark", "grey-muted-fg-light", "neutral-dark-0", "neutral-dark-1", "neutral-dark-3", "neutral-dark-fg", "neutral-light-0", "neutral-light-1", "neutral-light-3", "neutral-light-fg", "status-destructive-dark", "status-destructive-light"])}
  --bg:var(--g-color-neutral-light-0); --card:var(--g-color-neutral-light-1); --fg:var(--g-color-neutral-light-fg); --muted:var(--g-color-grey-muted-fg-light); --brand:var(--g-color-brand-amber-text-light);
  --alert:var(--g-color-status-destructive-light); --line:var(--g-color-neutral-light-3);
}
@media (prefers-color-scheme:dark){:root{
  --bg:var(--g-color-neutral-dark-0); --card:var(--g-color-neutral-dark-1); --fg:var(--g-color-neutral-dark-fg); --muted:var(--g-color-grey-muted-fg-dark); --brand:var(--g-color-brand-marigold-500);
  --alert:var(--g-color-status-destructive-dark); --line:var(--g-color-neutral-dark-3);
}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--fg);
  font-family:'Open Sans',system-ui,sans-serif;font-size:14px;line-height:1.55}
.wrap{max-width:720px;margin:0 auto;padding:24px 16px 48px}
h1{font-family:Merriweather,Georgia,serif;font-size:20px;margin:0 0 4px;font-weight:700}
.card{background:var(--card);border-radius:20px;padding:16px;margin:16px 0}
video,img.asset{width:100%;border-radius:12px;display:block;background:var(--g-color-neutral-dark-0)}
/* ATTRIBUTION. 11px is the smallest legitimate stop -- there is no 13px token
   and 600 is absent from the SSOT. De-emphasis is the MUTED FOREGROUND token,
   never opacity on the body token: opacity is what produced the 2.05:1 and
   1.58:1 failures on this rig. Measured 6.18:1 light / 9.29:1 dark. */
.attr{font-size:11px;color:var(--muted);margin-top:16px;padding-top:12px;
  border-top:1px solid var(--line)}
.attr a{color:var(--muted)}
.attr .lic{display:inline-block;margin-top:6px;font-weight:500}
.src{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.04em;
  text-transform:uppercase;color:var(--brand);margin-bottom:8px}
.state{border:1px solid var(--line);border-radius:12px;padding:16px;
  color:var(--fg);background:var(--card)}
.state h2{font-size:16px;margin:0 0 8px}
.state .why{color:var(--muted);font-size:12px}
.foot{margin-top:32px;font-size:12px;color:var(--muted)}
.foot a{color:var(--muted)}
`;

const page = (title, body, status = 200) =>
  new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} - Gymbo</title>
<meta name="robots" content="noindex">
<style>${CSS}</style></head><body><div class="wrap">${body}
<p class="foot">Shared from <a href="https://getgymbo.com/?utm_source=media-page&amp;utm_medium=product&amp;utm_campaign=m-footer">Gymbo</a>. If you appear in
this footage or hold rights in it, you can
<a href="/m/takedown">request its removal</a>.</p>
</div></body></html>`,
    { status, headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } },
  );

// The takedown route lives on THIS page, not behind a signup.
//
// The people it exists for -- a performer who found the clip through a PDF -- are
// not Gymbo users and will never create an account to complain about their own
// image. A route reachable only after signing up is not discoverable to them,
// so the link sits in the footer of every media page including the unavailable
// ones. Especially the unavailable ones: that is where someone checking whether
// their earlier request took effect will land.

// An honest unavailable state, never a blank frame and never a bare 404.
//
// The bead is explicit that a 404 alone is not proof of disposition. A trainee
// hitting a suppressed clip must be told the asset is unavailable, so the
// trainer who sent the PDF does not conclude the app is broken -- and so a
// rightsholder can see their request took effect.
const unavailable = (why) =>
  page("Video unavailable", `<div class="state"><h2>This video is not available</h2>
<p class="why">${esc(why)}</p></div>`, 404);

export async function onRequestGet(context) {
  const { env, params } = context;
  const id = String(params.id || "");

  // Reject anything that is not a uuid before it reaches PostgREST, so a
  // malformed id is a cheap 404 rather than a filter we hand upstream.
  if (!UUID_RE.test(id)) return unavailable("That link does not point to a video we have.");

  // gy-gcr22: ONE anon RPC, no service-role key (founder decision 2026-09-14).
  // The RPC returns attribution and paths ONLY for an available, attribution-
  // complete row with a rendition; for anything else it returns a state and no
  // data, so a withdrawn clip cannot leak through this page even by accident.
  //
  // SUPPRESSION IS STILL CHECKED ON EVERY REQUEST, and it is the same predicate
  // the app reads (exercise_media_for_app), so one flip takes the asset down on
  // both surfaces at once.
  const r = await fetchMediaPage(env, id);
  if (r.kind === "error") return unavailable("This video cannot be shown right now.");
  if (r.kind === "not_found") return unavailable("That link does not point to a video we have.");
  if (r.kind === "withdrawn") {
    return unavailable("This video has been withdrawn following a removal request.");
  }
  if (r.kind !== "ok") return unavailable("This video is not currently available.");
  const m = r.m;

  // FAIL-CLOSED ON PROVENANCE. Missing attribution means the MEDIA does not
  // render -- not the media with the credit quietly dropped.
  if (!attributionIsComplete(m)) {
    // The id comes from the validated route param, NOT from the RPC row: media_page
    // is keyed by id and does not return one, so reading m.id logs `undefined` in
    // exactly the branch an operator is debugging.
    console.error("[media] incomplete provenance, refusing to publish", id);
    return unavailable("This video is not currently available.");
  }

  // THE RENDITION, NEVER THE MASTER (gy-wx6ja AC1). This page does not read
  // object_path at all, so a row with a master and no rendition cannot fall back
  // to serving hundreds of MB to a trainee on mobile data.
  if (!m.video_object_path) return unavailable("This video is not currently available.");
  const src = publicObjectUrl(env, m.video_object_path);
  const poster = m.poster_object_path ? publicObjectUrl(env, m.poster_object_path) : null;

  const isVideo = m.asset_kind === "video" || m.asset_kind === "animation";
  // preload="none" with a poster: nothing is fetched until the viewer presses play.
  const asset = isVideo
    ? `<video controls playsinline preload="none"${poster ? ` poster="${esc(poster)}"` : ""} src="${esc(src)}"></video>`
    : `<img class="asset" alt="Exercise demonstration" src="${esc(src)}">`;

  // TWO SOURCES, TWO TREATMENTS, VISIBLY DISTINCT (AC2). A public-domain FEDB
  // still and a CC-BY-SA wger clip must never imply one licence covers both, so
  // the licence block is built from this row's own fields and the source is
  // named on the face of it.
  //
  // NO ADDED RESTRICTIONS ANYWHERE ON THIS PAGE. CC-BY-SA forbids imposing
  // further reuse terms, so there is deliberately no "do not share" or "for
  // personal use" copy near this media -- that would be a licence breach
  // authored in the design layer.
  // gm-31d5 item 5: these three URLs come from the database and went straight into href. An href of
  // javascript: or data: is script on click, so only http(s) becomes a link; anything else is shown as plain
  // text, so the credit stays and the attribution is not lost.
  const link = (url, label) => (isHttpUrl(url) ? `<a href="${esc(url)}" rel="noopener nofollow">${label}</a>` : label);
  let attribution;
  if (m.source === "wger") {
    const author = esc(m.author);
    // author_url comes from the RPC (exercise_media_for_app carries it). Measured
    // against the live wger API on 2026-09-09, license_author_url is empty on 78
    // of 78 videos, so today every credit is plain text and this branch is
    // dormant until wger starts supplying the URI.
    const authorHtml = link(m.author_url, author);
    attribution = `<div class="attr">
<span class="src">Creative Commons</span><br>
Video by ${authorHtml}, via
${link(m.source_url, "wger")}.
<span class="lic">Licensed under
${link(m.licence_url, esc(m.licence_name))}.</span>
${String(m.modification_note ?? "").trim() ? `<br>Modified by Gymbo: ${esc(m.modification_note)}` : ""}
</div>`;
  } else {
    attribution = `<div class="attr">
<span class="src">Public domain</span><br>
Still image from the Free Exercise Database, released under
<a href="https://unlicense.org/" rel="noopener nofollow">${esc(m.licence_name)}</a>.
No attribution is required.
</div>`;
  }

  return page("Exercise video", `<h1>Exercise demonstration</h1>
<div class="card">${asset}${attribution}</div>`);
}
