import { F, SANS, ctaVisual, signupCtaProps } from "../forge-ui";
import { START_FREE_LABEL } from "../lib/trialAccess";

/* gm-dy8: launch banner, top of every page. Copy = content's final table (gm-nn1 rows 1-2).
   Not sticky: it scrolls away so the sticky nav keeps its offset. Tokens only (forge charcoal / bone / marigold). */
/* banner row = the 44 px button, no vertical padding; HomeHero subtracts it (--gy-banner) so the hero still fits the first screen. */
export const LAUNCH_BANNER_TEXT_SHORT = "Gymbo is here.";
const LAUNCH_BANNER_TEXT_REST = "Run your coaching business from any browser.";
export const LAUNCH_BANNER_TEXT = `${LAUNCH_BANNER_TEXT_SHORT} ${LAUNCH_BANNER_TEXT_REST}`;

export function LaunchBanner() {
  // pm ruling gm-dy8: the banner button is the existing outline (secondary) variant, never filled, so the hero keeps the one filled CTA.
  const v = ctaVisual("secondary", { dark: true });
  return (
    <div
      data-launch-banner
      className="flex flex-row items-center justify-center gap-x-4 px-5 py-0 text-center"
      style={{ background: F.charcoal, color: F.bone, fontFamily: SANS, fontSize: 14, lineHeight: 1.4 }}
    >
      <span>
        {LAUNCH_BANNER_TEXT_SHORT}
        <span className="max-[480px]:hidden"> {LAUNCH_BANNER_TEXT_REST}</span>
      </span>
      <a
        {...signupCtaProps("banner")}
        className="inline-flex items-center justify-center min-h-11 px-4 rounded-full text-[14px] font-medium transition-transform duration-150 hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 gy-focus-ring-dark"
        style={v.style}
      >
        {START_FREE_LABEL}
      </a>
    </div>
  );
}
