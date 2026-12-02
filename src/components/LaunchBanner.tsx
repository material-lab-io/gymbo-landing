import { F, SANS, signupCtaProps } from "../forge-ui";
import { START_FREE_LABEL } from "../lib/trialAccess";

/* gm-dy8: launch banner, top of every page. Copy = content's final table (gm-nn1 rows 1-2).
   Not sticky: it scrolls away so the sticky nav keeps its offset. Tokens only (forge charcoal / bone / marigold). */
export const LAUNCH_BANNER_TEXT = "Gymbo is here. Run your coaching business from any browser.";

export function LaunchBanner() {
  return (
    <div
      data-launch-banner
      className="flex flex-col sm:flex-row items-center justify-center gap-x-4 gap-y-1 px-5 py-2 text-center"
      style={{ background: F.charcoal, color: F.bone, fontFamily: SANS, fontSize: 14, lineHeight: 1.4 }}
    >
      <span>{LAUNCH_BANNER_TEXT}</span>
      <a
        {...signupCtaProps("banner")}
        className="inline-flex items-center justify-center min-h-11 px-4 rounded-md font-semibold focus-visible:outline-none gy-focus-ring-dark"
        style={{ background: F.marigold, color: F.onCta }}
      >
        {START_FREE_LABEL}
      </a>
    </div>
  );
}
