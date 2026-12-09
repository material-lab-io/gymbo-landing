import { APP_STORE_URL } from "../lib/trialAccess";

/**
 * gy-pedlp6: Apple's official "Download on the App Store" badge, used as supplied (public/badges/, black, en-US, unmodified, proportions kept).
 * Apple's marketing guidelines forbid restyling, so there is no recolour, crop or effect here. Height 44 gives the 44px touch target and
 * stays above Apple's 40px minimum. The wrapper link carries the label; the SVG is decorative.
 */
export function AppStoreBadge({ location, className = "" }: { location: string; className?: string }) {
  return (
    <a
      href={APP_STORE_URL}
      target="_blank"
      rel="noopener"
      aria-label="Download Gymbo on the App Store"
      data-cta="app-store"
      data-cta-location={location}
      className={`inline-flex items-center rounded-lg focus-visible:outline-none gy-focus-ring-dark ${className}`}
    >
      <img src="/badges/download-on-the-app-store-black.svg" alt="" width={132} height={44} style={{ height: 44, width: "auto" }} />
    </a>
  );
}
