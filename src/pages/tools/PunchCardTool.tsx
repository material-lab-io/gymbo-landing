import { useEffect, useRef, useState } from "react";
import { Printer, ImageDown } from "lucide-react";
import { F, SANS, SERIF } from "../../forge-ui";
import { PUNCH_TOOL, PUNCH_COPY } from "../../content/tools/tools";
import { ToolLayout, Field, Card, ActionButton, fieldClass, fieldStyle, inr, shortDate, todayIso, readAmount } from "./ToolLayout";
import { AMOUNT_HINT } from "../../lib/tool-money";
import { readPackSize, columnsFor, boxes, PACK_MIN, PACK_MAX, RENEW_AT } from "../../lib/punch-card";

// gm-c9g.10: client-side session punch card. No storage, no fetch: the card is one SVG.
// "Save as PDF" is window.print() (prints #punch-card only, A4). "Save as image" draws the same SVG
// to a canvas (computed Forge colours copied onto each element, so no raw colour lives in this file)
// and shares the PNG where the phone supports file sharing, else downloads it.

const PRINT_CSS = `
@media print {
  body *:not(:has(#punch-card)):not(#punch-card):not(#punch-card *) { display: none !important; }
  *:has(#punch-card) { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; position: static !important; background: none !important; }
  #punch-card { width: 100% !important; height: auto !important; }
  @page { size: A4 portrait; margin: 12mm; }
}`;

const W = 1000, PAD = 56, GAP = 14, HEAD = 250, FOOT = 120;
const ink = { fill: "var(--c-ink)" } as const;
const muted = { fill: "var(--c-ink-label)" } as const;

function CardSvg({ trainer, client, size, price, start, expiry }: { trainer: string; client: string; size: number; price: number; start: string; expiry: string }) {
  const cols = columnsFor(size);
  const box = Math.min(140, (W - 2 * PAD - (cols - 1) * GAP) / cols);
  const gridW = cols * box + (cols - 1) * GAP;
  const x0 = (W - gridW) / 2;
  const rows = Math.ceil(size / cols);
  const H = HEAD + rows * box + (rows - 1) * GAP + FOOT;
  const meta = [`${size} ${size === 1 ? "session" : "sessions"}`, price > 0 ? inr(price) : "", start ? `From ${shortDate(start)}` : "", expiry ? `Valid till ${shortDate(expiry)}` : ""].filter(Boolean).join("  ·  ");
  return (
    <svg id="punch-card" role="img" aria-label={`Punch card for ${client || "client"}: ${meta}`} viewBox={`0 0 ${W} ${H}`} width="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", fontFamily: SANS }}>
      <rect x="1" y="1" width={W - 2} height={H - 2} rx="28" style={{ fill: "var(--g-color-neutral-light-0)", stroke: "var(--c-line)", strokeWidth: 2 }} />
      <rect x="1" y="1" width={W - 2} height="14" rx="7" style={{ fill: "var(--g-color-brand-marigold-500)" }} />
      <text x={PAD} y="82" fontSize="26" fontWeight="700" style={{ ...muted, letterSpacing: "0.12em" }}>{(trainer.trim() || PUNCH_COPY.cardTitle).toUpperCase()}</text>
      <text x={PAD} y="148" fontSize="54" fontWeight="900" style={{ ...ink, fontFamily: SERIF }}>{client.trim() || PUNCH_COPY.clientPlaceholder}</text>
      <text x={PAD} y="200" fontSize="26" style={ink}>{meta}</text>
      {boxes(size).map((b) => {
        const x = x0 + b.col * (box + GAP), y = HEAD + b.row * (box + GAP);
        return (
          <g key={b.n}>
            <rect x={x} y={y} width={box} height={box} rx="16" style={{ fill: b.renew ? "var(--g-color-brand-marigold-500)" : "var(--g-color-neutral-light-0)", fillOpacity: b.renew ? 0.18 : 1, stroke: b.renew ? "var(--c-brand-text)" : "var(--g-color-grey-icon-muted-light)", strokeWidth: 2.5 }} />
            <text x={x + 14} y={y + 34} fontSize={Math.max(18, box * 0.2)} fontWeight="700" style={b.renew ? { fill: "var(--c-brand-text)" } : muted}>{b.n}</text>
          </g>
        );
      })}
      <text x={PAD} y={H - 52} fontSize="24" style={{ fill: "var(--c-brand-text)" }} fontWeight="700">{PUNCH_COPY.renewLine(Math.min(RENEW_AT, size))}</text>
    </svg>
  );
}

/** Copy computed fill/stroke/font onto every node so the SVG renders the same as an <img> (no CSS vars there). */
function inlineSvg(svg: SVGSVGElement): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  const src = svg.querySelectorAll("*"), dst = clone.querySelectorAll("*");
  const props = ["fill", "fill-opacity", "stroke", "stroke-width", "font-family", "font-size", "font-weight", "letter-spacing"];
  src.forEach((el, i) => {
    const cs = getComputedStyle(el), d = dst[i] as SVGElement;
    d.setAttribute("style", props.map((p) => `${p}:${cs.getPropertyValue(p)}`).join(";"));
  });
  const vb = svg.viewBox.baseVal;
  clone.setAttribute("width", String(vb.width));
  clone.setAttribute("height", String(vb.height));
  clone.removeAttribute("id");
  return new XMLSerializer().serializeToString(clone);
}

async function svgToPng(svg: SVGSVGElement): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([inlineSvg(svg)], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = new Image();
    await new Promise<void>((ok, bad) => { img.onload = () => ok(); img.onerror = () => bad(new Error("svg load")); img.src = url; });
    const vb = svg.viewBox.baseVal, scale = 2;
    const c = document.createElement("canvas");
    c.width = vb.width * scale; c.height = vb.height * scale;
    const ctx = c.getContext("2d")!;
    ctx.scale(scale, scale);
    ctx.drawImage(img, 0, 0, vb.width, vb.height);
    return await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error("png"))), "image/png"));
  } finally { URL.revokeObjectURL(url); }
}

export function PunchCardTool() {
  const [trainer, setTrainer] = useState("");
  const [client, setClient] = useState("");
  const [size, setSize] = useState("12");
  const [price, setPrice] = useState("6000");
  const [start, setStart] = useState("");
  const [expiry, setExpiry] = useState("");
  const [status, setStatus] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  // Prerender has no "today": fill the start date after mount.
  useEffect(() => { setStart((d) => d || todayIso()); }, []);

  const n = readPackSize(size);
  const amt = readAmount(price);
  const shown = n ?? 12;

  const saveImage = async () => {
    const svg = cardRef.current?.querySelector("svg");
    if (!svg) return;
    try {
      const blob = await svgToPng(svg);
      const name = `punch-card-${(client.trim() || "client").replace(/[^\w-]+/g, "-").toLowerCase()}.png`;
      const file = new File([blob], name, { type: "image/png" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file] });
        setStatus(PUNCH_COPY.sharedStatus);
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = name; a.click();
        window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        setStatus(PUNCH_COPY.savedStatus);
      }
    } catch (e) {
      if ((e as Error).name !== "AbortError") setStatus(PUNCH_COPY.failedStatus);
    }
  };

  return (
    <ToolLayout tool={PUNCH_TOOL} gymboLine={PUNCH_COPY.gymboLine}>
      <style>{PRINT_CSS}</style>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
        <Card>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} autoComplete="off">
            <Field id="pc-client" label="Client name"><input id="pc-client" className={fieldClass} style={fieldStyle} value={client} onChange={(e) => setClient(e.target.value)} placeholder="Aman Shah" /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field id="pc-size" label="Sessions in pack" hint={n === null ? `Type a whole number from ${PACK_MIN} to ${PACK_MAX}.` : undefined}><input id="pc-size" inputMode="numeric" aria-invalid={n === null} aria-describedby={n === null ? "pc-size-hint" : undefined} className={fieldClass} style={fieldStyle} value={size} onChange={(e) => setSize(e.target.value)} /></Field>
              <Field id="pc-price" label="Pack price ₹ (optional)" hint={amt.valid ? undefined : AMOUNT_HINT}><input id="pc-price" inputMode="decimal" aria-invalid={!amt.valid} aria-describedby={amt.valid ? undefined : "pc-price-hint"} className={fieldClass} style={fieldStyle} value={price} onChange={(e) => setPrice(e.target.value)} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field id="pc-start" label="Start date"><input id="pc-start" type="date" className={fieldClass} style={fieldStyle} value={start} onChange={(e) => setStart(e.target.value)} /></Field>
              <Field id="pc-expiry" label="Valid till (optional)"><input id="pc-expiry" type="date" className={fieldClass} style={fieldStyle} value={expiry} onChange={(e) => setExpiry(e.target.value)} /></Field>
            </div>
            <Field id="pc-trainer" label="Your name or studio (optional)"><input id="pc-trainer" className={fieldClass} style={fieldStyle} value={trainer} onChange={(e) => setTrainer(e.target.value)} placeholder="Riya Fitness" /></Field>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:sticky lg:top-6">
          <div ref={cardRef}><CardSvg trainer={trainer} client={client} size={shown} price={amt.value} start={start} expiry={expiry} /></div>
          <div className="flex flex-wrap items-center gap-3">
            <ActionButton onClick={() => window.print()}><Printer size={18} aria-hidden /> Save as PDF</ActionButton>
            <ActionButton onClick={saveImage} ariaLive><ImageDown size={18} aria-hidden /> Save as image</ActionButton>
          </div>
          <p role="status" className="text-[13px] min-h-[1.2em]" style={{ color: F.inkLabel, fontFamily: SANS }}>{status || PUNCH_COPY.privacyLine}</p>
          <p className="text-[14.5px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 }}>
            {PUNCH_COPY.trackerPointer} <a href="/tools/client-session-tracker/" className="font-semibold underline" style={{ color: F.amberText }}>{PUNCH_COPY.trackerLinkText}</a>
          </p>
        </div>
      </div>
    </ToolLayout>
  );
}
