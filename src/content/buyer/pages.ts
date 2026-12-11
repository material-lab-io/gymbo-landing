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
    { q: "Can I add my existing clients?", a: "Yes. Add them from your phone's contacts, or type them in." },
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

// gm-cz1.13 batch 3: copy gymbo_gtm pm growth/pages-batch3 (gm-cz1.13.2, pm ACCEPTED 10 Dec 23:4xZ).
// /attendance-app-for-trainers/ replaces batch 2's unbuilt client-attendance-tracker (pm ruling).
// Prices, the Free line and the app lines come from trialAccess.ts, not the typed copy.
// /session-tracker/ leans on a per-client class history screen in 4 places (metaTitle, metaDescription,
// dek, step 3): qa checks it in the app; pm-note.md holds the one-commit fallback set.
const PRICE_FAQ_A = `Free to start. ${PRO_PRICE_SENTENCE}.`;
const PAGE_END_LINE = HERO_SMALL_PRINT;
const RENEW_LINE = "Clients with 3 or fewer classes left are due to renew.";
const NO_CLIENT_APP_A = "No: you punch the class and your clients just train.";

const gymFeesApp: Post = {
  slug: "gym-fees-app",
  title: "Gym fees app for personal trainers",
  dek: "Gymbo keeps each client's fees and classes in one record, so you see who has paid and who owes you.",
  date: "2026-12-11",
  metaTitle: "Gym fees app for personal trainers: see who owes you | Gymbo",
  metaDescription: "Record cash and UPI fees, see what each client owes and send a PDF statement. For independent trainers. Start free, no payment needed.",
  faq: [
    { q: "Is this for gym owners?", a: "No. Gymbo is for independent trainers who coach their own clients." },
    { q: "Does Gymbo collect the fees?", a: "No. You record cash and UPI payments. Gymbo never touches your money." },
    { q: "Does Gymbo send fee reminders for me?", a: "No. You decide when to ask and you send the message." },
    { q: "Can I see what came in this month?", a: "Yes. Gymbo shows this month's total and what each client owes or has left." },
    { q: "What does it cost?", a: PRICE_FAQ_A },
  ],
  bodyMd: `## How it works

1. Add your clients and set what each pays.
2. When a client pays by cash or UPI, record it.
3. Punch each class. Gymbo keeps the running balance and shows who owes you.

${RENEW_LINE} Recording payments is part of Pro.

## Ask for a fee without the awkward chat

Export a client's statement as a PDF and send it on WhatsApp. With Pro, it carries your logo or brand name. Gymbo also gives you pre-written WhatsApp reminder templates: tap one to send it from your own WhatsApp.

${PAGE_END_LINE}`,
};

const attendanceApp: Post = {
  slug: "attendance-app-for-trainers",
  title: "Attendance app for personal trainers",
  dek: "Punch each class after you coach it. Gymbo records it against the client and updates how many classes they have left.",
  date: "2026-12-11",
  metaTitle: "Attendance app for personal trainers | Gymbo",
  metaDescription: "Punch each class after you coach it and see how many classes each client has left. Your clients install nothing. Start free.",
  faq: [
    { q: "Do my clients need to download anything?", a: NO_CLIENT_APP_A },
    { q: "Is this a gym attendance system?", a: "No. It is for independent trainers who mark their own clients' classes." },
    { q: "Can I show a client their attendance?", a: "Yes. Export it as a PDF or CSV file and send it to them." },
    { q: "Can I add my existing clients?", a: "Yes. Add them from your phone's contacts, or type them in." },
    { q: "What does it cost?", a: PRICE_FAQ_A },
  ],
  bodyMd: `## How it works

1. Add your clients and set their class packs.
2. Set recurring time slots for each day of the week.
3. Punch the class when it ends. The client's balance updates at once.

${RENEW_LINE} Punching classes is part of Pro.

## Attendance and fees in one record

A register tells you who came. Gymbo also shows who has paid for those classes: record cash and UPI payments, and the balance covers both.

Export a client's attendance and payment records as a PDF or CSV file when they ask.

${PAGE_END_LINE}`,
};

const sessionTracker: Post = {
  slug: "session-tracker",
  title: "Session tracker for personal trainers",
  dek: "Every session you punch goes into that client's class history, next to the payments they made.",
  date: "2026-12-11",
  metaTitle: "Session tracker for personal trainers: every client's class history | Gymbo",
  metaDescription: "Punch each session and keep a class history for every client, with payments beside it. Export it as PDF or CSV. Start free.",
  faq: [
    { q: "Is a session the same as a class in Gymbo?", a: "Yes. Gymbo calls each one a class. You punch it when it ends." },
    { q: "Can a client see their sessions?", a: "Export their record as a PDF or CSV file and send it. You can also share a workout as a link they open without signing in." },
    { q: "Do my clients need an app?", a: NO_CLIENT_APP_A },
    { q: "What does it cost?", a: PRICE_FAQ_A },
  ],
  bodyMd: `## How it works

1. Add a client and the class pack they bought.
2. Punch each session after you coach it.
3. Open the client to see their class history, classes left and payments.

${RENEW_LINE} Punching classes is part of Pro.

## Training, not just counts

Build workouts from a template library and assign them to clients. Track each client's adherence to their plan, and compare before and after photos side by side.

${PAGE_END_LINE}`,
};

const trainerCrm: Post = {
  slug: "trainer-crm",
  title: "Trainer CRM for independent personal trainers",
  dek: "A sales CRM tracks leads. A trainer needs something else: who trains when, how many classes each client has left and who owes you. Gymbo keeps those in one place.",
  date: "2026-12-11",
  metaTitle: "Trainer CRM for independent personal trainers in India | Gymbo",
  metaDescription: "Clients, classes, payments and schedule in one place, built for independent trainers in India. Start free, no payment needed.",
  faq: [
    { q: "Is Gymbo a CRM?", a: "It does the client side of one for a trainer: client records, schedule, classes and payments. It does not run sales pipelines." },
    { q: "Is it built for India?", a: "Yes. Built in India for Indian trainers: cash and UPI payments, prices in rupees including GST." },
    { q: "Does Gymbo message my clients?", a: "No. You send statements and reminders yourself, from your own WhatsApp." },
    { q: "Can I export my data?", a: "Yes: attendance and payment records, as a PDF or CSV file, any time." },
    { q: "What does it cost?", a: PRICE_FAQ_A },
  ],
  bodyMd: `## How it works

1. Add your clients from your phone's contacts, or type them in.
2. Set their class packs, fees and weekly time slots.
3. Punch each class and record each payment. Gymbo shows who owes you and who is due to renew.

${RENEW_LINE} Adding clients, punching classes and recording payments are part of Pro.

## Your brand, on what clients see

With Pro, put your logo or brand name on your PDF statements. Share a profile card with a QR code that opens your WhatsApp or website, with your bio, specialities and links.

${PAGE_END_LINE}`,
};

const clientManagementApp: Post = {
  slug: "client-management-app-for-trainers",
  title: "Client management app for personal trainers",
  dek: "Your whole roster in one place: classes, payments and schedule together, not spread across WhatsApp chats and a diary.",
  date: "2026-12-11",
  metaTitle: "Client management app for personal trainers | Gymbo",
  metaDescription: "Your whole roster in one place: classes left, payments, schedule and workouts for each client. Start free in your browser.",
  faq: [
    { q: "Who is Gymbo for?", a: "Independent personal trainers who coach their own clients." },
    { q: "Do my clients need to download anything?", a: NO_CLIENT_APP_A },
    { q: "Can I save where a class happens?", a: "Yes. Save a class location and open directions from it." },
    { q: "Can I export a client's records?", a: "Yes. Export attendance and payment records as a PDF or CSV file." },
    { q: "Is there a free plan?", a: `Yes. On Free you ${PRICING_FREE_LINE.charAt(0).toLowerCase()}${PRICING_FREE_LINE.slice(1)} ${PRO_PRICE_SENTENCE}.` },
  ],
  bodyMd: `## How it works

1. Add your clients from your phone's contacts, or type them in.
2. Set what each pays, their class pack and their weekly time slots.
3. Punch classes and record payments. Each client's record shows classes left and what they owe.

${RENEW_LINE} Adding clients, punching classes and recording payments are part of Pro.

## Plan their training too

Build workouts from a template library and assign them. Share a workout as a link the client opens without signing in, and track each client's adherence to their plan.

${PAGE_END_LINE}`,
};

export const BUYER_PAGES: Post[] = [pricing, sessionPackTracker, feeReminders, gymFeesApp, attendanceApp, sessionTracker, trainerCrm, clientManagementApp];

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
  "gym-fees-app": [
    { href: "/fee-reminders/", label: "Fee reminders for personal trainers" },
    { href: "/guide/take-payments-upi-personal-trainer/", label: "Take payments by UPI" },
    { href: "/pricing/", label: "Pricing" },
  ],
  "attendance-app-for-trainers": [
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
    { href: "/guide/schedule-clients-personal-trainer/", label: "Schedule your clients" },
    { href: "/guide/client-no-show-policy-personal-trainer/", label: "Client no-show policy" },
  ],
  "session-tracker": [
    { href: "/session-pack-tracker/", label: "Session pack tracker" },
    { href: "/guide/get-organized-personal-trainer/", label: "Get organised as a personal trainer" },
    { href: "/pricing/", label: "Pricing" },
  ],
  "trainer-crm": [
    { href: "/client-management-app-for-trainers/", label: "Client management app for trainers" },
    { href: "/guide/brand-personal-training-business-india/", label: "Brand your training business" },
    { href: "/pricing/", label: "Pricing" },
  ],
  "client-management-app-for-trainers": [
    { href: "/guide/get-organized-personal-trainer/", label: "Get organised as a personal trainer" },
    { href: "/guide/run-personal-training-business-india/", label: "Run a personal training business in India" },
    { href: "/trainer-crm/", label: "Trainer CRM" },
  ],
};
