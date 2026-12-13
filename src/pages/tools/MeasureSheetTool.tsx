import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Plus, Trash2, Printer, ImageDown } from "lucide-react";
import { F, SANS, SERIF } from "../../forge-ui";
import { MEASURE_TOOL, MEASURE_COPY as C, PUNCH_COPY } from "../../content/tools/tools";
import { ToolLayout, Field, Card, ActionButton, fieldClass, fieldStyle, shortDate, todayIso } from "./ToolLayout";
import { FitText, printSvgCss, saveSvgAsPng, pngName } from "./svg-export";
import { analyse, emptyRow, keepSheet, loadSheet, readFigure, MEASURES, MAX_ROWS, type Analysis, type Measure, type Row, type Sheet } from "../../lib/measure-sheet";

// gm-inh.5: client measurement + progress sheet. Entries live in React state; they reach localStorage only when
// the trainer ticks "Save on this phone" (pm ruling 13 Dec), and nothing typed here is ever sent. The sheet is one SVG.

// On a phone the preview scrolls sideways at a readable size; print and PNG use the whole sheet.
const PRINT_CSS = printSvgCss("measure-sheet") + `
@media print { .ms-scroll { overflow: visible !important; } .ms-cue { display: none !important; } #measure-sheet { min-width: 0 !important; } }`;
const W = 1000, PAD = 40, DATE_W = 150, COL_W = (W - 2 * PAD - DATE_W) / MEASURES.length, ROW_H = 46;
const ink = { fill: "var(--c-ink)" } as const;
const muted = { fill: "var(--c-ink-label)" } as const;
const rule = { stroke: "var(--c-line)", strokeWidth: 2 } as const;

const unitOf = (m: Measure, unit: Sheet["unit"]) => (m === "weight" ? "kg" : m === "fat" ? "%" : unit);
const titleOf = (m: Measure) => (m === "fat" ? "Body fat" : C.columns[m]);
const signed = (n: number) => (n > 0 ? `+${n}` : String(n));

function Chart({ a, measure, unit, top }: { a: Analysis; measure: Measure; unit: Sheet["unit"]; top: number }) {
  const pts = a.series[measure];
  const left = PAD + 20, right = W - PAD - 20, up = top + 80, down = top + 300;
  const values = pts.map((p) => p.value);
  const min = Math.min(...values), max = Math.max(...values), span = max - min || 1;
  const t0 = Date.parse(pts[0].date), tSpan = Date.parse(pts[pts.length - 1].date) - t0 || 1;
  const x = (d: string) => left + ((Date.parse(d) - t0) / tSpan) * (right - left);
  const y = (v: number) => (max === min ? (up + down) / 2 : down - ((v - min) / span) * (down - up));
  const ends = [0, pts.length - 1];
  return (
    <g data-testid="measure-chart">
      <text x={PAD} y={top + 30} fontSize="28" fontWeight="900" style={{ ...ink, fontFamily: SERIF }}>{`${C.chartHeading(titleOf(measure))} (${unitOf(measure, unit)})`}</text>
      <line x1={PAD} x2={W - PAD} y1={down + 16} y2={down + 16} style={rule} />
      <polyline points={pts.map((p) => `${x(p.date)},${y(p.value)}`).join(" ")} style={{ fill: "none", stroke: "var(--c-brand-text)", strokeWidth: 3 }} />
      {pts.map((p, i) => (
        <g key={p.date + i}>
          <circle cx={x(p.date)} cy={y(p.value)} r="7" style={{ fill: "var(--c-brand-text)", stroke: "var(--g-color-neutral-light-0)", strokeWidth: 2 }}><title>{`${shortDate(p.date)}: ${p.value}`}</title></circle>
          {ends.includes(i) && (
            <>
              <text x={x(p.date)} y={y(p.value) - 18} fontSize="22" fontWeight="700" textAnchor={i === 0 ? "start" : "end"} style={ink}>{p.value}</text>
              <text x={x(p.date)} y={down + 46} fontSize="20" textAnchor={i === 0 ? "start" : "end"} style={muted}>{shortDate(p.date)}</text>
            </>
          )}
        </g>
      ))}
    </g>
  );
}

function SheetSvg({ a, name, unit, measure }: { a: Analysis; name: string; unit: Sheet["unit"]; measure: Measure | null }) {
  const heading = name.trim() ? `${C.heading}: ${name.trim()}` : C.heading;
  const headTop = 140, bodyTop = headTop + 76;
  const tableEnd = bodyTop + (a.rows.length + (a.state === "ok" ? 1 : 0)) * ROW_H;
  const H = tableEnd + (measure ? 390 : 30);
  const col = (i: number) => PAD + DATE_W + i * COL_W + COL_W - 8;
  const last = a.rows[a.rows.length - 1];
  const summary = [heading, last && shortDate(last.date)].filter(Boolean).join(", ");
  return (
    <svg id="measure-sheet" role="img" aria-label={summary} viewBox={`0 0 ${W} ${H}`} width="100%" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", fontFamily: SANS, minWidth: 640 }}>
      <rect x="1" y="1" width={W - 2} height={H - 2} rx="28" style={{ fill: "var(--g-color-neutral-light-0)", stroke: "var(--c-line)", strokeWidth: 2 }} />
      <rect x="1" y="1" width={W - 2} height="14" rx="7" style={{ fill: "var(--g-color-brand-marigold-500)" }} />
      <FitText maxWidth={W - 2 * PAD} x={PAD} y="90" fontSize="44" minFontSize={32} fontWeight="900" style={{ ...ink, fontFamily: SERIF }}>{heading}</FitText>
      <text x={PAD} y={headTop + 26} fontSize="20" fontWeight="700" style={muted}>{C.date}</text>
      {MEASURES.map((m, i) => (
        <g key={m}>
          <text x={col(i)} y={headTop + 26} fontSize="20" fontWeight="700" textAnchor="end" style={muted}>{titleOf(m)}</text>
          <text x={col(i)} y={headTop + 52} fontSize="18" textAnchor="end" style={muted}>{unitOf(m, unit)}</text>
        </g>
      ))}
      <line x1={PAD} x2={W - PAD} y1={bodyTop - 8} y2={bodyTop - 8} style={rule} />
      {a.rows.map((r, n) => (
        <g key={r.date + n}>
          <text x={PAD} y={bodyTop + n * ROW_H + 30} fontSize="21" style={ink}>{shortDate(r.date)}</text>
          {MEASURES.map((m, i) => <text key={m} x={col(i)} y={bodyTop + n * ROW_H + 30} fontSize="23" textAnchor="end" style={ink}>{r.values[m] ?? ""}</text>)}
        </g>
      ))}
      {a.state === "ok" && (
        <g data-testid="measure-change">
          <line x1={PAD} x2={W - PAD} y1={tableEnd - ROW_H + 2} y2={tableEnd - ROW_H + 2} style={rule} />
          <text x={PAD} y={tableEnd - ROW_H + 34} fontSize="22" fontWeight="700" style={ink}>{C.change}</text>
          {MEASURES.map((m, i) => <text key={m} x={col(i)} y={tableEnd - ROW_H + 34} fontSize="23" fontWeight="700" textAnchor="end" style={{ fill: "var(--c-brand-text)" }}>{a.change[m] === null ? "" : signed(a.change[m] as number)}</text>)}
        </g>
      )}
      {measure && <Chart a={a} measure={measure} unit={unit} top={tableEnd + 24} />}
    </svg>
  );
}

/**
 * The sheet preview, at a readable size on a phone, with a cue that it scrolls (designer gy-sxgnau). The guide
 * tables' background shade cannot be used here: the sheet is opaque and would paint over it, so the shade lies on top.
 */
function ScrollCue({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState({ left: false, right: false });
  const check = () => {
    const el = ref.current;
    if (!el) return;
    const next = { left: el.scrollLeft > 1, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 1 };
    setMore((m) => (m.left === next.left && m.right === next.right ? m : next));
  };
  useEffect(() => {
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);
  const shade = (side: "left" | "right") => (
    <div data-testid={`sheet-cue-${side}`} aria-hidden className="ms-cue pointer-events-none absolute inset-y-0 w-7" style={{ [side]: 0, background: `linear-gradient(to ${side}, transparent, rgba(26,26,26,.2))` }} />
  );
  return (
    <div>
      <div className="relative">
        <div ref={ref} onScroll={check} className="ms-scroll overflow-x-auto rounded-2xl gy-focus-ring-light focus-visible:outline-none focus-visible:ring-2" tabIndex={0} role="region" aria-label={C.heading}>{children}</div>
        {more.left && shade("left")}
        {more.right && shade("right")}
      </div>
      {(more.left || more.right) && <p className="ms-cue mt-2 text-[13px]" style={{ color: F.inkLabel, fontFamily: SANS }}>{C.swipe}</p>}
    </div>
  );
}

export function MeasureSheetTool() {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState<Sheet["unit"]>("cm");
  const [rows, setRows] = useState<(Row & { id: number })[]>([{ id: 1, ...emptyRow() }]);
  const [keep, setKeep] = useState(false);
  const [picked, setPicked] = useState<Measure>("waist");
  const [status, setStatus] = useState("");
  const [loaded, setLoaded] = useState(false);
  const nextId = useRef(2);
  const sheetRef = useRef<HTMLDivElement>(null);

  // After mount only (prerender has no storage and no "today").
  useEffect(() => {
    let saved: Sheet | null = null;
    try { saved = loadSheet(window.localStorage); } catch { /* storage blocked */ }
    if (saved) {
      setName(saved.name); setUnit(saved.unit); setKeep(true);
      if (saved.rows.length) { setRows(saved.rows.map((r, i) => ({ id: i + 1, ...r }))); nextId.current = saved.rows.length + 1; }
    } else {
      setRows((rs) => rs.map((r, i) => (i === 0 && !r.date ? { ...r, date: todayIso() } : r)));
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded || !keep) return;
    try {
      // A refused write unticks the box, so the page never claims it saved.
      if (!keepSheet(window.localStorage, true, { name, unit, rows: rows.map(({ date, values }) => ({ date, values })) })) setKeep(false);
    } catch { setKeep(false); }
  }, [loaded, keep, name, unit, rows]);

  const forget = () => {
    setKeep(false);
    try { keepSheet(window.localStorage, false, { name, unit, rows: [] }); } catch { /* storage blocked: nothing was saved */ }
  };

  const a = useMemo(() => analyse(rows), [rows]);
  const hasLine = (m: Measure) => a.series[m].length >= 2;
  const measure = a.state !== "ok" ? null : hasLine(picked) ? picked : MEASURES.find(hasLine) ?? null;

  const setValue = (id: number, m: Measure, v: string) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, values: { ...r.values, [m]: v } } : r)));
  const setDate = (id: number, date: string) => setRows((rs) => rs.map((r) => (r.id === id ? { ...r, date } : r)));
  const addRow = () => { const id = nextId.current++; setRows((rs) => (rs.length < MAX_ROWS ? [...rs, { id, ...emptyRow(), date: todayIso() }] : rs)); };
  const dropRow = (id: number) => setRows((rs) => (rs.length > 1 ? rs.filter((r) => r.id !== id) : rs));

  const saved = () => { if (typeof window !== "undefined" && (window as any).umami) (window as any).umami.track("measure_sheet_save", { site: "getgymbo", tool: MEASURE_TOOL.slug }); };
  const print = () => { saved(); window.print(); };
  const saveImage = async () => {
    const svg = sheetRef.current?.querySelector("svg");
    if (!svg) return;
    saved();
    const how = await saveSvgAsPng(svg, pngName("progress-sheet", name));
    if (how) setStatus(how === "shared" ? C.sharedStatus : how === "saved" ? C.savedStatus : PUNCH_COPY.failedStatus);
  };

  const small = { color: F.inkLabel, fontFamily: SANS } as const;

  return (
    <ToolLayout tool={MEASURE_TOOL} gymboLine={C.gymboLine}>
      <style>{PRINT_CSS}</style>
      <Card>
        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()} autoComplete="off">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="ms-name" label={C.name}><input id="ms-name" maxLength={80} className={fieldClass} style={fieldStyle} value={name} onChange={(e) => setName(e.target.value)} /></Field>
            <fieldset className="flex flex-col gap-1.5">
              <legend className="text-[13px] font-semibold mb-1.5" style={{ color: F.ink, fontFamily: SANS }}>{C.unit}</legend>
              <div className="flex gap-5">
                {(["cm", "inch"] as const).map((u) => (
                  <label key={u} className="inline-flex items-center gap-2 min-h-12 text-[15px]" style={{ color: F.ink, fontFamily: SANS }}>
                    <input type="radio" name="ms-unit" className="w-5 h-5" checked={unit === u} onChange={() => setUnit(u)} /> {u}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          {rows.map((r, n) => (
            <fieldset key={r.id} data-testid="measure-row" className="pt-4" style={{ borderTop: "1px solid var(--c-line)" }}>
              <legend className="sr-only">{`${C.date} ${n + 1}`}</legend>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 items-end">
                <div className="col-span-2 sm:col-span-1"><Field id={`ms-${r.id}-date`} label={C.date}><input id={`ms-${r.id}-date`} type="date" className={fieldClass} style={{ ...fieldStyle, paddingInline: 10 }} value={r.date} onChange={(e) => setDate(r.id, e.target.value)} /></Field></div>
                {MEASURES.map((m) => {
                  const id = `ms-${r.id}-${m}`, bad = !readFigure(r.values[m]).valid;
                  const label = m === "fat" ? C.fatField : `${C.columns[m]} (${unitOf(m, unit)})`;
                  return (
                    <Field key={m} id={id} label={label} hint={bad ? C.badFigure : undefined}>
                      <input id={id} inputMode="decimal" aria-invalid={bad} aria-describedby={bad ? `${id}-hint` : undefined} className={fieldClass} style={{ ...fieldStyle, paddingInline: 10 }} value={r.values[m]} onChange={(e) => setValue(r.id, m, e.target.value)} />
                    </Field>
                  );
                })}
              </div>
              {rows.length > 1 && (
                <button type="button" onClick={() => dropRow(r.id)} aria-label={`Remove date ${n + 1}`} className="mt-2 grid place-items-center h-11 w-11 rounded-xl gy-focus-ring-light focus-visible:outline-none focus-visible:ring-2" style={{ color: F.inkMuted }}>
                  <Trash2 size={18} />
                </button>
              )}
            </fieldset>
          ))}
          <button type="button" onClick={addRow} disabled={rows.length >= MAX_ROWS} className="self-start inline-flex items-center gap-1.5 min-h-11 text-[14px] font-semibold gy-focus-ring-light focus-visible:outline-none focus-visible:ring-2 rounded-lg disabled:opacity-40" style={{ color: F.amberText, fontFamily: SANS }}>
            <Plus size={16} /> {C.addDate}
          </button>
          <p className="text-[13px]" style={small}>{C.tableNote}</p>

          <div className="pt-4 flex flex-col gap-1.5" style={{ borderTop: "1px solid var(--c-line)" }}>
            <label className="inline-flex items-center gap-3 min-h-11 text-[15px] font-semibold" style={{ color: F.ink, fontFamily: SANS }}>
              <input type="checkbox" className="w-5 h-5" checked={keep} onChange={(e) => (e.target.checked ? setKeep(true) : forget())} aria-describedby="ms-keep-line" /> {C.keep}
            </label>
            <p id="ms-keep-line" className="text-[13px]" style={small}>{C.keepLine}</p>
            <button type="button" onClick={forget} disabled={!keep} className="self-start min-h-11 text-[14px] font-semibold underline gy-focus-ring-light focus-visible:outline-none focus-visible:ring-2 rounded-lg disabled:opacity-40" style={{ color: F.amberText, fontFamily: SANS }}>{C.clear}</button>
          </div>
        </form>
      </Card>

      <div className="mt-6 flex flex-col gap-4 max-w-[720px]">
        {a.state === "empty" ? (
          <p data-testid="measure-empty" className="text-[15px]" style={{ color: F.inkMuted, fontFamily: SANS }}>{C.empty}</p>
        ) : (
          <>
            {a.state === "one" && <p className="text-[15px]" style={{ color: F.inkMuted, fontFamily: SANS }}>{C.oneEntry}</p>}
            {measure && (
              <Field id="ms-chart" label={C.chartPicker}>
                <select id="ms-chart" className={fieldClass} style={fieldStyle} value={measure} onChange={(e) => setPicked(e.target.value as Measure)}>
                  {MEASURES.filter(hasLine).map((m) => <option key={m} value={m}>{titleOf(m)}</option>)}
                </select>
              </Field>
            )}
            <div ref={sheetRef}><ScrollCue><SheetSvg a={a} name={name} unit={unit} measure={measure} /></ScrollCue></div>
          </>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <ActionButton onClick={print} disabled={a.state === "empty"}><Printer size={18} aria-hidden /> Save as PDF</ActionButton>
          <ActionButton onClick={saveImage} ariaLive disabled={a.state === "empty"}><ImageDown size={18} aria-hidden /> Save as PNG</ActionButton>
        </div>
        <p role="status" className="text-[13px] min-h-[1.2em]" style={small}>{status || C.privacyLine}</p>
      </div>
    </ToolLayout>
  );
}
