// gm-31d5 — the two bot signals POST /api/waitlist expects (functions/api/_waitlist_guard.js).
//   hp  a field no person sees or tabs to. A person leaves it empty; a script that fills every input fills it.
//   ft  milliseconds from the form appearing to the submit. A script posts in a few ms.
// The field is named hp_note with autocomplete="off" so a browser or password manager has nothing to autofill.
import { useRef } from "react";
import type { CSSProperties } from "react";

const OFFSCREEN: CSSProperties = { position: "absolute", left: "-10000px", top: "auto", width: 1, height: 1, overflow: "hidden" };

export function useFormGuard() {
  const shownAt = useRef(typeof performance !== "undefined" ? performance.now() : 0);
  const hp = useRef<HTMLInputElement>(null);
  return {
    // Spread into the JSON body.
    signals: () => ({
      hp: hp.current?.value ?? "",
      ft: Math.round((typeof performance !== "undefined" ? performance.now() : 0) - shownAt.current),
    }),
    field: (
      <div aria-hidden="true" style={OFFSCREEN}>
        <input ref={hp} type="text" name="hp_note" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
    ),
  };
}
