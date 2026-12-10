// gy-sk86p2.2 (web_designer): the GYMBO hero Damini approved on the test link (rounds 5-9, 26 Nov), as the home page's hero slot.
// Look: GYMBO word behind the photo phone, tagline split either side of the phone, body + CTAs bottom-left, the phone rises on scroll
// (GSAP ScrollTrigger, bundled = self-hosted), a RetailX-style light sweep on the phone (retailx-wordpress
// wp-content/plugins/retailx-landing/site/sections/outcomes9/section.css, o9sheen), the app playing inside the phone
// (public/hero/screen-loop.*: the screen of assets-src/demos/punch-class-dark.mp4, perspective-mapped), and the photo ending on black
// before the next section (H1, H3). Every layout value is fixed in CSS (no measuring script, no layout shift); --u = 1/1440 of the width
// on laptops and 1/390 on phones, so the composition scales with the window.
// R2-E (gy-sk86p2.4, Damini round 2): the phone is never cut. Laptop/landscape --u = min(width/1440, (height - nav)/828), composition centred,
// photo + phone at 0.775 of round 9; iPad portrait (>= 600 wide) = its own stacked 820-unit layout (line on top, GYMBO, phone, words + both
// buttons on one line), --u = min(width/820, (height - nav)/1056). Phones (< 600) unchanged.
// prefers-reduced-motion: no rise, no sweep, no moving word; the screen shows its poster (the loop's first frame).
// Strings: src/content/home.ts (HOME.hero); the tagline halves are HOME.hero.title.left / .right, set either side of the phone.
import { useEffect, useRef } from "react";
import { WhatsAppCTA, StartFreeCTA } from "../forge-ui";
import { HOME } from "../content/home";
import { AppStoreBadge } from "./AppStoreBadge";

// Photo box and screen box in photo pixels (photo.webp is 1504 x 1002). Screen box from the homography fit (screen-box2.json, 26 Nov).
// R2-D: the video box is 4 photo px bigger than the glass on every side (screen-box3.json) and the video is drawn UNDER phone-frame.webp
// (phone.webp with the glass cut out 8 px inside the outline). The video's mask is the phone outline 4 px in, so its edge always sits
// under >= 4 px of opaque bezel: no video edge shows at any scroll position (r2d.py + mask2.py on gy-sk86p2.4 print the checks).
const SCREEN = { left: 35.7048, top: 2.1956, width: 20.2128, height: 79.2415 };

const CSS = `
.gh{--nav:81px;--u:min(calc(100vw / 1440),calc((100svh - var(--nav)) / 828));position:relative;z-index:1;background:#0f0f0f;color:var(--g-color-neutral-dark-fg);height:max(calc(940*var(--u)),calc(100svh - var(--nav)));overflow-x:clip;overflow-y:visible}
.gh-first{position:relative;height:calc(828*var(--u));width:calc(1440*var(--u));margin:0 auto}
.gh-stage{position:absolute;inset:0;overflow:visible}
.gh-photo,.gh-fg{position:absolute;left:calc(167.6*var(--u));top:calc(215.9*var(--u));width:calc(1116*var(--u));height:calc(743.5*var(--u));will-change:transform;backface-visibility:hidden}
.gh-photo img,.gh-fg img{display:block;width:100%;height:100%}
.gh-photo{-webkit-mask-image:linear-gradient(transparent,var(--g-color-neutral-dark-0) calc(150*var(--u)),var(--g-color-neutral-dark-0) calc(100% - calc(170*var(--u))),transparent),linear-gradient(90deg,transparent,var(--g-color-neutral-dark-0) calc(110*var(--u)),var(--g-color-neutral-dark-0) calc(100% - calc(110*var(--u))),transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(transparent,var(--g-color-neutral-dark-0) calc(150*var(--u)),var(--g-color-neutral-dark-0) calc(100% - calc(170*var(--u))),transparent),linear-gradient(90deg,transparent,var(--g-color-neutral-dark-0) calc(110*var(--u)),var(--g-color-neutral-dark-0) calc(100% - calc(110*var(--u))),transparent);mask-composite:intersect}
.gh-fg{z-index:3;pointer-events:none}
.gh-fg .gh-base{filter:drop-shadow(0 calc(26*var(--u)) calc(34*var(--u)) rgba(0,0,0,.78)) drop-shadow(0 0 calc(22*var(--u)) rgba(0,0,0,.7))}
.gh-scr{position:absolute;left:${SCREEN.left}%;top:${SCREEN.top}%;width:${SCREEN.width}%;height:${SCREEN.height}%;object-fit:fill;-webkit-mask:url(/hero/screen-mask.png) 0 0/100% 100% no-repeat;mask:url(/hero/screen-mask.png) 0 0/100% 100% no-repeat}
.gh-frame{position:absolute;inset:0}
.gh-fgm{position:absolute;inset:0}
.gh-shine{position:absolute;inset:0;overflow:hidden;-webkit-mask:url(/hero/phone.webp) 0 0/100% 100% no-repeat;mask:url(/hero/phone.webp) 0 0/100% 100% no-repeat}
.gh-shine::before{content:"";will-change:transform;position:absolute;top:0;bottom:0;left:0;width:40%;background:linear-gradient(105deg,transparent,rgb(255 255 255 / .26) 50%,transparent);transform:translateX(-120%);animation:gh-sheen 7s cubic-bezier(.22,.9,.3,1) infinite 1.2s}
@keyframes gh-sheen{0%{transform:translateX(-120%)}16%{transform:translateX(260%)}100%{transform:translateX(260%)}}
html.gh-scrolling .gh-shine{visibility:hidden}
.gh-word{font-family:"Open Sans",system-ui,sans-serif;font-weight:800;line-height:1;white-space:nowrap;color:var(--g-color-neutral-dark-fg);background:radial-gradient(ellipse 62% 150% at 50% -25%,var(--g-color-neutral-dark-fg) 0%,#f4f4f4 42%,#b4b4b4 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.gh-big{position:absolute;z-index:2;margin:0;left:calc(38.246*var(--u));top:calc(-45.9722*var(--u));font-size:calc(355.08*var(--u))}
/* gm-cz1.22 (growth, gm-cz1.20): the visible GYMBO is part of the H1 ("GYMBO Business App for Personal Coaches"). The H1 is a plain block
   whose children are all positioned (display:contents left a 175x19 px hard shadow patch on the M at 1440, designer @9f334ec8), so the word keeps its place behind the phone and the tagline keeps its own box (.gh-tl): desktop does not move. */
.gh-h1{display:block;font-weight:400}
.gh-tl{position:absolute;z-index:4;margin:0;left:0;top:calc(292*var(--u));width:100%;font-family:"Open Sans",system-ui,sans-serif;font-weight:400;text-transform:uppercase;line-height:1.1;letter-spacing:0;font-size:calc(52.201*var(--u));text-shadow:0 1px 12px rgba(0,0,0,.85)}
.gh-tl > span{position:absolute;top:0;white-space:nowrap}
.gh-ta{left:calc(50.7799*var(--u))} .gh-tb{left:calc(842*var(--u))}
.gh-col{position:absolute;z-index:4;left:calc(56*var(--u));bottom:calc(40*var(--u));width:calc(420*var(--u))}
.gh-body{margin:0;font-family:"Open Sans",system-ui,sans-serif;font-size:calc(24*var(--u));line-height:1.4;font-weight:600;max-width:calc(380*var(--u));text-shadow:0 1px 12px rgba(0,0,0,.9),0 0 3px rgba(0,0,0,.8)}
/* Two columns that never wrap (as the old flex row): Start free + Talk to the founder side by side, the badge on its own row below. */
.gh-dock{display:grid;grid-template-columns:auto auto;justify-content:start;column-gap:14px;margin-top:calc(24*var(--u))}
.gh-dock > a{white-space:nowrap}
/* The badge sits in the dock (so phones can put it beside Start free) but takes its own line here, as before. */
.gh-plat{grid-column:1 / -1;margin-top:calc(14*var(--u))}
.gh-dock .gh-ghost{background:rgba(15,15,15,.86)}
@media (min-width:600px) and (orientation:portrait){
 .gh{--u:min(calc(100vw / 820),calc((100svh - var(--nav)) / 1056));height:max(calc(1056*var(--u)),calc(100svh - var(--nav)))}
 .gh-first{width:calc(820*var(--u));height:calc(1056*var(--u))}
 .gh-big{left:50%;transform:translateX(-50%);top:calc(64*var(--u));font-size:calc(196*var(--u))}
 .gh-tl{top:calc(28*var(--u));font-size:calc(34*var(--u));text-align:center;white-space:nowrap}
 .gh-tl > span{position:static}
 .gh-photo,.gh-fg{left:calc(-135.8*var(--u));top:calc(205.3*var(--u));width:calc(1166*var(--u));height:calc(776.8*var(--u))}
 .gh-col{left:0;right:0;width:auto;top:calc(808*var(--u));bottom:0;padding:calc(36*var(--u)) calc(48*var(--u)) 0;text-align:center;background:linear-gradient(rgba(15,15,15,0),rgba(15,15,15,.94) calc(40*var(--u)))}
 .gh-body{font-size:calc(22*var(--u));max-width:calc(600*var(--u));margin:0 auto}
 .gh-dock{justify-content:center;margin-top:calc(20*var(--u))}
}
@media (max-width:599px){
 /* --su: the stage's own unit (it shrinks on short phones, below). The word above the stage uses it too, so word and phone scale together. */
 .gh{--u:calc(100vw / 390);--su:min(calc(100vw / 390),calc((100svh - 80px - 42px - 270px) / 500));--gw:min(25vw,calc(180*var(--su)));height:auto;overflow:visible}
 .gh-first{width:auto;height:auto;min-height:calc(100svh - 72px);display:flex;flex-direction:column}
 /* gm-cz1.22 (gymbo designer, gy-d0yoac): the tagline on top, then ONE whole, still GYMBO, centred, with the phone in front of its foot. */
 .gh-h1{display:flex;flex-direction:column;order:0}
 .gh-tl{position:relative;order:0;top:auto;padding:calc(18*var(--u)) 16px 0;font-size:calc(17.7991*var(--u));text-shadow:none;white-space:nowrap;text-align:center}
 .gh-tl > span{position:static}
 .gh-big{position:static;order:1;display:block;left:auto;top:auto;transform:none;width:100%;text-align:center;font-size:var(--gw)}
 .gh-stage{position:relative;inset:auto;order:1;width:100%;margin-top:calc(-1 * var(--gw));height:calc(500*var(--u));overflow:hidden}
 .gh-photo,.gh-fg{left:calc(50% - 322.85*var(--u));top:calc(74*var(--u));width:calc(705.38*var(--u));height:calc(469.94*var(--u))}
 /* gm-cz1.22 (qa FAIL gm-cz1.22.1): the stage carries no mask, so it is not a stacking context and the order is photo < GYMBO (z2, in the H1)
    < phone cutout (z3). The stage's bottom fade (the last 70 of its 500 units) moves onto the two layers, in their own coordinates (top 74). */
 .gh-photo{-webkit-mask-image:linear-gradient(transparent,var(--g-color-neutral-dark-0) calc(40*var(--u)),var(--g-color-neutral-dark-0) calc(356*var(--u)),transparent calc(426*var(--u)));mask-image:linear-gradient(transparent,var(--g-color-neutral-dark-0) calc(40*var(--u)),var(--g-color-neutral-dark-0) calc(356*var(--u)),transparent calc(426*var(--u)))}
 /* gm-cz1.22 (designer FAIL @9f334ec8): a mask clips everything outside its own box, so a mask on .gh-fg cut the phone's shadow into a hard
    edge across GYMBO. The fade sits on the inner .gh-fgm, and the shadow is drawn by .gh-fg around the faded phone: soft above, fading below. */
 .gh-fgm{-webkit-mask-image:linear-gradient(var(--g-color-neutral-dark-0) calc(356*var(--u)),transparent calc(426*var(--u)));mask-image:linear-gradient(var(--g-color-neutral-dark-0) calc(356*var(--u)),transparent calc(426*var(--u)))}
 .gh-fg .gh-base{filter:none}
 .gh-fg{filter:drop-shadow(0 calc(12*var(--u)) calc(16*var(--u)) rgba(0,0,0,.78)) drop-shadow(0 0 calc(10*var(--u)) rgba(0,0,0,.7))}

 .gh-col{position:static;order:2;width:auto;flex:1;display:flex;flex-direction:column;justify-content:flex-end;padding:calc(36*var(--u)) calc(24*var(--u)) calc(24*var(--u))}
 .gh-body{font-size:calc(16*var(--u));max-width:none;text-shadow:none}
 /* Start free + the App Store badge in one centred row, 10 px apart, badge 48 px high (artwork unmodified). Talk to the founder is not on
    the phone first screen (Kaushik 10 Dec 09:50Z); it stays on iPad and desktop, and the WhatsApp bar below the hero is unchanged. */
 .gh-dock{display:flex;flex-wrap:wrap;margin-top:calc(20*var(--u));gap:6px 10px;justify-content:center;align-items:center}
 .gh-dock .gh-ghost{display:none}
 .gh-plat{grid-column:auto;display:flex;margin:0}
 .gh-plat img{height:48px!important;width:auto!important}
 /* The nav Start free hides while the hero's is on screen (one ask at a time); HomeHero sets gh-past-hero once it scrolls away. */
 html:not(.gh-past-hero) nav [data-cta="start-free"][data-cta-position="nav"]{display:none}
 /* gy-hh1ily: Start free + the App Store badge fit on the FIRST screen with no scroll, also in in-app browsers (Instagram ~360x560). Only the
    stage (phone + word) scales: its own --u shrinks so nav + line + stage + column = 100svh, the phone staying centred (322.85u = the phone's
    centre inside the photo). Where the screen is tall enough, --u stays 100vw/390 and the stage is unchanged. */
 .gh-stage{--u:min(calc(100vw / 390),calc((100svh - 80px - 42px - 270px) / 500))}
 @media (max-width:380px){.gh-dock{gap:6px 10px}.gh-dock > a{padding-left:16px;padding-right:16px}}
 @media (max-height:800px){
  .gh-body{display:none}
  .gh-col{padding-top:calc(14*var(--u));padding-bottom:calc(16*var(--u))}
  .gh-stage{--u:min(calc(100vw / 390),calc((100svh - 80px - 42px - 176px) / 500))}
  .gh{--su:min(calc(100vw / 390),calc((100svh - 80px - 42px - 176px) / 500));--gw:min(25vw,calc(180*var(--su)))}
 }
}
@media (prefers-reduced-motion:reduce){.gh-shine{display:none}}
`;

export function HomeHero({ prefersReduced }: { prefersReduced: boolean }) {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { left, right } = HOME.hero.title;
  const word = HOME.hero.word ?? "GYMBO";

  // Reduced motion: the screen loop stays on its poster (a content frame); otherwise it plays.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (prefersReduced) { v.pause(); return; }
    v.play().catch(() => { /* autoplay refused: the poster stays */ });
  }, [prefersReduced]);

  // gm-cz1.22: on phones the nav Start free waits until the hero's has scrolled away (CSS reads html.gh-past-hero).
  useEffect(() => {
    const cta = root.current?.querySelector('[data-cta="start-free"]');
    const h = document.documentElement;
    if (!cta || typeof IntersectionObserver === "undefined") { h.classList.add("gh-past-hero"); return; }
    const io = new IntersectionObserver(([e]) => h.classList.toggle("gh-past-hero", !e.isIntersecting));
    io.observe(cta);
    return () => { io.disconnect(); h.classList.remove("gh-past-hero"); };
  }, []);

  // The sweep repaints the masked phone layer every frame, so it hides while the page scrolls.
  useEffect(() => {
    if (prefersReduced) return;
    const h = document.documentElement;
    let t: ReturnType<typeof setTimeout> | undefined;
    const on = () => { h.classList.add("gh-scrolling"); clearTimeout(t); t = setTimeout(() => h.classList.remove("gh-scrolling"), 250); };
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); clearTimeout(t); h.classList.remove("gh-scrolling"); };
  }, [prefersReduced]);

  // The rise: photo + phone move up as the page scrolls through the hero (scrubbed). GSAP loads only when motion is allowed.
  useEffect(() => {
    if (prefersReduced || !root.current) return;
    let undo = () => {};
    let gone = false;
    import("./heroMotion").then(({ heroRise }) => { if (!gone && root.current) undo = heroRise(root.current); });
    return () => { gone = true; undo(); };
  }, [prefersReduced]);

  return (
    <header ref={root} data-testid="hero-section" className="gh">
      {/* __html, not children: renderToString HTML-escapes the quotes in element children, so the prerendered <style> differed from the
          client's and React threw #425 / #418 on every load (gy-sk86p2.3). */}
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="gh-first">
        <div className="gh-stage">
          <div className="gh-photo"><img src="/hero/photo.webp" alt={HOME.hero.deviceAlt} width={1504} height={1002} decoding="async" {...{ fetchpriority: "high" as const }} /></div>
          <div className="gh-fg" aria-hidden="true">
            <div className="gh-fgm">
            <img className="gh-base" src="/hero/phone.webp" alt="" width={1504} height={1002} decoding="async" />
            <video ref={video} className="gh-scr" muted loop playsInline autoPlay={!prefersReduced} preload="metadata" poster="/hero/screen-poster.jpg" width={608} height={1588}>
              <source src="/hero/screen-loop.webm" type="video/webm" />
              <source src="/hero/screen-loop.mp4" type="video/mp4" />
            </video>
            <img className="gh-frame" src="/hero/phone-frame.webp" alt="" width={1504} height={1002} decoding="async" />
            {prefersReduced ? null : <div className="gh-shine" />}
            </div>
          </div>
        </div>
        <h1 className="gh-h1">{word ? <><span className="gh-big gh-word">{word}</span>{" "}</> : null}<span className="gh-tl"><span className="gh-ta">{left}</span>{right ? " " : null}{right ? <span className="gh-tb">{right}</span> : null}</span></h1>
        <div className="gh-col">
          <p className="gh-body">{HOME.hero.sub.lead}{HOME.hero.sub.rest}</p>
          <div className="gh-dock">
            <StartFreeCTA size="lg" position="hero" />
            <WhatsAppCTA dark size="lg" location="hero" variant="secondary" glyph={false} className="gh-ghost">{HOME.hero.talk}</WhatsAppCTA>
            {/* gy-hh1ily (Kaushik 9 Dec): Start free + the App Store badge on the first screen without scrolling. */}
            <div className="gh-plat"><AppStoreBadge location="hero" /></div>
          </div>
        </div>
      </div>
    </header>
  );
}
