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
  HERO_SMALL_PRINT,
} from "../../lib/trialAccess";
import { PRICING_INDIA_PAGES, PRICING_INDIA_RELATED } from "./pricing-india";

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

// gm-inh.28.1: copy gymbo_gtm content, pm-approved 13 Dec (gm-inh.28). Seven buyer pages became five:
// /session-tracker/ and /trainer-crm/ 301 to their siblings (public/_redirects).
const PAGE_END_LINE = HERO_SMALL_PRINT;
const CTA_LINE = `Free to sign up, view and export records. ${PRO_PRICE_SENTENCE} including GST, and adds clients, classes and payments.`;

/** A real app screen inside the article body: the freshness-gated gallery derivatives of one master. */
function screen(slug: string, alt: string, caption: string): string {
  const base = `/screens/gallery/${slug}`;
  return `<figure class="app-screen"><img src="${base}.png" srcset="${base}-360.webp 360w, ${base}-540.webp 540w, ${base}-720.webp 720w" sizes="260px" width="540" height="1174" loading="lazy" decoding="async" alt="${alt}"><figcaption>${caption}</figcaption></figure>`;
}

const sessionPackTracker: Post = {
  slug: "session-pack-tracker",
  title: "Session pack tracker for personal trainers",
  dek: "Gymbo keeps each client's session count. You punch a class after you coach it, and the pack balance updates.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Session and class pack tracker for personal trainers | Gymbo",
  metaDescription: "Punch each session, see classes left in every pack and check each client's class history with payments. Start free in your browser.",
  faq: [
    { q: "Is a session the same as a class in Gymbo?", a: "Yes. Gymbo calls each one a class." },
    { q: "Can I settle a dispute about how many sessions are left?", a: "Open the client's history. It lists the date of each class, the classes bought and the total paid." },
    { q: "Do my clients need an app?", a: "No. You punch the class and your clients just train." },
  ],
  bodyMd: `## How it works

1. Add a client and the class pack they bought.
2. Punch each class after you coach it.
3. Open the client's history to see every class by date, and every payment.
4. Watch for clients with 3 or fewer classes left: they are due to renew.

<div class="app-screens">${screen("dashboard", "Gymbo client card showing 3 of 10 classes used", "The punch card: 3 of 10 classes used.")}${screen("payments", "Gymbo client history listing class dates and payments for one client", "The client's history. Filter it to classes or payments.")}</div>`,
};

const feeReminders: Post = {
  slug: "fee-reminders",
  title: "Fee reminders for personal trainers",
  dek: "Ask for a fee with the record in your hand. Gymbo shows who owes you, and you send the statement and the message yourself.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Fee reminders for personal trainers, with statements | Gymbo",
  metaDescription: "See who owes you, export a PDF or CSV statement and send it yourself on WhatsApp. Gymbo does not message your clients.",
  faq: [
    { q: "Does Gymbo send reminders automatically?", a: "No. You decide when to ask and you send the message." },
    { q: "Can the statement carry my brand?", a: "Yes. With Pro, put your logo or brand name on your PDF statements." },
    { q: "Can I export on the free plan?", a: "Yes. Free lets you view and export your records." },
  ],
  bodyMd: `## How to ask for a payment

1. Check what the client owes.
2. Open Export and choose this month, 3 months, 6 months or all time.
3. Pick PDF to send, or CSV for your own sheet, and tap Generate.
4. Send it on WhatsApp with a short message. Gymbo has ready reminder templates.

${screen("export", "Gymbo export screen with date range and PDF or CSV format", "A statement for one client, as PDF or CSV.")}

## A message you can copy

"Hi [name], here is my statement of your classes and payments. The amount due is ₹[amount]. Please pay by [date]. Thank you."

[Write one for classes running low, due today or overdue](/tools/payment-reminder/)`,
};

const gymFeesApp: Post = {
  slug: "gym-fees-app",
  title: "Gym fees app for personal trainers",
  dek: "Gymbo is a fees register for a trainer's own clients. Each payment is tied to classes, so money and sessions stay in one record.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Gym fees app for trainers: record cash and UPI | Gymbo",
  metaDescription: "Record each client's cash and UPI fees against their class pack, with the rate per class and any discount. For independent trainers.",
  faq: [
    { q: "Is this for gym owners?", a: "No. Gymbo is for independent trainers who coach their own clients." },
    { q: "Does Gymbo collect the fees?", a: "No. Clients pay you by cash or UPI and you record it. Gymbo never touches your money." },
    { q: "Can I see what came in this month?", a: "Yes. Gymbo shows this month's total and what each client owes or has left." },
  ],
  bodyMd: `## How to record a fee

1. Open the client. You see classes left and cost per class.
2. Pick one of your packs, or type the amount.
3. Set the rate per class and switch on a discount if you gave one.
4. Tap Record. It joins the client's history.

${screen("log-payment", "Gymbo Record Payment screen with amount, class packs and discount", "Recording a payment: classes left, amount, pack and discount.")}

${PAGE_END_LINE}`,
};

const attendanceApp: Post = {
  slug: "attendance-app-for-trainers",
  title: "Attendance app for personal trainers",
  dek: "Your day's classes sit on one screen. Punch each one when it ends, and it shows as done.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Attendance app for personal trainers | Gymbo",
  metaDescription: "Set weekly slots, mark each class done and see attendance and no-shows for every client. Your clients install nothing. Start free.",
  faq: [
    { q: "Is this a gym attendance system?", a: "No. It is for independent trainers who mark their own clients' classes." },
    { q: "What about no-shows?", a: "Each client's record counts them. What you charge for one is your rule." },
    { q: "Can I show a client their attendance?", a: "Yes. Export it as a PDF or CSV file and send it to them." },
  ],
  bodyMd: `## How it works

1. Set each client's weekly time slots.
2. Open Schedule and pick Day, 3-day, Week or Month.
3. Punch the class when it ends. It is marked Done and the balance drops by one.
4. Add a one-off class with Schedule class.

${screen("schedule", "Gymbo day schedule with classes marked Done", "One day's classes, with the finished ones marked Done.")}

${PAGE_END_LINE}`,
};

const clientManagementApp: Post = {
  slug: "client-management-app-for-trainers",
  title: "Client management app for personal trainers",
  dek: "One record per client, so nothing about them lives only in a WhatsApp chat or a diary.",
  date: "2026-12-14",
  ctaLine: CTA_LINE,
  metaTitle: "Client management app for personal trainers | Gymbo",
  metaDescription: "A trainer CRM for one-person businesses: each client's classes, payments, schedule, progress and notes on one record. Start free.",
  faq: [
    { q: "Is Gymbo a CRM?", a: "It does the client side of one: records, schedule, classes and payments. It does not run sales pipelines." },
    { q: "Can I save where a class happens?", a: "Yes. Save a class location and open directions from it." },
    { q: "Do my clients need to download anything?", a: "No. You punch the class and your clients just train." },
  ],
  bodyMd: `## How it works

1. Add clients from your phone's contacts, or type them in.
2. Set each client's pack, fee and weekly time slots.
3. Open a client to see classes left, attendance, no-shows, last class and pack size.
4. Use the Schedule, Progress and Notes tabs for the rest.

${screen("balances", "Gymbo client record with class balance, attendance and calendar", "One client's record.")}

## A CRM built for trainers

A sales CRM tracks leads. A trainer needs to know who trains when, what each client has left and who owes money. With Pro you can also share a profile card with a QR code that opens your WhatsApp or website.

## Plan their training too

Build workouts from a template library and assign them. Share a workout as a link the client opens without signing in, and track how closely each client follows the plan.

${PAGE_END_LINE}`,
};

export const BUYER_PAGES: Post[] = [pricing, sessionPackTracker, feeReminders, gymFeesApp, attendanceApp, clientManagementApp, ...PRICING_INDIA_PAGES];

export function buyerPageBySlug(slug: string): Post | undefined {
  return BUYER_PAGES.find((p) => p.slug === slug);
}

/** Related links per buyer page (only pages that are live in the same build). */
export const BUYER_RELATED: Record<string, { href: string; label: string }[]> = {
  ...PRICING_INDIA_RELATED,
  pricing: [
    { href: "/", label: "Gymbo home" },
    { href: "/trainerize-pricing-india/", label: "Trainerize pricing in India" },
    { href: "/everfit-pricing-india/", label: "Everfit pricing in India" },
    { href: "/truecoach-pricing-india/", label: "TrueCoach pricing in India" },
    { href: "/fitbudd-pricing-india/", label: "FitBudd pricing in India" },
    { href: "/guide/how-much-to-charge-personal-trainer-india/", label: "How much to charge as a personal trainer in India" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
  ],
  "session-pack-tracker": [
    { href: "/tools/session-punch-card/", label: "Session punch card" },
    { href: "/guide/personal-training-session-expiry/", label: "Do personal training sessions expire?" },
  ],
  "fee-reminders": [
    { href: "/gym-fees-app/", label: "Gym fees app for personal trainers" },
    { href: "/guide/brand-personal-training-business-india/", label: "Brand your training business" },
  ],
  "gym-fees-app": [
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
    { href: "/tools/invoice-generator/", label: "Invoice generator" },
  ],
  "attendance-app-for-trainers": [
    { href: "/guide/schedule-clients-personal-trainer/", label: "Schedule your clients" },
    { href: "/guide/client-no-show-policy-personal-trainer/", label: "Client no-show policy" },
  ],
  "client-management-app-for-trainers": [
    { href: "/guide/get-organized-personal-trainer/", label: "Get organised as a personal trainer" },
    { href: "/guide/run-personal-training-business-india/", label: "Run a personal training business in India" },
  ],
};
