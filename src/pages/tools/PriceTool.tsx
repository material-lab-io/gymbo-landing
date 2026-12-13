import { useRef, useState } from "react";
import { Printer, ImageDown } from "lucide-react";
import { F, SANS, SERIF, RADIUS } from "../../forge-ui";
import { PRICE_TOOL, PRICE_COPY as C, PUNCH_COPY } from "../../content/tools/tools";
import { ToolLayout, Field, Card, ActionButton, fieldClass, fieldStyle, inr } from "./ToolLayout";
import { FitText, printSvgCss, saveSvgAsPng, pngName } from "./svg-export";
import { AMOUNT_HINT, readAmount } from "../../lib/tool-money";
import { priceSessions, type GstMode, type Pack, type PackInput } from "../../lib/session-price";

// gm-inh.5: session price + package calculator. No storage, no fetch. The rate and its working are for the trainer
// (on screen only); the price card (one SVG, the only thing printed or saved) never shows income, costs or gym share.

const PRINT_CSS = printSvgCss("price-card");
const W = 720, PAD = 44, ROW_H = 124;
const ink = { fill: "var(--c-ink)" } as const;

function CardSvg({ packs, gstLine }: { packs: Pack[]; gstLine: string }) {
  const top = 170;
  const H = top + packs.length * ROW_H + (gstLine ? 90 : 30);
  const lines = packs.map((p) => ({ name: C.packName(p.size), line: C.packLine(p.size, inr(p.price), inr(p.perSession)) }));
  return (
    <svg id="price-card" role="img" aria-label={[C.cardHeading, ...lines.map((l) => l.line), gstLine].filter(Boolean).join(". ")} viewBox={`0 0 ${W} ${H}`} width="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", fontFamily: SANS }}>
      <rect x="1" y="1" width={W - 2} height={H - 2} rx="28" style={{ fill: "var(--g-color-neutral-light-0)", stroke: "var(--c-line)", strokeWidth: 2 }} />
      <rect x="1" y="1" width={W - 2} height="14" rx="7" style={{ fill: "var(--g-color-brand-marigold-500)" }} />
      <text x={PAD} y="112" fontSize="54" fontWeight="900" style={{ ...ink, fontFamily: SERIF }}>{C.cardHeading}</text>
      {lines.map((l, i) => (
        <g key={i}>
          <line x1={PAD} x2={W - PAD} y1={top + i * ROW_H} y2={top + i * ROW_H} style={{ stroke: "var(--c-line)", strokeWidth: 2 }} />
          <FitText maxWidth={W - 2 * PAD} x={PAD} y={top + i * ROW_H + 52} fontSize="34" fontWeight="700" style={{ fill: "var(--c-brand-text)" }}>{l.name}</FitText>
          <FitText maxWidth={W - 2 * PAD} x={PAD} y={top + i * ROW_H + 98} fontSize="32" minFontSize={24} style={ink}>{l.line}</FitText>
        </g>
      ))}
      {gstLine && <text x={PAD} y={H - 36} fontSize="26" style={{ fill: "var(--c-ink-label)" }}>{gstLine}</text>}
    </svg>
  );
}

export function PriceTool() {
  const [income, setIncome] = useState("");
  const [sessions, setSessions] = useState("");
  const [costs, setCosts] = useState("");
  const [share, setShare] = useState("");
  const [cancel, setCancel] = useState("");
  const [gst, setGst] = useState("");
  const [gstMode, setGstMode] = useState<GstMode>("included");
  const [packs, setPacks] = useState<PackInput[]>([{ size: "8", discount: "" }, { size: "12", discount: "" }, { size: "24", discount: "" }]);
  const [status, setStatus] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  const r = priceSessions({ income, sessions, costs, share, cancel, gst, gstMode, packs });
  const ready = r.state === "ok" && r.packs.length > 0;
  const gstLine = r.state !== "ok" || r.gst === null || r.gst === 0 ? "" : r.gstMode === "included" ? C.gstLineIncluded(r.gst) : C.gstLineOnTop(r.gst);
  const message = r.state === "empty" ? C.empty : r.state === "zero-sessions" ? C.zeroSessions : r.state === "over-100" ? C.over100 : r.state === "unreadable" ? AMOUNT_HINT : "";

  const saved = () => { if (typeof window !== "undefined" && (window as any).umami) (window as any).umami.track("price_card_save", { site: "getgymbo", tool: PRICE_TOOL.slug }); };
  const print = () => { saved(); window.print(); };
  const saveImage = async () => {
    const svg = cardRef.current?.querySelector("svg");
    if (!svg) return;
    saved();
    const how = await saveSvgAsPng(svg, pngName("price-card", "packs"));
    if (how) setStatus(how === "shared" ? PUNCH_COPY.sharedStatus : how === "saved" ? PUNCH_COPY.savedStatus : PUNCH_COPY.failedStatus);
  };

  const setPack = (i: number, patch: Partial<PackInput>) => setPacks((ps) => ps.map((p, n) => (n === i ? { ...p, ...patch } : p)));
  const text = (id: string, c: { label: string; help: string }, value: string, set: (v: string) => void, mode: "decimal" | "numeric" = "decimal") => {
    const bad = !readAmount(value.trim().replace(/%$/, "")).valid;
    return (
      <Field id={id} label={c.label} hint={bad ? AMOUNT_HINT : c.help}>
        <input id={id} inputMode={mode} aria-invalid={bad} aria-describedby={`${id}-hint`} className={fieldClass} style={fieldStyle} value={value} onChange={(e) => set(e.target.value)} />
      </Field>
    );
  };
  const small = { color: F.inkLabel, fontFamily: SANS } as const;

  return (
    <ToolLayout tool={PRICE_TOOL} gymboLine={C.gymboLine}>
      <style>{PRINT_CSS}</style>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
        <Card>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} autoComplete="off">
            {text("sp-income", C.income, income, setIncome)}
            {text("sp-sessions", C.sessions, sessions, setSessions, "numeric")}
            {text("sp-costs", C.costs, costs, setCosts)}
            {text("sp-share", C.share, share, setShare)}
            {text("sp-cancel", C.cancel, cancel, setCancel)}
            <fieldset className="flex flex-col gap-2">
              <legend className="text-[13px] font-semibold mb-1.5" style={{ color: F.ink, fontFamily: SANS }}>{C.packs.label}</legend>
              <p className="text-[12.5px]" style={small}>{C.packs.help} {C.discount.label}: {C.discount.help}</p>
              <div aria-hidden className="grid grid-cols-2 gap-3 text-[13px] font-semibold" style={{ color: F.ink, fontFamily: SANS }}>
                <span>{C.packColumn}</span><span>{C.discountColumn}</span>
              </div>
              {packs.map((p, i) => (
                <div key={i} className="grid grid-cols-2 gap-3">
                  <input aria-label={`${C.packColumn}, pack ${i + 1}`} inputMode="numeric" className={fieldClass} style={fieldStyle} value={p.size} onChange={(e) => setPack(i, { size: e.target.value })} />
                  <input aria-label={`${C.discountColumn}, pack ${i + 1}`} inputMode="decimal" className={fieldClass} style={fieldStyle} value={p.discount} onChange={(e) => setPack(i, { discount: e.target.value })} />
                </div>
              ))}
            </fieldset>
            {text("sp-gst", C.gst, gst, setGst)}
            <fieldset className="flex flex-col gap-1">
              <legend className="text-[13px] font-semibold mb-1" style={{ color: F.ink, fontFamily: SANS }}>{C.gstChoice}</legend>
              {([["included", C.gstIncluded], ["on-top", C.gstOnTop]] as const).map(([mode, label]) => (
                <label key={mode} className="inline-flex items-center gap-2 min-h-11 text-[15px]" style={{ color: F.ink, fontFamily: SANS }}>
                  <input type="radio" name="sp-gst-mode" className="w-5 h-5" checked={gstMode === mode} onChange={() => setGstMode(mode)} /> {label}
                </label>
              ))}
            </fieldset>
          </form>
        </Card>

        <div className="flex flex-col gap-4">
          {r.state === "ok" ? (
            <section aria-label={C.resultHeading} data-testid="price-result" className="p-5" style={{ background: F.beigeCard, borderRadius: RADIUS.lg }}>
              <h2 className="text-[15px] font-bold" style={{ color: F.ink, fontFamily: SANS }}>{C.resultHeading}</h2>
              <p className="mt-2 text-[34px] font-black tabular-nums" style={{ color: F.ink, fontFamily: SERIF }}>{C.resultLine(inr(r.rate))}</p>
              <p className="mt-2 text-[14px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 }}>{C.working(inr(r.income), inr(r.costs), r.paidSessions, r.gst !== null && r.gst > 0 && r.gstMode === "included")}</p>
              <p className="mt-1 text-[13px]" style={small}>{C.weeksNote}</p>
            </section>
          ) : (
            <p data-testid="price-message" role="status" className="text-[15px]" style={{ color: F.inkMuted, fontFamily: SANS }}>{message}</p>
          )}
          {ready && (
            <>
              <p className="text-[13px]" style={small}>{C.cardNote}</p>
              <div ref={cardRef}><CardSvg packs={r.packs} gstLine={gstLine} /></div>
            </>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <ActionButton onClick={print} disabled={!ready}><Printer size={18} aria-hidden /> Save as PDF</ActionButton>
            <ActionButton onClick={saveImage} ariaLive disabled={!ready}><ImageDown size={18} aria-hidden /> Save as PNG</ActionButton>
          </div>
          <p role="status" className="text-[13px] min-h-[1.2em]" style={small}>{status || C.privacyLine}</p>
        </div>
      </div>
    </ToolLayout>
  );
}
