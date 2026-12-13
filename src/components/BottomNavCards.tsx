import { useEffect, useState } from "react";
import { F, SANS, PAGE_BLACK, StartFreeCTA, ctaVisual, scrollToId } from "../forge-ui";
import { HOME } from "../content/home";

/* gm-1jc.3: phone-only bottom bar under the thumb (one Start free) + a sheet of section cards. */
const LINE = "rgba(240,240,235,0.14)";
const CARDS = [
  { id: "why", title: HOME.nav.why, line: HOME.pillars.revenue.title },
  { id: "screens", title: "Screens", line: HOME.gallery.heading },
  { id: "pricing", title: HOME.nav.pricing, line: HOME.pricing.heading },
  { id: "faq", title: HOME.nav.faq, line: HOME.faq.items[0].q },
];

export function BottomNavCards({ show, cta }: { show: boolean; cta: boolean }) {
  const [open, setOpen] = useState(false);
  const v = ctaVisual("secondary", { dark: true });
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  if (!show && !open) return null;
  return (
    <div data-fixed-chrome="sticky-cta" className="md:hidden fixed left-0 right-0 bottom-0 z-50 px-4 pt-3"
      style={{ paddingBottom: "calc(env(safe-area-inset-bottom, 0px) + 12px)", background: PAGE_BLACK, borderTop: `1px solid ${LINE}` }}>
      {open ? (
        <div id="section-cards" className="grid grid-cols-2 gap-2 pb-3">
          {CARDS.map((c) => (
            <button key={c.id} type="button" onClick={() => { setOpen(false); scrollToId(c.id); }}
              className="flex flex-col items-start justify-start text-left min-h-[88px] p-3 rounded-[var(--g-radius-lg)] focus-visible:outline-none gy-focus-ring-dark"
              style={{ background: F.charcoalCard2, border: `1px solid ${LINE}`, color: F.bone, fontFamily: SANS }}>
              <span className="text-[15px] font-bold">{c.title}</span>
              <span className="text-[12px] mt-1" style={{ color: F.boneMuted, lineHeight: 1.4 }}>{c.line}</span>
            </button>
          ))}
        </div>
      ) : null}
      <div className="flex gap-2">
        <button type="button" data-testid="sections-toggle" aria-expanded={open} aria-controls="section-cards" onClick={() => setOpen(!open)} className={`${v.className}${cta ? "" : " flex-1"}`} style={v.style}>
          {open ? "Close" : "Sections"}
        </button>
        {cta ? <StartFreeCTA dark position="footer-bar" className="flex-1" /> : null}
      </div>
    </div>
  );
}
