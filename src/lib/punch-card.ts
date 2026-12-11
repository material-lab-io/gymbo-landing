// gm-c9g.10: pure layout for the session punch card (/tools/session-punch-card/).
// No React, no DOM: tests/punch-card.test.mjs imports this file directly (Node type stripping),
// so keep it to erasable TypeScript only.

export const PACK_MIN = 1;
export const PACK_MAX = 60;
/** Boxes at the end of the card marked "renew": the renewal flag is 3 or fewer left (gm-c9g.10 spec). */
export const RENEW_AT = 3;

/** Typed pack size -> whole number in [PACK_MIN, PACK_MAX]; anything unreadable is null. */
export function readPackSize(raw: string): number | null {
  const t = raw.trim();
  if (!/^\d{1,3}$/.test(t)) return null;
  const n = parseInt(t, 10);
  return n >= PACK_MIN && n <= PACK_MAX ? n : null;
}

/** Columns for n boxes: 5 up to 10, 6 up to 24, then 8, then 10, so rows stay short on an A4 card. */
export function columnsFor(n: number): number {
  if (n <= 10) return Math.min(5, Math.max(1, n));
  if (n <= 24) return 6;
  if (n <= 40) return 8;
  return 10;
}

export interface Box { n: number; col: number; row: number; renew: boolean }

/** Box n (1-based) with its grid cell; the last RENEW_AT boxes carry renew = true (all of them when n <= RENEW_AT). */
export function boxes(n: number): Box[] {
  const cols = columnsFor(n);
  return Array.from({ length: n }, (_, i) => ({ n: i + 1, col: i % cols, row: Math.floor(i / cols), renew: i >= n - RENEW_AT }));
}
