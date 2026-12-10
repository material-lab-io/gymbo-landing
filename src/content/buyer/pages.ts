// gm-cz1.13 batch 1: buyer-search pages at the site root (/pricing/, /session-pack-tracker/,
// /fee-reminders/). Copy: gymbo_gtm pm growth/pages-batch1 (gm-cz1.3), with the 10 Dec truth
// fixes on the bead (iPhone app live, approved Free line, WhatsApp reminder templates line,
// renewal trigger "3 or fewer classes"). Rendered by ArticlePage; served <title>/<meta> and the
// FAQPage JSON-LD live in each page's static <slug>/index.html (check-jsonld-sync keeps them equal).
// No trial line on these pages (pm ruling 8 Dec 12:5xZ, until gy-d3ovrn (c) closes).
import type { Post } from "../blog/posts";
import {
  PRICE_FREE_INR,
  PRICE_MONTHLY_INR,
  PRICE_ANNUAL_INR_DISPLAY,
  PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR,
  ANNUAL_SAVINGS_PERCENT,
  PRICING_FREE_LINE,
  PRICING_PAYMENT_LINE,
  NO_PAYMENT_LINE,
  RUNS_IN_BROWSER_LINE,
  IPHONE_LIVE_LINE,
  ANDROID_SOON_LINE,
} from "../../lib/trialAccess";

const PRO_PRICE_SENTENCE = `Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year`;

const pricing: Post = {
  slug: "pricing",
  title: "Gymbo pricing for personal trainers",
  dek: `Start free. ${PRO_PRICE_SENTENCE}, including GST.`,
  date: "2026-12-10",
  metaTitle: `Gymbo pricing for personal trainers: Free, ₹${PRICE_MONTHLY_INR}/month, ₹${PRICE_ANNUAL_INR_DISPLAY}/year`,
  metaDescription: `Start free, no payment needed. ${PRO_PRICE_SENTENCE}, GST included.`,
  faq: [
    { q: "Is Gymbo free?", a: "Yes, to start. On Free you see your records and export them. Punching classes and recording payments need Pro." },
    { q: "Is GST extra?", a: "No. Prices include GST." },
    { q: "Do my clients pay or download anything?", a: "They download nothing: you punch the class and your clients just train." },
  ],
  bodyMd: `| Plan | Price | What to know |
|---|---|---|
| Free | ₹${PRICE_FREE_INR} | ${PRICING_FREE_LINE} |
| Pro monthly | ₹${PRICE_MONTHLY_INR} a month | Pay month by month. |
| Pro yearly | ₹${PRICE_ANNUAL_INR_DISPLAY} a year | Works out to ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month. Save ${ANNUAL_SAVINGS_PERCENT}%. |

Pro adds: add clients, punch classes, record payments, class packs, workouts, your brand.

${NO_PAYMENT_LINE} ${PRICING_PAYMENT_LINE}

${RUNS_IN_BROWSER_LINE} ${IPHONE_LIVE_LINE} ${ANDROID_SOON_LINE}`,
};

const sessionPackTracker: Post = {
  slug: "session-pack-tracker",
  title: "Session pack tracker for personal trainers",
  dek: "Gymbo shows how many classes each client has left: punch a class and the balance updates.",
  date: "2026-12-10",
  metaTitle: "Session pack tracker for personal trainers | Gymbo",
  metaDescription: "Punch each class and see how many each client has left. Runs in your browser. Start free, no payment needed.",
  faq: [
    { q: "Do my clients need an app?", a: "No: you punch the class and your clients just train." },
    { q: "Can I show a client their record?", a: "Yes. Export it as a PDF or CSV file and send it to them." },
    { q: "Can I add my existing clients?", a: "On Android Chrome, add them from your contacts. On iPhone, add them by hand." },
    { q: "What does it cost?", a: `Free to start. ${PRO_PRICE_SENTENCE}.` },
  ],
  bodyMd: `## How it works

1. Add your clients, set what each pays, then your class packs and hours.
2. Punch each class after you coach it.
3. See what each client has left and who owes you. Clients with 3 or fewer classes left are due to renew.

Punching classes is part of Pro.

Record cash and UPI payments in one place. Export a client's attendance and payment records as a PDF or CSV file.`,
};

const feeReminders: Post = {
  slug: "fee-reminders",
  title: "Fee reminders for personal trainers",
  dek: "Gymbo shows who owes you. You send the client their statement yourself: Gymbo does not message your clients.",
  date: "2026-12-10",
  metaTitle: "Fee reminders for personal trainers: see who owes you | Gymbo",
  metaDescription: "Gymbo shows who owes you and gives you a PDF statement to send. You send it yourself. Gymbo does not message your clients.",
  faq: [
    { q: "Does Gymbo send reminders automatically?", a: "No. You decide when to ask and you send the message." },
    { q: "Does Gymbo collect the money?", a: "No. You record cash and UPI payments. Gymbo never touches your money." },
    { q: "Can the statement carry my brand?", a: "Yes. With Pro, put your logo or brand name on your PDF statements." },
  ],
  bodyMd: `## How to ask for a payment

1. Check what each client owes.
2. Export the client's statement as a PDF. With Pro, it carries your logo or brand name.
3. Send it to them the way you usually talk, such as WhatsApp.
4. When they pay by cash or UPI, record it. Gymbo keeps the running balance. Recording payments is part of Pro.

Gymbo also gives you pre-written WhatsApp reminder templates: tap one to send it from your own WhatsApp.

## A message you can copy

"Hi [name], here is my statement of your classes and payments. The amount due is ₹[amount]. Please pay by [date]. Thank you."`,
};

export const BUYER_PAGES: Post[] = [pricing, sessionPackTracker, feeReminders];

export function buyerPageBySlug(slug: string): Post | undefined {
  return BUYER_PAGES.find((p) => p.slug === slug);
}

/** Related links per buyer page (only pages that are live in the same build). */
export const BUYER_RELATED: Record<string, { href: string; label: string }[]> = {
  pricing: [
    { href: "/", label: "Gymbo home" },
    { href: "/guide/how-much-to-charge-personal-trainer-india/", label: "How much to charge as a personal trainer in India" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
  ],
  "session-pack-tracker": [
    { href: "/guide/get-organized-personal-trainer/", label: "Get organised as a personal trainer" },
    { href: "/guide/client-no-show-policy-personal-trainer/", label: "Client no-show policy" },
    { href: "/pricing/", label: "Pricing" },
  ],
  "fee-reminders": [
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
    { href: "/guide/brand-personal-training-business-india/", label: "Brand your training business" },
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
  ],
};
