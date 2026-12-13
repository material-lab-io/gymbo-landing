import { useEffect, useRef, useState, type SVGProps } from "react";

// Shared by the tools whose output is one SVG (punch card, measurement sheet, price card): a line of text that
// always fits, "Save as PDF" print CSS, and "Save as PNG". Moved out of PunchCardTool (gm-c9g.10) unchanged in
// behaviour; no raw colour lives here (computed Forge colours are copied onto each element for the PNG).

/** Print only the SVG with this id, on A4 portrait. */
export const printSvgCss = (id: string) => `
@media print {
  body *:not(:has(#${id})):not(#${id}):not(#${id} *) { display: none !important; }
  *:has(#${id}) { display: block !important; margin: 0 !important; padding: 0 !important; max-width: none !important; position: static !important; background: none !important; }
  #${id} { width: 100% !important; height: auto !important; }
  @page { size: A4 portrait; margin: 12mm; }
}`;

/**
 * One line of SVG text that never runs past maxWidth (qa gm-c9g.10.1, designer + pm gm-c9g.10.2): after each text change a
 * hidden copy of the line measures the text in the real font. With minFontSize set, the font steps down from
 * fontSize to minFontSize (letters keep their shape); if the text still does not fit at the floor, the longest
 * prefix + "…" that fits is shown. Never squeezed (no textLength). The result is keyed to its input, so a stale
 * fit never shows for new text; for one frame after a keystroke the raw text shows at full size, then the fit
 * lands (before any export click).
 * useEffect (not layout): renderToString prerender warns on useLayoutEffect.
 */
export function FitText({ children, minFontSize, maxWidth, ...rest }: SVGProps<SVGTextElement> & { children: string; minFontSize?: number; maxWidth: number }) {
  const ref = useRef<SVGTextElement>(null);
  const base = Number(rest.fontSize);
  const [fitted, setFitted] = useState<{ src: string; out: string; size: number }>({ src: children, out: children, size: base });
  useEffect(() => {
    const el = ref.current;
    if (!el?.parentNode) return;
    const probe = el.cloneNode(false) as SVGTextElement;
    probe.setAttribute("visibility", "hidden");
    el.parentNode.appendChild(probe);
    const fits = (t: string, size: number) => {
      probe.setAttribute("font-size", String(size));
      probe.textContent = t;
      return probe.getComputedTextLength() <= maxWidth;
    };
    const floor = Math.min(minFontSize ?? base, base);
    let size = base;
    while (size > floor && !fits(children, size)) size = Math.max(floor, size - 1);
    let out = children;
    if (!fits(children, size)) {
      let lo = 0, hi = children.length;
      while (lo < hi) { const mid = Math.ceil((lo + hi) / 2); if (fits(children.slice(0, mid).trimEnd() + "…", size)) lo = mid; else hi = mid - 1; }
      out = children.slice(0, lo).trimEnd() + "…";
    }
    probe.remove();
    setFitted({ src: children, out, size });
  }, [children, base, minFontSize, maxWidth]);
  const ready = fitted.src === children && fitted.size <= base;
  return <text ref={ref} data-fit-src={children} {...rest} fontSize={ready ? fitted.size : base}>{ready ? fitted.out : children}</text>;
}

/** Copy computed fill/stroke/font onto every node so the SVG renders the same as an <img> (no CSS vars there). */
function inlineSvg(svg: SVGSVGElement, fontCss: string): string {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  if (fontCss) {
    const st = document.createElementNS("http://www.w3.org/2000/svg", "style");
    st.textContent = fontCss;
    clone.insertBefore(st, clone.firstChild);
  }
  const src = svg.querySelectorAll("*"), dst = clone.querySelectorAll("*");
  const props = ["fill", "fill-opacity", "stroke", "stroke-width", "font-family", "font-size", "font-weight", "letter-spacing"];
  // dst has the injected <style> first when fonts are embedded: skip it so indexes line up.
  const shift = fontCss ? 1 : 0;
  src.forEach((el, i) => {
    const cs = getComputedStyle(el), d = dst[i + shift] as SVGElement;
    d.setAttribute("style", props.map((p) => `${p}:${cs.getPropertyValue(p)}`).join(";"));
  });
  const vb = svg.viewBox.baseVal;
  clone.setAttribute("width", String(vb.width));
  clone.setAttribute("height", String(vb.height));
  clone.removeAttribute("id");
  return new XMLSerializer().serializeToString(clone);
}

/**
 * The site's @font-face rules with each font file inlined as a data URL. An SVG drawn as an <img>
 * cannot load web fonts, so without this the PNG falls back to a system font (designer 14:1xZ).
 * Same-origin stylesheets only; any failure returns "" and the PNG keeps the fallback font.
 */
async function embeddedFontCss(): Promise<string> {
  try {
    const rules: CSSFontFaceRule[] = [];
    for (const sheet of Array.from(document.styleSheets)) {
      let list: CSSRuleList;
      try { list = sheet.cssRules; } catch { continue; }
      for (const r of Array.from(list)) if (r instanceof CSSFontFaceRule) rules.push(r);
    }
    const out: string[] = [];
    for (const r of rules) {
      const m = /url\(["']?([^"')]+)["']?\)/.exec(r.style.getPropertyValue("src"));
      if (!m) continue;
      const res = await fetch(new URL(m[1], r.parentStyleSheet?.href || location.href).href);
      if (!res.ok) continue;
      const buf = new Uint8Array(await res.arrayBuffer());
      let bin = "";
      for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
      const props = ["font-family", "font-weight", "font-style", "font-stretch"].map((p) => r.style.getPropertyValue(p) && `${p}:${r.style.getPropertyValue(p)}`).filter(Boolean).join(";");
      out.push(`@font-face{${props};src:url(data:font/woff2;base64,${btoa(bin)}) format("woff2")}`);
    }
    return out.join("\n");
  } catch { return ""; }
}

async function svgToPng(svg: SVGSVGElement): Promise<Blob> {
  const url = URL.createObjectURL(new Blob([inlineSvg(svg, await embeddedFontCss())], { type: "image/svg+xml;charset=utf-8" }));
  try {
    const img = new Image();
    await new Promise<void>((ok, bad) => { img.onload = () => ok(); img.onerror = () => bad(new Error("svg load")); img.src = url; });
    const vb = svg.viewBox.baseVal, scale = 2;
    const c = document.createElement("canvas");
    c.width = vb.width * scale; c.height = vb.height * scale;
    const ctx = c.getContext("2d")!;
    ctx.scale(scale, scale);
    // Opaque white page: transparent rounded corners show black in WhatsApp (designer 14:1xZ).
    ctx.fillStyle = getComputedStyle(svg).getPropertyValue("--g-color-neutral-light-0").trim() || "white";
    ctx.fillRect(0, 0, vb.width, vb.height);
    ctx.drawImage(img, 0, 0, vb.width, vb.height);
    return await new Promise<Blob>((ok, bad) => c.toBlob((b) => (b ? ok(b) : bad(new Error("png"))), "image/png"));
  } finally { URL.revokeObjectURL(url); }
}

/** A safe file name from what the trainer typed: "punch-card-aman-shah.png". */
export const pngName = (prefix: string, who: string) => `${prefix}-${(who.trim() || "client").replace(/[^\w-]+/g, "-").toLowerCase()}.png`;

/** Shares the PNG where the phone supports file sharing, else downloads it. "" = the trainer closed the share sheet. */
export async function saveSvgAsPng(svg: SVGSVGElement, name: string): Promise<"shared" | "saved" | "failed" | ""> {
  try {
    const blob = await svgToPng(svg);
    const file = new File([blob], name, { type: "image/png" });
    if (navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] });
      return "shared";
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name; a.click();
    window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    return "saved";
  } catch (e) {
    return (e as Error).name === "AbortError" ? "" : "failed";
  }
}
