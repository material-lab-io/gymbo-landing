import { ArrowRight } from "lucide-react";
import type { CSSProperties, ReactNode, SyntheticEvent } from "react";
import { useWaitlistReveal } from "./lib/waitlistReveal";
import { APP_LOGIN_URL, APP_SIGNUP_URL, LOG_IN_LABEL, START_FREE_LABEL } from "./lib/trialAccess";
import { getAttributionSource } from "./lib/attribution";
import { signupHref } from "./lib/signupHref.mjs";

/* ============================================================================
   forge-ui — shared design tokens and presentational primitives for
   getgymbo.com. Single source of truth so the homepage (App.tsx) and the
   comparison pages stay visually identical. Forge palette: amber #F59E0B /
   marigold #FBBF24 accent on flat beige/charcoal, sentence case, no gradients.
   getgymbo.com is LIGHT ONLY (founder ruling, gy-uesmd 2026-08-12) — there is
   no page-wide theme toggle. `ThemeName` below still exists as a per-section
   variant selector (some sections are permanently dark charcoal accent bands
   by design, e.g. the "brand touchpoints" section and alternating pillar
   rows) — that is unrelated to the removed global dark mode.
   ============================================================================ */

export type ThemeName = "light" | "dark";

// Charcoal/bone/marigold below are always-dark-surface tokens (used by the
// permanently-dark accent-band sections), so they're literal, not CSS vars.
export const F = {
  beige: "var(--c-bg)",
  beigeCard: "var(--c-card)",
  beigeCard2: "var(--c-card2)",
  beigeMuted: "var(--c-muted)",
  ink: "var(--c-ink)",
  inkMuted: "var(--c-ink-muted)",
  inkLabel: "var(--c-ink-label)",
  inkAnchor: "var(--c-ink-anchor)",
  amber: "var(--c-brand)",
  marigold: "var(--g-color-brand-marigold-500)",
  amberText: "var(--c-brand-text)",
  onCta: "var(--g-color-neutral-light-fg)",
  charcoal: "var(--g-color-neutral-dark-0)",
  charcoalCard: "var(--g-color-neutral-dark-1)",
  charcoalCard2: "var(--g-color-neutral-dark-2)",
  bone: "var(--g-color-neutral-dark-fg)",
  boneMuted: "var(--g-color-grey-muted-fg-dark)",
  boneLabel: "var(--g-color-grey-label-dark)",
  green: "var(--g-color-status-green-text)",
  red: "var(--g-color-status-destructive-light)",
  white: "var(--g-color-absolute-white)",
  // Pure black IS a Forge token since set B (tier-B contrast, Gymbo-v1 #2783):
  // the dark page background. 0 usages; kept so the object stays exhaustive.
  black: "var(--g-color-neutral-dark-0)",
};

// Forge radius scale (--g-radius-sm/md/lg/xl/xxl/full in src/forge/forge.css:
// 8/12/16/20/28/9999) — the single source of truth for corner radii.
export const RADIUS = {
  sm: "var(--g-radius-sm)",
  md: "var(--g-radius-md)",
  lg: "var(--g-radius-lg)",
  xl: "var(--g-radius-xl)",
  xxl: "var(--g-radius-xxl)",
  full: "var(--g-radius-full)",
};

// 5-step layered elevation scale (--c-elevation-1..5 in FORGE_CSS above): one
// light direction, tight+medium+ambient layers per step, tinted to the surface
// hue (warm on light-theme beige, cool on dark-theme charcoal) instead of pure
// black, offset+blur scaling together as elevation rises. cta/chip/card are
// semantic aliases onto specific steps so existing call sites keep their names.
export const SHADOW = {
  elevation1: "var(--c-elevation-1)",
  elevation2: "var(--c-elevation-2)",
  elevation3: "var(--c-elevation-3)",
  elevation4: "var(--c-elevation-4)",
  elevation5: "var(--c-elevation-5)",
  // filter form for elements shadowed via CSS `filter: drop-shadow(...)`
  // (transparent-background device frames) — drop-shadow has no spread
  // parameter, so this is the closest filter-safe rendering of elevation-4.
  elevation4Filter: "var(--c-elevation-4-filter)",
  cta: "var(--c-elevation-2)",
  chip: "var(--c-elevation-3)",
  card: "var(--c-elevation-2)",
};

// gy-sk86p2.3 (Damini round 2): the home page is one black, the hero's own (the photo fades into exactly this value, gy-sk86p2.2).
// The Forge black (--g-color-neutral-dark-0, #000) shows an edge against the hero art, so this is the art's colour, stated once.
export const PAGE_BLACK = "#0f0f0f";

export const SERIF = "var(--font-serif)"; // Merriweather
export const SANS = "var(--font-sans)"; // Open Sans

/**
 * 🔴 THE FOUNDER LINE. +91 80501 31733 is Kaushik's, confirmed by him 2026-09-10.
 *
 * DO NOT "fix" the fact that Damini's outreach signature carries a different
 * number (wa.me/message/XBV6ZBNZOHOBM1). Inbound-from-site and outbound-to-lead
 * are deliberately different channels; making them match would merge two
 * conversations that are meant to stay apart.
 *
 * Hoisted here by gy-e9h9y AC2 because the bare URL was written out by hand in
 * three footers (App.tsx, PageShell.tsx, CompareWellnessZ.tsx) plus this
 * constant — four independent copies of one phone number, which is three
 * opportunities for it to be changed in only some of them.
 */
const WHATSAPP_NUMBER = "918050131733";

/** Bare chat link, no prefilled message. For contact listings (footers). */
export const WHATSAPP_PLAIN = `https://wa.me/${WHATSAPP_NUMBER}`;

/**
 * Chat link with the visitor's intent prefilled. For CTAs.
 *
 * AC2 asked for "one shape for prefilled text". The honest answer is TWO shapes
 * over ONE number, and that is deliberate rather than a dodge: the thing that
 * must never diverge is the NUMBER, and it no longer can. The prefill is a
 * per-intent choice — a CTA states why the visitor is writing ("I'd like to try
 * Gymbo"), whereas a footer contact link is used for support and billing too,
 * and stuffing trial intent into a support message would put words in the
 * sender's mouth. Collapsing these into one URL would be tidier and wrong.
 *
 * The query string is kept byte-identical to the pre-hoist literal (%27 for the
 * apostrophe, which encodeURIComponent does NOT produce) so this stays a pure
 * refactor with no change to the rendered href.
 */
export const WHATSAPP = `${WHATSAPP_PLAIN}?text=Hi%2C%20I%27d%20like%20to%20try%20Gymbo`;

/**
 * The WhatsApp glyph. Was copy-pasted verbatim into App.tsx and
 * CompareWellnessZ.tsx (gy-e9h9y AC2). The FULL mark: handset plus speech-bubble
 * ring (two subpaths, Simple Icons 'whatsapp', CC0). The handset alone reads as a
 * phone call at 18px, and this glyph is the only thing identifying the channel
 * on a primary whose label never says WhatsApp.
 */
export function WhatsAppGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/**
 * The dark-surface WhatsApp button used in the closing CTA section.
 *
 * This whole <a> — classes, inline style and label — was duplicated BYTE FOR
 * BYTE in App.tsx and CompareWellnessZ.tsx. gy-e9h9y AC2 described the glyph as
 * the copy-pasted part; measured, the entire button was.
 *
 * 🔴 It is a THIRD visual variant, outside the primary/secondary pair in
 * forge-ui — a neutral-dark surface rather than either. Hoisting it does not
 * bless it; it makes the fact that a third variant exists visible in one place
 * so gy-e9h9y's shape work can decide what happens to it, instead of that
 * decision being spread across two files.
 */
export function WhatsAppButton({ location, children }: { location: CtaLocation; children: React.ReactNode }) {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCta("whatsapp_cta_click", location)}
      data-cta="whatsapp"
      data-cta-location={location}
      className="inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full text-[14px] font-medium transition-transform duration-150 hover:-translate-y-px active:scale-[0.97]"
      style={{ background: "var(--g-color-neutral-dark-1)", color: F.bone, border: "1px solid var(--g-color-grey-placeholder-dark)", fontFamily: SANS }}
    >
      <WhatsAppGlyph />
      {children}
    </a>
  );
}

/** gm-1jc.3: "Talk to the founder" as a plain text link (Start free is the one filled CTA). Same event and hooks as the buttons. */
export function WhatsAppTextLink({ location, children }: { location: CtaLocation; children: React.ReactNode }) {
  return (
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" onClick={() => trackCta("whatsapp_cta_click", location)} data-cta="whatsapp" data-cta-location={location}
      className="inline-flex items-center min-h-11 text-[14px] underline underline-offset-4 rounded-md focus-visible:outline-none gy-focus-ring-dark" style={{ color: F.boneMuted, fontFamily: SANS }}>
      {children}
    </a>
  );
}

/** Smooth-scroll to an in-page anchor by id (used by CTAs + nav). */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

// Forge token + animation CSS. Injected via dangerouslySetInnerHTML (NOT JSX
// children): <style> is a raw-text element, and renderToString HTML-escapes
// element children, which would corrupt raw CSS. __html keeps it raw.
// LIGHT ONLY (gy-uesmd) — no [data-theme="dark"] rule ships here or anywhere
// else in the bundle; do not reintroduce one without a new founder ruling.
// 🔴 --c-* POINTS AT FORGE, IT DOES NOT COPY IT — gy-swdgh, 2026-09-12.
// Nine of these values were verbatim copies of Forge tokens, including the brand
// amber. They AGREED with Forge at the time, so nothing rendered wrong; the defect
// was that if a Forge colour moved, --c-* silently would not. The drift gate that
// exists to catch exactly this could not see this file at all (a path-prefix
// exemption swallowed src/forge-ui.tsx), so it stayed green over its own founding
// defect for its whole life. Resolution order is not a concern: both namespaces
// are declared on :root and custom properties resolve at computed-value time.
//
// DELIBERATE DIVERGENCES, stated rather than left to look like oversights:
//  · --c-ink-anchor #3d3d3d has NO Forge equivalent (advisory in the gate, not a
//    duplicate). Left literal; it is a real value with no token to point at.
//  · the rgba() values below sit outside this gate by design — it compares HEX
//    only, and the alpha family is gy-73h3j's scope, not this bead's.
const FORGE_CSS = `
        :root{--c-bg:var(--g-color-neutral-light-0);--c-card:var(--g-color-neutral-light-1);--c-card2:var(--g-color-neutral-light-2);--c-muted:var(--g-color-neutral-light-3);--c-ink:var(--g-color-neutral-light-fg);--c-ink-muted:var(--g-color-grey-muted-fg-light);--c-ink-anchor:#3d3d3d;--c-ink-label:var(--g-color-grey-label-light);--c-brand:var(--g-color-brand-amber-500);--c-brand-text:var(--g-color-brand-amber-text-light);--c-line:rgba(26,26,26,.1);--c-nav-bg:rgba(250,250,247,.85);--c-elevation-1:0 1px 2px rgba(34,24,14,.05),0 4px 10px -4px rgba(34,24,14,.06),0 10px 20px -10px rgba(34,24,14,.05);--c-elevation-2:0 1px 2px rgba(34,24,14,.06),0 6px 16px -6px rgba(34,24,14,.08),0 16px 32px -14px rgba(34,24,14,.07);--c-elevation-3:0 2px 3px rgba(34,24,14,.07),0 10px 24px -8px rgba(34,24,14,.10),0 24px 48px -20px rgba(34,24,14,.09);--c-elevation-4:0 2px 4px rgba(34,24,14,.08),0 16px 32px -10px rgba(34,24,14,.11),0 36px 64px -26px rgba(34,24,14,.10);--c-elevation-5:0 3px 6px rgba(34,24,14,.09),0 20px 44px -12px rgba(34,24,14,.13),0 52px 96px -34px rgba(34,24,14,.14);--c-elevation-4-filter:drop-shadow(0 2px 3px rgba(34,24,14,.08)) drop-shadow(0 14px 26px rgba(34,24,14,.10)) drop-shadow(0 28px 46px rgba(34,24,14,.09))}
        .reveal-on-scroll{opacity:0;transform:translateY(20px);transition:opacity .6s cubic-bezier(.22,.9,.3,1),transform .6s cubic-bezier(.22,.9,.3,1)}
        .reveal-on-scroll.is-visible{opacity:1;transform:none}
        @keyframes g-rise{to{opacity:1;transform:none}}
        @keyframes g-fade{to{opacity:1}}
        .hero-rise{opacity:0;transform:translateY(16px);animation:g-rise .7s cubic-bezier(.22,.9,.3,1) forwards}
        /* gy-becxi — the inline capture reveal. Short and small on purpose: the
           panel appears directly under the CTA the visitor just tapped, so it is
           already in their fixation area and a long or large motion reads as the
           page moving, which is the register Kaushik called "abrupt and jerky"
           elsewhere. 160ms and 6px announce the change without performing it.
           The call site passes reducedMotion and the class is simply not applied,
           so this never needs a media query that could disagree with the JS. */
        @keyframes g-reveal{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .gy-reveal{animation:g-reveal .16s cubic-bezier(.22,.9,.3,1) both}
        .hero-fade{opacity:0;animation:g-fade .8s ease forwards}
        .d1{animation-delay:.05s}.d2{animation-delay:.16s}.d3{animation-delay:.30s}.d4{animation-delay:.44s}.d5{animation-delay:.58s}
        .d6{animation-delay:.55s}.d7{animation-delay:.95s}
        .carousel{scrollbar-width:none}
        .carousel::-webkit-scrollbar{display:none}
        details.faq>summary{list-style:none;cursor:pointer}
        details.faq>summary::-webkit-details-marker{display:none}
        details.faq[open] .faq-plus{transform:rotate(45deg)}
        .legal-prose h2{font-family:var(--font-serif);font-weight:800;font-size:21px;line-height:1.3;color:var(--c-ink);letter-spacing:-0.01em}
        .legal-prose h3{font-weight:700;font-size:16px;color:var(--c-ink)}
        .legal-prose p{margin:0}
        .legal-prose a{color:var(--c-brand-text);text-decoration:underline;text-underline-offset:2px}
        .legal-prose ul{list-style:disc;padding-left:22px;display:flex;flex-direction:column;gap:7px;margin:0}
        .legal-prose strong{color:var(--c-ink);font-weight:600}
        .article-prose>*+*{margin-top:18px}
        .article-prose h2{font-family:var(--font-serif);font-weight:800;font-size:clamp(20px,2.6vw,26px);line-height:1.25;letter-spacing:-0.01em;color:var(--c-ink);margin-top:36px}
        .article-prose h3{font-weight:700;font-size:17px;color:var(--c-ink);margin-top:24px}
        .article-prose a{color:var(--c-brand-text);text-decoration:underline;text-underline-offset:2px;overflow-wrap:anywhere}
        .article-prose strong{color:var(--c-ink);font-weight:600}
        .article-prose ul{list-style:disc;padding-left:22px;display:flex;flex-direction:column;gap:8px}
        .article-prose ol{list-style:decimal;padding-left:22px;display:flex;flex-direction:column;gap:8px}
        .article-prose blockquote{border-left:3px solid var(--c-brand);padding-left:16px;color:var(--c-ink-muted);font-style:italic}
        .article-prose hr{border:0;border-top:1px solid var(--c-line);margin:28px 0}
        /* gm-inh.28.1: app screens in buyer-page bodies; two sit side by side from 360 up. */
        .article-prose .app-screens{display:flex;gap:16px;justify-content:center;align-items:flex-start}
        .article-prose .app-screen{margin-inline:auto;max-width:260px;min-width:0}
        .article-prose .app-screens .app-screen{margin:0;flex:1}
        .article-prose .app-screen img{display:block;width:100%;height:auto;border-radius:var(--g-radius-lg);border:1px solid var(--c-line)}
        .article-prose .app-screen figcaption{margin-top:8px;font-size:13px;line-height:1.5;text-align:center;color:var(--c-ink-muted)}
        /* gy-ma11q: the scroll container is the WRAPPER, not the table. 'display:block;
           overflow-x:auto' on the <table> itself made the table a scrollable region with no
           focusable descendant, so a keyboard or switch user could not scroll it at all and
           simply could not reach the off-screen columns (axe scrollable-region-focusable,
           WCAG-AA, measured on 6 live guide/research routes 2026-09-06). 'display:block' also
           drops the table's semantics in some AT. The wrapper carries the overflow AND
           tabindex=0, which is what makes it keyboard-scrollable. */
        .article-prose table{width:100%;border-collapse:collapse;font-size:14px}
        /* gm-3qg.4.1: template comparison table (caption + row header cells). */
        .article-prose caption{caption-side:top;text-align:left;font-weight:700;color:var(--c-ink);padding-bottom:10px}
        .article-prose tbody th{color:var(--c-ink);font-weight:600}
        .article-prose .table-scroll{overflow-x:auto}
        /* gy-gf6j6 AC1: scroll cue. Edge shadows that show only on a side that still has
           content to scroll to (background-attachment:local covers them at the ends), so the
           cue is present at every width where the table overflows and gone when it fits. */
        .table-scroll{background:
          linear-gradient(to right,var(--c-bg) 30%,transparent) left center/32px 100% no-repeat local,
          linear-gradient(to left,var(--c-bg) 30%,transparent) right center/32px 100% no-repeat local,
          linear-gradient(to right,rgba(26,26,26,.16),transparent) left center/14px 100% no-repeat scroll,
          linear-gradient(to left,rgba(26,26,26,.16),transparent) right center/14px 100% no-repeat scroll}
        /* gy-gf6j6 AC2: the prose column is 664px at desktop and the best-apps table needs
           ~770px, which hid the Free trial column at rest. Let the scroller use the width it
           needs on wide viewports; narrower ones keep the cue above. Content unchanged. */
        @media (min-width:1024px){.article-prose .table-scroll{margin-inline:-90px}}
        /* A tabbable element must show where focus is (WCAG 2.4.7). Focus-visible only, so
           mouse users never see a ring on a plain click. */
        /* UNSCOPED on purpose: .table-scroll is also used outside .article-prose (the
           /compare at-a-glance table). A tabbable element with no visible focus
           indicator is itself a WCAG 2.4.7 failure, so scoping this to .article-prose
           would trade one violation for another. */
        .table-scroll:focus-visible{outline:2px solid var(--c-brand);outline-offset:3px;border-radius:6px}
        .article-prose th,.article-prose td{border:1px solid var(--c-line);padding:10px 12px;text-align:left;vertical-align:top}
        /* gm-inh.31.1 (designer): tighter cell sides on phones so a four-column price table fits from 360 up. */
        @media (max-width:480px){.article-prose th,.article-prose td{padding-left:6px;padding-right:6px}}
        .article-prose thead th{background:rgba(245,158,11,0.08);font-family:var(--font-serif);color:var(--c-ink)}
        .article-prose tbody td:first-child{color:var(--c-ink);font-weight:600}
        @keyframes waiting-pulse{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(245,158,11,.22)}50%{transform:scale(1.06);box-shadow:0 0 0 9px rgba(245,158,11,0)}}
        .waiting-pulse{animation:waiting-pulse 2.8s cubic-bezier(.4,0,.6,1) infinite}
        .feature-card-hover{transition:transform .25s cubic-bezier(.22,.9,.3,1),background-color .25s ease,border-color .25s ease}
        .feature-card-icon{transition:transform .25s cubic-bezier(.22,.9,.3,1)}
        @media (hover:hover) and (pointer:fine){
          .feature-card-hover:hover{transform:scale(1.02);background-color:rgba(240,240,235,0.04)}
          .feature-card-hover:hover .feature-card-icon{transform:rotate(8deg) scale(1.08)}
        }
        /* gm-1jc.4 (Damini 3 Dec): numeral + title sit ABOVE the card, 16 px apart, in the same place on every card; the box ends where
           its text ends. Phone: below the box, no container of its own. From 1024: numeral over title at left, phone above the box with
           its right edge on the box's right edge. */
        .gy-card{display:grid;gap:16px;grid-template-areas:"head" "body" "art";margin-top:28px}
        .gy-head{grid-area:head;display:flex;align-items:flex-start;gap:16px;padding:0 4px}
        .gy-card-body{grid-area:body}
        .gy-art{grid-area:art;width:100%;max-width:240px;justify-self:center}
        .gy-art [data-testid^="pillar-art-crop"] :is(video,img){mix-blend-mode:lighten}
        .gy-numeral{flex:none;font-family:var(--font-serif);font-weight:900;font-size:64px;line-height:.9;pointer-events:none;color:var(--g-color-brand-marigold-500);background:radial-gradient(ellipse 90% 120% at 50% 0%,var(--g-color-brand-marigold-text-dark-hc) 0%,var(--g-color-brand-marigold-500) 45%,var(--g-color-brand-amber-text-light) 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
        @media (min-width:1024px){
          .gy-card{grid-template-areas:"head art" "body body";grid-template-columns:minmax(0,1fr) 230px;margin-top:56px}
          .gy-head{flex-direction:column;align-self:end}
          .gy-numeral{font-size:150px}
          .gy-art{max-width:230px;justify-self:end}
        }
        @media (prefers-reduced-motion:reduce){
          .hero-rise,.hero-fade{opacity:1!important;transform:none!important;animation:none!important}
          .reveal-on-scroll{opacity:1!important;transform:none!important;transition:none!important}
          .waiting-pulse{animation:none!important;box-shadow:0 0 0 0 rgba(245,158,11,.22)!important}
          .feature-card-hover,.feature-card-icon{transition:none!important}
          .feature-card-hover:hover,.feature-card-hover:hover .feature-card-icon{transform:none!important}
        }
      `;

/** The Forge token + animation CSS, rendered once per page. */
export function ForgeStyle() {
  return <style dangerouslySetInnerHTML={{ __html: FORGE_CSS }} />;
}

/* ── presentational primitives ── */

export function Eyebrow({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-2 text-[12px] font-bold mb-5 rounded-full"
      style={{
        letterSpacing: "0.08em",
        color: dark ? F.marigold : F.amberText,
        fontFamily: SANS,
        background: dark ? "rgba(251,191,36,0.12)" : "rgba(245,158,11,0.08)",
        border: dark ? "1px solid rgba(251,191,36,0.22)" : "1px solid rgba(245,158,11,0.14)",
        padding: "6px 12px 6px 10px",
        boxShadow: dark ? SHADOW.elevation1 : "none",
      }}
    >
      <span className="inline-block w-[7px] h-[7px] rounded-full" style={{ background: dark ? F.marigold : F.amber }} />
      {children}
    </span>
  );
}

/** Where a CTA sits. Measured inventory, not a guess — designer's design named
 * "hero / mid-page / footer" but flagged it as an intended taxonomy they had not
 * checked against the code. The real placements were these five; gy-w77x3 added
 * "nav" and "pricing" for the nav/pricing buttons (then "Get Gymbo", "Request
 * access" since gy-7vbmn), which fired no event at all. */
export type CtaLocation = "hero" | "gallery" | "cta-section" | "footer" | "compare" | "nav" | "pricing";

/**
 * Fire a CTA click event.
 *
 * 🔴 FIRE AND DO NOT WAIT. A click that navigates away can lose an in-flight
 * beacon, and the tempting fix — preventDefault, send, then navigate — makes the
 * site's primary conversion hesitate. A CTA that stalls to improve its own
 * telemetry is a worse CTA. We accept a small undercount instead, and that
 * undercount must be stated wherever these numbers are quoted.
 *
 * Guarded on `umami` existing: #110 scoped the tracker to production hostnames,
 * so on localhost it is legitimately absent and this must be a no-op, never a
 * crash inside a click handler.
 */
export function trackCta(event: "whatsapp_cta_click" | "waitlist_cta_click" | "login_click", location: CtaLocation) {
  if (typeof window !== "undefined" && (window as any).umami) {
    (window as any).umami.track(event, { location });
  }
}

/**
 * THE SHARED CTA VISUAL (gy-e9h9y AC3).
 *
 * This file used to WELD TWO INDEPENDENT AXES together:
 *   VISUAL:    primary (filled amber + shadow + arrow) | secondary (transparent + 1px border)
 *   BEHAVIOUR: in-page scroll (<button>)               | navigate off-site (<a href>)
 * Only two of the four combinations existed, each hardwired: PrimaryCTA was
 * primary+scroll, SecondaryButton was secondary+link. gy-e9h9y needs the OTHER
 * diagonal — primary+link for WhatsApp, secondary+scroll for the demoted
 * waitlist — which is why "add an href prop" and "add one sibling" both felt
 * wrong: each fixes one cell of a 2x2.
 *
 * 🔴 NOT A POLYMORPHIC PrimaryCTA THAT RENDERS <a> OR <button> ON A PROP. That
 * puts a branch inside a primitive used at every CTA site, and makes the prop
 * combination (href AND scroll) representable-but-invalid. Thin wrappers over
 * one shared style cannot express the invalid state.
 */
export function ctaVisual(variant: "primary" | "secondary", { dark, size = "md" }: { dark?: boolean; size?: "md" | "lg" } = {}) {
  // 🔴 The class strings below reproduce the pre-existing PrimaryCTA and
  // SecondaryButton markup EXACTLY, including class ORDER. Tailwind does not
  // care about order, but the rendered HTML does: keeping it identical is what
  // lets the visual-regression baselines and the built-output diff stay
  // meaningful evidence rather than noise to be waved through.
  const sizing = size === "lg" ? "h-14 px-7 text-[15px]" : "h-12 px-6 text-[14px]";
  if (variant === "primary") {
    return {
      className: `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-transform duration-150 hover:-translate-y-px active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${sizing} ${dark ? "gy-focus-ring-dark" : "gy-focus-ring-light"}`,
      style: { background: dark ? F.marigold : F.amber, color: F.onCta, boxShadow: SHADOW.cta, fontFamily: SANS } as React.CSSProperties,
    };
  }
  return {
    className: `inline-flex items-center justify-center gap-2 ${sizing} rounded-full transition-transform duration-150 hover:-translate-y-px active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 ${dark ? "gy-focus-ring-dark" : "gy-focus-ring-light"}`,
    style: {
      background: "transparent",
      color: dark ? F.bone : F.ink,
      border: `1px solid ${dark ? "rgba(240,240,235,0.22)" : "var(--c-line)"}`,
      fontFamily: SANS,
      fontWeight: 500,
    } as React.CSSProperties,
  };
}

/**
 * PRIMARY + LINK — the WhatsApp conversion (gy-e9h9y).
 *
 * 🔴 THIS MUST BE A REAL <a href>, NEVER <button> + window.open, and that is the
 * single thing in this bead that must not be got wrong. A fake link breaks
 * cmd/middle-click "open in new tab", right-click "Copy link address", and is
 * announced as a button rather than a link by screen readers. Making the site's
 * primary conversion a fake link is a real regression AND an invisible one:
 * every smoke test we have asserts the LABEL, so all of them would still pass.
 *
 * No WhatsApp green (AC4): #25D366 beside our amber reads as third-party chrome
 * pasted into the page, and "this is the main action here" is a hierarchy
 * statement that belongs in our own palette. The glyph carries the channel
 * recognition instead, at zero token cost.
 */
export function WhatsAppCTA({ dark, size = "md", location, className = "", children, variant = "primary", glyph = true }: { dark?: boolean; size?: "md" | "lg"; location: CtaLocation; className?: string; children: React.ReactNode; variant?: "primary" | "secondary"; glyph?: boolean }) {
  const v = ctaVisual(variant, { dark, size });
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCta("whatsapp_cta_click", location)}
      data-cta="whatsapp"
      data-cta-location={location}
      className={`${v.className} ${className}`}
      style={v.style}
    >
      {glyph ? <WhatsAppGlyph /> : null}
      {children}
    </a>
  );
}

/**
 * gy-1vd9qy.10.4 / .11.1: every Start free click fires Umami "signup_cta_click" with { position }. waitlist_cta_click is untouched.
 * pricing-free / pricing-pro are the two pricing cards, final is the closing block; gallery is the mid-page CTA under the screens.
 */
export type SignupPosition = "nav" | "hero" | "gallery" | "pricing-free" | "pricing-pro" | "final" | "compare" | "compare-final" | "article" | "article-top" | "footer-bar";
export function trackSignupCta(position: SignupPosition) {
  if (typeof window !== "undefined" && (window as any).umami) {
    (window as any).umami.track("signup_cta_click", { position });
  }
}
/** The attributes every Start free link carries: the sign-up URL, the click event and the data attribute a test reads the position from. */
export function signupCtaProps(position: SignupPosition) {
  // data-cta-location keeps the older placement vocabulary (pricing / cta-section) that tests/cta-hierarchy.spec.ts groups by.
  const location = position === "pricing-free" || position === "pricing-pro" ? "pricing" : position === "final" || position === "compare-final" ? "cta-section" : position;
  // gy-ufxgo.11: the prerendered href stays the bare sign-up URL (works without JS, same markup on every visit); the moment the
  // link is used (click, Enter, middle-click, right-click to copy) it becomes that URL plus the visitor's resolved source,
  // or the page's own utm tags when they form one complete registry row (gm-krg).
  const forward = (e: SyntheticEvent<HTMLAnchorElement>) => { e.currentTarget.href = signupHref(APP_SIGNUP_URL, getAttributionSource(), window.location.search); };
  return { href: APP_SIGNUP_URL, onClick: (e: SyntheticEvent<HTMLAnchorElement>) => { forward(e); trackSignupCta(position); }, onAuxClick: forward, onContextMenu: forward, "data-cta": "start-free", "data-cta-position": position, "data-cta-location": location } as const;
}

/**
 * gy-1vd9qy.10.4 (option A): the primary CTA is a plain link into the app's sign-up, the nav carries a quiet Log in text link.
 * Real <a href>s: they work without JS, and the visitor lands on app.getgymbo.com with ?src=landing (first-touch, E3.1).
 */
export function StartFreeCTA({ dark, size = "md", position, className = "", variant = "primary", children = START_FREE_LABEL }: { dark?: boolean; size?: "md" | "lg"; position: SignupPosition; className?: string; variant?: "primary" | "secondary"; children?: React.ReactNode }) {
  const v = ctaVisual(variant, { dark, size });
  // gy-sk86p2.3 L3 (Damini 26 Nov): every Start free CTA is YELLOW = marigold (--g-color-brand-marigold-500, #FBBF24) on light and dark surfaces.
  if (variant === "primary") v.style = { ...v.style, background: F.marigold };
  return (
    <a
      {...signupCtaProps(position)}
      className={`${v.className} ${className}`}
      style={v.style}
    >
      {children}
    </a>
  );
}

export function LogInLink({ location, dark = false, className = "" }: { location: CtaLocation; dark?: boolean; className?: string }) {
  return (
    <a
      href={APP_LOGIN_URL}
      onClick={() => trackCta("login_click", location)}
      data-cta="log-in"
      data-cta-location={location}
      className={`inline-flex items-center min-h-11 px-2 text-[14px] rounded-md focus-visible:outline-none focus-visible:ring-2 ${dark ? "gy-focus-ring-dark" : "gy-focus-ring-light"} ${className}`}
      style={{ color: dark ? F.bone : F.ink, fontFamily: SANS, fontWeight: 500 }}
    >
      {LOG_IN_LABEL}
    </a>
  );
}

/**
 * WHAT A WAITLIST CTA DOES WHEN TAPPED (gy-becxi).
 *
 * 🔴 ONE DEFINITION, SHARED BY BOTH WAITLIST CTAs. WaitlistCTA and PrimaryCTA
 * are two VISUAL cells of the same control; before this they each carried their
 * own hand-written copy of `trackCta(...); scrollToId("cta")`. Two copies of one
 * behaviour is how a fix lands on one of them and quietly not the other — and a
 * waitlist CTA that still scrolls is indistinguishable, from the outside, from
 * one nobody got round to wrapping.
 *
 * INSIDE a cluster: reveal the capture in place. Damini's report (gy-becxi) is
 * that the scroll itself is the friction.
 * OUTSIDE one: scroll to the footer form, exactly as before. That fallback is
 * what makes this change additive — no call site this bead did not touch can
 * change behaviour — and the footer form is deliberately kept (designer's item
 * 3): people who arrive by scrolling must still find a capture there, and it is
 * the target of every existing deep link and of the prod smoke suite.
 *
 * THE TRACKING IS IDENTICAL EITHER WAY. waitlist_cta_click fires with the same
 * location whichever branch runs, so the before/after comparison Damini is
 * actually asking for — how many taps reach a submit — is a comparison of the
 * same event and not of two differently-instrumented worlds.
 */
/**
 * gy-w77x3 D3 — the hand-styled "Request access" buttons (nav, pricing; "Get Gymbo" before gy-7vbmn) behave like
 * every other waitlist CTA: reveal inside a cluster, scroll outside one.
 *
 * 🔴 THIS REPLACED waitlistScrollCtaProps, WHICH WAS TRACKING-ONLY BY DESIGN AND
 * IS NOW GONE. That function existed for one reason, stated in its own comment:
 * "whether they should reveal instead waits on gy-w77x3 AC1 (which control
 * Damini actually tapped)". designer ruled 2026-09-16 (D5) that AC1 STOPS
 * BLOCKING — if every waitlist control reveals AND shares one label, then
 * whichever control she tapped is fixed and the ambiguity that made AC1 a
 * dependency is gone. So the reason for a separate scroll-only primitive
 * expired, and keeping it would leave an exported function that still looks
 * authoritative while nothing uses it — the hazard that removed SecondaryButton.
 *
 * SPREAD ONTO THE EXISTING ELEMENT, so the hand-styled visual treatment is
 * untouched. The tracking is byte-identical to before: same event, same
 * location, so the before/after comparison stays a comparison of one event.
 *
 * 🔴 THE FALLBACK IS THE WHOLE SAFETY ARGUMENT AND IT IS UNCHANGED. Outside a
 * cluster this still scrolls to the footer form, because useWaitlistCtaAction
 * returns that branch when the context is null. No call site this bead did not
 * touch can change behaviour, and tests/inline-waitlist.spec.ts guards the
 * fallback directly rather than by inspection.
 */
export function useWaitlistCtaProps(location: CtaLocation) {
  const onClick = useWaitlistCtaAction(location);
  const reveal = useWaitlistReveal();
  return {
    onClick,
    "data-cta": "waitlist",
    "data-cta-location": location,
    // Reports what this control WILL do, read straight from whether a cluster
    // encloses it -- not a literal anyone has to remember to update.
    "data-cta-behaviour": reveal ? "reveal" : "scroll",
  } as const;
}

/**
 * gy-w77x3 D3 — a hand-styled waitlist button that can see its cluster.
 *
 * 🔴 THIS COMPONENT EXISTS FOR A REACT REASON, NOT A STYLING ONE, AND THE REASON
 * IS EASY TO GET WRONG. useWaitlistCtaProps reads the reveal context, and a hook
 * reads context AT THE POSITION OF THE COMPONENT THAT CALLS IT. Calling it in
 * <App> and spreading the result onto a button nested inside <InlineWaitlist>
 * would compile, render, and ALWAYS REPORT null -- every wrapped control would
 * quietly keep scrolling while data-cta-behaviour truthfully said "scroll", so
 * the bug would look like a deliberate decision. The call has to happen INSIDE
 * the provider, which means inside a child component.
 *
 * It also keeps the hook out of PRICING.map(): a hook in a loop is a rules-of-
 * hooks violation even when the array length happens to be constant.
 *
 * Visual treatment stays entirely at the call site -- this adds no styling of
 * its own, which is what lets the nav and pricing buttons keep their hand-built
 * appearance while gaining the behaviour.
 */
/**
 * gy-w77x3 B2 -- the round icon button on a charcoal ground, written ONCE.
 *
 * It existed only as a hand-copied className + style on the two gallery arrows,
 * with its border as a raw rgba literal both times. The overlay close control
 * needs the same treatment, and a third hand copy is how the three drift apart
 * (and adds a third copy of the literal). So the treatment moves here and every
 * user spreads it. The gallery arrows render byte-identically: same classes,
 * same style object, the size is the only thing a call site chooses.
 *
 * Size is a parameter because the arrows are 40px and the close control must be
 * 44px (designer B2a: a 44px target on an overlay's only way out). The arrows
 * keep 40px: resizing them is a visual change this bead was not asked for.
 *
 * 🔴 THE RING IS AN OUTLINE (gy-focus-ring-dark), found on the post-merge LIVE
 * Tab pass: the Tailwind ring is a box-shadow and the inline elevation shadow
 * below overwrote it, so the close control and both gallery arrows matched
 * :focus-visible and drew nothing. Every user of this treatment sits on a
 * charcoal ground, so the bone ring (17.3:1 against it) is the right one.
 */
export function darkIconButton(size: "h-10 w-10" | "h-11 w-11") {
  return {
    className: `inline-flex ${size} items-center justify-center rounded-full transition-transform hover:-translate-y-px active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--g-color-neutral-dark-0)] gy-focus-ring-dark`,
    style: { background: F.charcoalCard2, border: "1px solid rgba(240,240,235,0.22)", color: F.bone, boxShadow: SHADOW.elevation1 } as CSSProperties,
  };
}

export function WaitlistPlainButton({
  location,
  className = "",
  style,
  children,
}: {
  location: CtaLocation;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const props = useWaitlistCtaProps(location);
  return (
    <button {...props} className={className} style={style}>
      {children}
    </button>
  );
}

function useWaitlistCtaAction(location: CtaLocation) {
  const cluster = useWaitlistReveal();
  return () => {
    trackCta("waitlist_cta_click", location);
    if (cluster) cluster.reveal();
    else scrollToId("cta");
  };
}

/**
 * SECONDARY + SCROLL — the demoted waitlist (gy-e9h9y).
 *
 * 🔴 DEMOTION MEANS LOWER VISUAL WEIGHT, NOT LOWER REACHABILITY. This stays a
 * full-size outline BUTTON with the same h-12 hit target, sitting immediately
 * beside the primary. It must never become a text link: the waitlist is still
 * the only capture we own that produces a ROW, and Damini's actual request
 * (gy-becxi) is to reduce friction on exactly that path — turning it into a text
 * link would answer her with the opposite.
 *
 * No arrow. The ArrowRight on the primary is doing hierarchy work and should not
 * be duplicated onto the secondary.
 */
export function WaitlistCTA({ dark, size = "md", location, className = "", children = "Request access" }: { dark?: boolean; size?: "md" | "lg"; location: CtaLocation; className?: string; children?: React.ReactNode }) {
  const v = ctaVisual("secondary", { dark, size });
  const onClick = useWaitlistCtaAction(location);
  const reveal = useWaitlistReveal();
  return (
    <button
      onClick={onClick}
      data-cta="waitlist"
      data-cta-location={location}
      data-cta-behaviour={reveal ? "reveal" : "scroll"}
      className={`${v.className} ${className}`}
      style={v.style}
    >
      {children}
    </button>
  );
}

/**
 * PRIMARY + SCROLL — a lone waitlist CTA.
 *
 * Kept, and kept primary, only where it is the ONLY call to action on its screen.
 * Designer ruling 29 Oct (gy-e9h9y N1/N3): the rule is per SCREEN, not per
 * placement, and the nav + gallery waitlist CTAs share a screen with the WhatsApp
 * primary, so both moved to the secondary visual. What is left is the sticky
 * footer bar (N2, waits pm scope) and the compare-page hero pair.
 * See the commit message for why a lone waitlist CTA was not converted to
 * WhatsApp: demoting the only on-site capture at a placement where nothing
 * competes with it would reduce waitlist reachability, which AC8 and Damini's
 * actual request both forbid.
 *
 * `location` is required so no CTA can ship untracked (AC6).
 */
export function PrimaryCTA({ dark, size = "md", className = "", location, children = "Request access" }: { dark?: boolean; size?: "md" | "lg"; className?: string; location: CtaLocation; children?: React.ReactNode }) {
  const v = ctaVisual("primary", { dark, size });
  const onClick = useWaitlistCtaAction(location);
  const reveal = useWaitlistReveal();
  return (
    <button
      onClick={onClick}
      data-cta="waitlist"
      data-cta-location={location}
      data-cta-behaviour={reveal ? "reveal" : "scroll"}
      className={`${v.className} ${className}`}
      style={v.style}
    >
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </button>
  );
}

/* SecondaryButton (secondary + link) was REMOVED by gy-e9h9y.
 *
 * Both of its call sites became <WhatsAppCTA> when WhatsApp was promoted to the
 * primary conversion, leaving it with zero consumers. It is not kept "in case":
 * an exported primitive that nothing uses but that still looks authoritative is
 * the same hazard as a hand-kept copy beside a generated one — the next person
 * reaches for it, and it quietly diverges from the cell that is actually
 * maintained. The secondary+link combination is still expressible via
 * ctaVisual("secondary") if a real call site ever appears.
 */

