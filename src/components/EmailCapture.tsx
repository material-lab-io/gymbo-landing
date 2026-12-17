import { useId, useRef, useState } from "react";
import { useFormGuard } from "../lib/useFormGuard";
import { F, SANS, ctaVisual } from "../forge-ui";
import { looksLikeEmail, normalizeEmail } from "../lib/emailShape.mjs";
import { getAttributionSource } from "../lib/attribution";
import { CAPTURE_BUTTON, CAPTURE_LINE, CAPTURE_SUCCESS, CONSENT_LINE, CONSENT_VERSION, captureEnabled } from "../content/capture";

// gm-inh.7.1: one email field + one button under the main CTA on tool and buyer pages.
//
// COUNT CONTRACT (growth kpi reads this on all 3 sites): Umami event `subscribe_ok` fires ONLY after the
// server answers {ok:true}, never on click, with data {site, form}. No email or other personal data in the
// event. Like the waitlist count it counts ACCEPTED submits: /api/waitlist keeps the anti-oracle sameness
// (a known address looks like a new one), and the store's row count is the weekly cross-check.
// Posts to POST /api/waitlist with {email, page, consent_version, source} (gymbo coach's contract).
// No checkbox, nothing pre-ticked: pressing Subscribe is the consent act the approved line describes.

type Status = "idle" | "sending" | "ok" | "bad_email" | "failed";

function track(event: string, data: Record<string, string>) {
  if (typeof window !== "undefined" && (window as any).umami) (window as any).umami.track(event, data);
}

export function EmailCapture({ form, dark = false }: { form: string; dark?: boolean }) {
  // Secondary (outline) button from the vendored Forge tokens, so Start free stays the one filled button (gm-inh.7.1.2).
  const sub = ctaVisual("secondary", { dark });
  const id = useId();
  const [status, setStatus] = useState<Status>("idle");
  const [email, setEmail] = useState("");
  const inflight = useRef(false);
  const guard = useFormGuard(); // gm-31d5: hidden field + fill time for /api/waitlist
  if (!captureEnabled()) return null;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (inflight.current || status === "ok") return; // double submit
    const clean = normalizeEmail(email);
    if (!looksLikeEmail(clean)) {
      setStatus("bad_email");
      return;
    }
    inflight.current = true;
    setStatus("sending");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: clean,
          page: location.pathname,
          form,
          consent_version: CONSENT_VERSION,
          source: getAttributionSource(),
          ...guard.signals(),
        }),
      });
      const body = await res.json().catch(() => null);
      if (res.ok && body && body.ok === true) {
        setStatus("ok");
        track("subscribe_ok", { site: "getgymbo", form });
      } else {
        setStatus("failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      inflight.current = false;
    }
  }

  const inputId = `${id}-email`;
  const msgId = `${id}-msg`;
  return (
    <section aria-label={CAPTURE_LINE} className="mt-10 max-w-[520px]">
      {status === "ok" ? (
        <p role="status" className="text-[15px] font-semibold" style={{ color: F.ink, fontFamily: SANS }}>
          {CAPTURE_SUCCESS}
        </p>
      ) : (
        <form onSubmit={submit} noValidate>
          {guard.field}
          <label htmlFor={inputId} className="block text-[15px] font-bold" style={{ color: F.ink, fontFamily: SANS }}>
            {CAPTURE_LINE}
          </label>
          <div className="mt-3 flex flex-col sm:flex-row gap-3">
            <input
              id={inputId}
              type="email"
              placeholder="name@example.com"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(ev) => setEmail(ev.target.value)}
              aria-invalid={status === "bad_email"}
              aria-describedby={`${msgId} ${id}-consent`}
              className="w-full rounded-xl px-4 h-12 text-[15px] outline-none placeholder:text-[var(--g-text-placeholder)] gy-focus-ring-light focus-visible:ring-2"
              style={{ background: "var(--g-color-neutral-light-0)", border: "1px solid var(--g-color-grey-icon-muted-light)", color: F.ink, fontFamily: SANS }}
            />
            <button
              type="submit"
              disabled={status === "sending"}
              className={`${sub.className} shrink-0 disabled:opacity-50 disabled:cursor-not-allowed`}
              style={sub.style}
            >
              {CAPTURE_BUTTON}
            </button>
          </div>
          <p id={`${id}-consent`} className="mt-3 text-[12.5px]" style={{ color: F.inkLabel, fontFamily: SANS, lineHeight: 1.5 }}>
            {CONSENT_LINE && (
              <>
                {CONSENT_LINE.before}
                <a href="/privacy/" className="underline font-semibold" style={{ color: F.ink }}>Privacy policy</a>
                {CONSENT_LINE.after}
              </>
            )}
          </p>
          <p id={msgId} role="alert" className="mt-2 text-[13px] min-h-[1em]" style={{ color: F.ink, fontFamily: SANS }}>
            {status === "bad_email" && "Check the address. It should look like name@example.com."}
            {status === "failed" && "That did not go through. Try again in a minute."}
          </p>
        </form>
      )}
    </section>
  );
}
