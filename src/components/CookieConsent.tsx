import { useEffect, useRef, useState } from "react";
import { F, SANS, ctaVisual } from "../forge-ui";
import { OPEN_CONSENT_EVENT, accept, decline, loadGtm, readChoice } from "../lib/consent";

// Wording from compliance, gy-2vvvgl.4, shortened 12 Dec (gy-lczjoj). Changing it means bumping CONSENT_COPY_VERSION.
const TEXT = "Google cookies and the contact details you type measure our pages and ads. Only if you accept.";

/** Footer link that reopens the banner. */
export function CookieSettingsButton({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <button type="button" data-testid="cookie-settings" onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))} className={`inline-flex items-center min-h-11 rounded-md focus-visible:outline-none gy-focus-ring-dark ${className}`} style={{ fontFamily: SANS, ...style }}>
      Cookie settings
    </button>
  );
}

/** The one consent banner. Rendered by every page shell; shows after mount, never in the prerendered HTML. */
export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const reopened = useRef(false);

  useEffect(() => {
    const choice = readChoice();
    if (choice === "granted") loadGtm();
    if (choice === null) setOpen(true);
    else document.documentElement.removeAttribute("data-consent-ask");
    const reopen = () => {
      reopened.current = true;
      setOpen(true);
      ref.current?.focus();
    };
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  // While open, pad the page by the banner's height so the last lines stay reachable, and publish
  // that height as --consent-h: the home hero shrinks by it so its buttons stay above the banner.
  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    const root = document.documentElement;
    const pad = () => {
      document.body.style.paddingBottom = `${el.offsetHeight}px`;
      root.style.setProperty("--consent-h", `${el.offsetHeight}px`);
      root.setAttribute("data-consent-ask", "");
    };
    pad();
    const observer = new ResizeObserver(pad);
    observer.observe(el);
    if (reopened.current) el.focus();
    return () => {
      observer.disconnect();
      document.body.style.paddingBottom = "";
      root.style.removeProperty("--consent-h");
      root.removeAttribute("data-consent-ask");
    };
  }, [open]);

  if (!open) return null;
  const button = ctaVisual("secondary", { dark: true });
  const choose = (act: () => void) => () => { act(); setOpen(false); };
  return (
    <section
      ref={ref}
      tabIndex={-1}
      aria-label="Cookie choice"
      data-fixed-chrome="cookie-consent"
      className="fixed left-0 right-0 bottom-0 z-[60] px-4 pt-2 md:pt-3 focus:outline-none"
      style={{ background: F.charcoalCard, borderTop: "1px solid rgba(240,240,235,0.14)", paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 8px)" }}
    >
      <div className="max-w-[1100px] mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-2 md:gap-3">
        <p className="text-[12px] md:text-[13px] m-0" style={{ color: F.bone, fontFamily: SANS, lineHeight: 1.45 }}>
          {TEXT}{" "}
          {/* gm-cz1.21: 44 px tap height without touching the line: 27 px of padding (22 above, 5 below so it stays inside the gap and clear of
              Accept/Decline) cancelled by equal negative margins. The link is whole on its own line, so the sentence never splits around it.
              gm-381: `relative` makes the padded box win the tap over the sentence's own text above it (plain inline text paints over a block).
              gm-cz1.23: the keyboard ring is drawn on the inner span (the words), not on the 44 px box. The line height leaves ~1.6 px above
              the words and a 2 px ring at 2 px offset needs 4, so the link sits on its own line, 4 px lower (-mt 18 against pt 22; designer 15:5xZ). */}
          <a href="/privacy/#analytics-and-cookies" className="gy-focus-ring-dark-inner relative block w-fit pt-[22px] pb-[5px] -mt-[18px] -mb-[5px] focus-visible:outline-none" style={{ color: F.boneMuted }}>
            <span className="underline underline-offset-4 rounded-sm">Read the privacy policy</span>
          </a>
        </p>
        <div className="grid grid-cols-2 gap-3 md:shrink-0 md:w-[300px]">
          <button type="button" onClick={choose(accept)} className={button.className} style={button.style}>Accept</button>
          <button type="button" onClick={choose(decline)} className={button.className} style={button.style}>Decline</button>
        </div>
      </div>
    </section>
  );
}
