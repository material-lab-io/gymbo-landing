import { Plus } from "lucide-react";
import type { ReactNode } from "react";
import { PageShell } from "../../components/PageShell";
import { F, SERIF, SANS, SHADOW, RADIUS, signupCtaProps } from "../../forge-ui";
import type { ToolDef } from "../../content/tools/tools";
import { RUNS_IN_BROWSER_LINE } from "../../lib/trialAccess";

// gm-c9g.2: light-surface form field. White fill on the beige card; border is Forge
// grey-icon-muted-light (#6a6a6a, 5.4:1 on white: clears WCAG 1.4.11 3:1).
export const fieldClass = "w-full rounded-xl px-4 h-12 text-[15px] outline-none gy-focus-ring-light focus-visible:ring-2";
export const fieldStyle = {
  background: "var(--g-color-neutral-light-0)",
  border: "1px solid var(--g-color-grey-icon-muted-light)",
  color: F.ink,
  fontFamily: SANS,
} as const;

export function Field({ label, hint, children, id }: { label: string; hint?: string; children: ReactNode; id: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-[13px] font-semibold" style={{ color: F.ink, fontFamily: SANS }}>{label}</label>
      {children}
      {hint && <span id={`${id}-hint`} className="text-[12.5px]" style={{ color: F.inkLabel, fontFamily: SANS }}>{hint}</span>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`p-5 md:p-6 ${className}`} style={{ background: F.beigeCard, borderRadius: RADIUS.xl }}>{children}</div>;
}

export function ActionButton({ onClick, children, ariaLive }: { onClick: () => void; children: ReactNode; ariaLive?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-live={ariaLive ? "polite" : undefined}
      className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full font-bold text-[15px] transition-transform duration-150 hover:-translate-y-px active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 gy-focus-ring-light"
      style={{ background: F.marigold, color: F.onCta, boxShadow: SHADOW.cta, fontFamily: SANS }}
    >
      {children}
    </button>
  );
}

export function ToolLayout({ tool, children, gymboLine }: { tool: ToolDef; children: ReactNode; gymboLine: string }) {
  return (
    <PageShell>
      <article className="max-w-[960px] mx-auto px-5 md:px-12 pt-12 md:pt-16 pb-20">
        <a href="/" className="text-[13px] font-semibold" style={{ color: F.amberText, fontFamily: SANS }}>← gymbo</a>
        <h1 className="mt-4 text-[clamp(28px,4.6vw,44px)] font-black" style={{ fontFamily: SERIF, letterSpacing: "-0.02em", lineHeight: 1.08, color: F.ink }}>
          {tool.title}
        </h1>
        <p className="mt-5 max-w-[680px] text-[17px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 }}>{tool.dek}</p>

        <div className="mt-8">{children}</div>

        <section aria-label="Gymbo" className="mt-14 max-w-[680px]">
          <p className="text-[15.5px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.7 }}>{gymboLine}</p>
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <a {...signupCtaProps("article")} className="inline-flex items-center justify-center gap-2 h-14 px-7 rounded-full font-bold text-[15px] transition-transform duration-150 hover:-translate-y-px active:scale-[0.97]" style={{ background: F.amber, color: F.onCta, boxShadow: SHADOW.cta, fontFamily: SANS }}>
              Start free →
            </a>
            <span className="text-[13px]" style={{ color: F.inkLabel, fontFamily: SANS }}>Free to start. {RUNS_IN_BROWSER_LINE}</span>
          </div>
        </section>

        <section aria-label="Frequently asked questions" className="mt-14 max-w-[760px]">
          <h2 className="text-[clamp(22px,3vw,30px)] font-black" style={{ fontFamily: SERIF, letterSpacing: "-0.02em", color: F.ink }}>FAQ</h2>
          <div className="mt-5 flex flex-col">
            {tool.faq.map((item) => (
              <details key={item.q} className="faq py-1" style={{ borderBottom: "1px solid var(--c-line)" }}>
                <summary className="flex items-center justify-between gap-4 py-5">
                  <span className="text-[16px] md:text-[17px] font-bold" style={{ fontFamily: SERIF, color: F.ink }}>{item.q}</span>
                  <span className="faq-plus shrink-0 grid place-items-center w-7 h-7 rounded-full transition-transform duration-200" style={{ background: "rgba(245,158,11,0.14)", color: F.amberText }}>
                    <Plus size={15} strokeWidth={2.4} />
                  </span>
                </summary>
                <p className="pb-5 pr-10 text-[14px] md:text-[15px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 }}>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <nav aria-label="Related" className="mt-14 pt-8 max-w-[760px]" style={{ borderTop: "1px solid var(--c-line)" }}>
          <h2 className="text-[15px] font-bold uppercase" style={{ letterSpacing: "0.08em", color: F.inkLabel, fontFamily: SANS }}>Related</h2>
          <div className="mt-4 flex flex-col">
            {tool.related.map((r) => (
              <a key={r.href} href={r.href} className="group block py-3.5 transition-opacity hover:opacity-70" style={{ borderTop: "1px solid var(--c-line)" }}>
                <span className="text-[16px] md:text-[17px] font-bold" style={{ fontFamily: SERIF, color: F.ink }}>{r.label}</span>
                <span className="ml-2 text-[14px] font-semibold" style={{ color: F.amberText, fontFamily: SANS }}>→</span>
              </a>
            ))}
          </div>
        </nav>
      </article>
    </PageShell>
  );
}

/** Parse a typed amount: Indian or Western grouping commas, spaces and a ₹ sign are ignored ("1,50,000" -> 150000, "8000.50" -> 8000.5). Not a number, or below 0 -> 0. */
export function parseAmount(s: string): number {
  const n = parseFloat(s.replace(/[\s,₹]/g, ""));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** ₹ amount in Indian grouping (1,23,456); paise as 2 digits (8,000.50), none when whole. */
export function inr(n: number): string {
  const v = Number.isFinite(n) ? n : 0;
  const paise = Math.round(v * 100) % 100 !== 0;
  return "₹" + v.toLocaleString("en-IN", { minimumFractionDigits: paise ? 2 : 0, maximumFractionDigits: 2 });
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** yyyy-mm-dd (date input value) -> "15 Dec 2026"; empty stays empty. */
export function shortDate(iso: string, withYear = true): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return "";
  return `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]}${withYear ? " " + m[1] : ""}`;
}

/** Today as yyyy-mm-dd in local time. Call only after mount (prerender has no "today"). */
export function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
