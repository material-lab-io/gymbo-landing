// gm-inh.7.1: copy and gate for the email capture on tool and buyer pages.
//
// CONSENT_LINE belongs to the gymbo rig (DPDP, gy-12atzr, approved text gg-email-v1). Landing does not write
// privacy text. It stays null until Kaushik OKs the line (mail 1a269d75442d2736) and privacy addition B is
// live in the same deploy or before; EmailCapture renders nothing while it is null.
// The line is stored as the text before and after the words "Privacy policy" so the component can render
// those two words as a link to /privacy.
export const CAPTURE_LINE = "Get Gymbo updates and new free tools by email";
export const CAPTURE_BUTTON = "Subscribe";
export const CAPTURE_SUCCESS = "Done. We will email you Gymbo updates and tips.";
export const CONSENT_LINE: { before: string; after: string } | null = null;
export const CONSENT_VERSION = "gg-email-v1";

// Buyer pages that carry the capture (pm, 12 Dec). /pricing/ is left alone: its Start free CTA stays alone.
export const CAPTURE_BUYER_SLUGS = [
  "session-pack-tracker",
  "fee-reminders",
  "gym-fees-app",
  "attendance-app-for-trainers",
  "session-tracker",
  "trainer-crm",
  "client-management-app-for-trainers",
] as const;

// Build-time switch, off by default. Merging this code exposes nothing; the flag is turned on only once the
// approved consent line and privacy addition B are live.
export function captureEnabled(): boolean {
  const on = (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_EMAIL_CAPTURE === "1";
  return on && CONSENT_LINE !== null;
}
