// gm-inh.5: pure logic for /tools/client-measurement-sheet/. No React, no DOM (storage is passed in): tests import
// this file directly (Node type stripping), so keep it to erasable TypeScript only.

export const MEASURES = ["weight", "chest", "waist", "hips", "arm", "thigh", "fat"] as const;
export type Measure = (typeof MEASURES)[number];
export const MAX_ROWS = 8;

export interface Row { date: string; values: Record<Measure, string> }
export interface Sheet { name: string; unit: "cm" | "inch"; rows: Row[] }

export const emptyRow = (): Row => ({ date: "", values: { weight: "", chest: "", waist: "", hips: "", arm: "", thigh: "", fat: "" } });

/** One typed figure. A comma is a decimal point here (72,5 = 72.5), not digit grouping. */
export function readFigure(raw: string): { value: number | null; valid: boolean } {
  const t = raw.trim();
  if (t === "") return { value: null, valid: true };
  if (!/^\d{1,3}([.,]\d{1,2})?$/.test(t)) return { value: null, valid: false };
  return { value: parseFloat(t.replace(",", ".")), valid: true };
}

export interface Point { date: string; value: number }
export interface Analysis {
  state: "empty" | "one" | "ok";   // by number of dated rows that hold a figure
  rows: { date: string; values: Record<Measure, number | null> }[]; // oldest first
  change: Record<Measure, number | null>;                           // latest minus first filled cell
  series: Record<Measure, Point[]>;
}

export function analyse(input: Row[]): Analysis {
  const rows = input
    .slice(0, MAX_ROWS)
    .map((r) => ({ date: r.date, values: Object.fromEntries(MEASURES.map((m) => [m, readFigure(r.values[m]).value])) as Record<Measure, number | null> }))
    .filter((r) => /^\d{4}-\d{2}-\d{2}$/.test(r.date) && MEASURES.some((m) => r.values[m] !== null))
    .sort((a, b) => a.date.localeCompare(b.date));
  const series = Object.fromEntries(MEASURES.map((m) => [m, rows.flatMap((r) => (r.values[m] === null ? [] : [{ date: r.date, value: r.values[m] as number }]))])) as Record<Measure, Point[]>;
  const change = Object.fromEntries(MEASURES.map((m) => {
    const s = series[m];
    return [m, s.length < 2 ? null : Math.round((s[s.length - 1].value - s[0].value) * 100) / 100];
  })) as Record<Measure, number | null>;
  return { state: rows.length === 0 ? "empty" : rows.length === 1 ? "one" : "ok", rows, change, series };
}

// Saving is opt-in (pm ruling 13 Dec): nothing is written unless the box is ticked, and unticking removes it.
export const STORE_KEY = "gymbo.measure-sheet.v1";
export interface Store { getItem(k: string): string | null; setItem(k: string, v: string): void; removeItem(k: string): void }

export function loadSheet(store: Store): Sheet | null {
  try {
    const s = JSON.parse(store.getItem(STORE_KEY) ?? "null") as Sheet | null;
    if (!s || !Array.isArray(s.rows)) return null;
    const text = (v: unknown) => (typeof v === "string" ? v : "");
    const rows = s.rows.slice(0, MAX_ROWS).map((r) => ({
      date: text(r?.date),
      values: Object.fromEntries(MEASURES.map((m) => [m, text(r?.values?.[m])])) as Record<Measure, string>,
    }));
    return { name: text(s.name), unit: s.unit === "inch" ? "inch" : "cm", rows };
  } catch {
    return null;
  }
}

/** Returns false when the browser refuses (private mode, full storage), so the page does not claim it saved. */
export function keepSheet(store: Store, keep: boolean, sheet: Sheet): boolean {
  try {
    if (keep) store.setItem(STORE_KEY, JSON.stringify(sheet));
    else store.removeItem(STORE_KEY);
    return true;
  } catch {
    return false;
  }
}
