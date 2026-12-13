import { useEffect, useRef, useState } from "react";
import { Printer, ImageDown } from "lucide-react";
import { F, SANS, SERIF } from "../../forge-ui";
import { PUNCH_TOOL, PUNCH_COPY, PUNCH_STEPS } from "../../content/tools/tools";
import { ToolLayout, Field, Card, ActionButton, fieldClass, fieldStyle, inr, shortDate, todayIso, readAmount } from "./ToolLayout";
import { FitText, printSvgCss, saveSvgAsPng, pngName } from "./svg-export";
import { AMOUNT_HINT } from "../../lib/tool-money";
import { readPackSize, columnsFor, boxes, PACK_MIN, PACK_MAX, RENEW_AT } from "../../lib/punch-card";

// gm-c9g.10: client-side session punch card. No storage, no fetch: the card is one SVG.
// "Save as PDF" is window.print() (prints #punch-card only, A4). "Save as PNG" draws the same SVG
// to a canvas (computed Forge colours copied onto each element, so no raw colour lives in this file)
// and shares the PNG where the phone supports file sharing, else downloads it.

const PRINT_CSS = printSvgCss("punch-card");

const W = 1000, PAD = 56, GAP = 14, HEAD = 300, FOOT = 120, TEXT_W = W - 2 * PAD;
const ink = { fill: "var(--c-ink)" } as const;
const muted = { fill: "var(--c-ink-label)" } as const;

function CardSvg({ trainer, client, size, price, start, expiry }: { trainer: string; client: string; size: number; price: number; start: string; expiry: string }) {
  const cols = columnsFor(size);
  const box = Math.min(140, (W - 2 * PAD - (cols - 1) * GAP) / cols);
  const gridW = cols * box + (cols - 1) * GAP;
  const x0 = (W - gridW) / 2;
  const rows = Math.ceil(size / cols);
  const H = HEAD + rows * box + (rows - 1) * GAP + FOOT;
  const line1 = [`${size} ${size === 1 ? "session" : "sessions"}`, price > 0 ? inr(price) : ""].filter(Boolean).join("  ·  ");
  const line2 = [start ? `From ${shortDate(start)}` : "", expiry ? `Valid till ${shortDate(expiry)}` : ""].filter(Boolean).join("  ·  ");
  return (
    <svg id="punch-card" role="img" aria-label={`Punch card for ${client || "client"}: ${[line1, line2].filter(Boolean).join(", ")}`} viewBox={`0 0 ${W} ${H}`} width="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", fontFamily: SANS }}>
      <rect x="1" y="1" width={W - 2} height={H - 2} rx="28" style={{ fill: "var(--g-color-neutral-light-0)", stroke: "var(--c-line)", strokeWidth: 2 }} />
      <rect x="1" y="1" width={W - 2} height="14" rx="7" style={{ fill: "var(--g-color-brand-marigold-500)" }} />
      <FitText maxWidth={TEXT_W} x={PAD} y="82" fontSize="26" fontWeight="700" style={{ ...muted, letterSpacing: "0.12em" }}>{(trainer.trim() || PUNCH_COPY.cardTitle).toUpperCase()}</FitText>
      <FitText maxWidth={TEXT_W} x={PAD} y="150" fontSize="54" minFontSize={44} fontWeight="900" style={{ ...ink, fontFamily: SERIF }}>{client.trim() || PUNCH_COPY.clientPlaceholder}</FitText>
      <FitText maxWidth={TEXT_W} x={PAD} y="210" fontSize="32" style={ink}>{line1}</FitText>
      {line2 && <FitText maxWidth={TEXT_W} x={PAD} y="256" fontSize="32" style={ink}>{line2}</FitText>}
      {boxes(size).map((b) => {
        const x = x0 + b.col * (box + GAP), y = HEAD + b.row * (box + GAP);
        return (
          <g key={b.n}>
            <rect x={x} y={y} width={box} height={box} rx="16" style={{ fill: b.renew ? "var(--g-color-brand-marigold-500)" : "var(--g-color-neutral-light-0)", fillOpacity: b.renew ? 0.18 : 1, stroke: b.renew ? "var(--c-brand-text)" : "var(--g-color-grey-icon-muted-light)", strokeWidth: 2.5 }} />
            <text x={x + 14} y={y + 34} fontSize={Math.max(18, box * 0.2)} fontWeight="700" style={b.renew ? { fill: "var(--c-brand-text)" } : muted}>{b.n}</text>
          </g>
        );
      })}
      <FitText maxWidth={TEXT_W} x={PAD} y={H - 50} fontSize="30" fontWeight="700" style={{ fill: "var(--c-brand-text)" }}>{PUNCH_COPY.renewLine(Math.min(RENEW_AT, size))}</FitText>
    </svg>
  );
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
    const how = await saveSvgAsPng(svg, pngName("punch-card", client));
    if (how) setStatus(how === "shared" ? PUNCH_COPY.sharedStatus : how === "saved" ? PUNCH_COPY.savedStatus : PUNCH_COPY.failedStatus);
  };

  return (
    <ToolLayout tool={PUNCH_TOOL} gymboLine={PUNCH_COPY.gymboLine}>
      <style>{PRINT_CSS}</style>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start">
        <Card>
          <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} autoComplete="off">
            <Field id="pc-client" label="Client name"><input id="pc-client" maxLength={80} className={fieldClass} style={fieldStyle} value={client} onChange={(e) => setClient(e.target.value)} placeholder="Aman Shah" /></Field>
            <div className="grid grid-cols-2 gap-4">
              <Field id="pc-size" label="Sessions in pack" hint={n === null ? `Type a whole number from ${PACK_MIN} to ${PACK_MAX}.` : undefined}><input id="pc-size" inputMode="numeric" aria-invalid={n === null} aria-describedby={n === null ? "pc-size-hint" : undefined} className={fieldClass} style={fieldStyle} value={size} onChange={(e) => setSize(e.target.value)} /></Field>
              <Field id="pc-price" label="Pack price ₹ (optional)" hint={amt.valid ? undefined : AMOUNT_HINT}><input id="pc-price" inputMode="decimal" aria-invalid={!amt.valid} aria-describedby={amt.valid ? undefined : "pc-price-hint"} className={fieldClass} style={fieldStyle} value={price} onChange={(e) => setPrice(e.target.value)} /></Field>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field id="pc-start" label="Start date"><input id="pc-start" type="date" className={fieldClass} style={fieldStyle} value={start} onChange={(e) => setStart(e.target.value)} /></Field>
              <Field id="pc-expiry" label="Valid till (optional)"><input id="pc-expiry" type="date" className={fieldClass} style={fieldStyle} value={expiry} onChange={(e) => setExpiry(e.target.value)} /></Field>
            </div>
            <Field id="pc-trainer" label="Your name or studio (optional)"><input id="pc-trainer" maxLength={80} className={fieldClass} style={fieldStyle} value={trainer} onChange={(e) => setTrainer(e.target.value)} placeholder="Riya Fitness" /></Field>
          </form>
        </Card>

        <div className="flex flex-col gap-4 lg:sticky lg:top-6">
          <div ref={cardRef}><CardSvg trainer={trainer} client={client} size={shown} price={amt.value} start={start} expiry={expiry} /></div>
          <div className="flex flex-wrap items-center gap-3">
            <ActionButton onClick={() => window.print()} disabled={n === null}><Printer size={18} aria-hidden /> Save as PDF</ActionButton>
            <ActionButton onClick={saveImage} ariaLive disabled={n === null}><ImageDown size={18} aria-hidden /> Save as PNG</ActionButton>
          </div>
          <p role="status" className="text-[13px] min-h-[1.2em]" style={{ color: F.inkLabel, fontFamily: SANS }}>{status || PUNCH_COPY.privacyLine}</p>
          <p className="text-[14.5px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 }}>
            {PUNCH_COPY.trackerPointer} <a href="/tools/client-session-tracker/" className="font-semibold underline" style={{ color: F.amberText }}>{PUNCH_COPY.trackerLinkText}</a>
          </p>
        </div>
      </div>

      <section aria-labelledby="punch-steps" className="mt-12 max-w-[680px]">
        <h2 id="punch-steps" className="text-[clamp(22px,3vw,30px)] font-black" style={{ fontFamily: SERIF, letterSpacing: "-0.02em", color: F.ink }}>How to use it</h2>
        <ol className="mt-5 flex flex-col gap-3 list-decimal pl-5 text-[15.5px]" style={{ color: F.inkMuted, fontFamily: SANS, lineHeight: 1.6 }}>
          {PUNCH_STEPS.map((st) => <li key={st.lead}><strong style={{ color: F.ink }}>{st.lead}</strong> {st.rest}</li>)}
        </ol>
      </section>
    </ToolLayout>
  );
}
