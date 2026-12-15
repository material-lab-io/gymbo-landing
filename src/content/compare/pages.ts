// gm-705.23: /compare/<slug>/ pages. Copy: growth pm draft trainerize-vs-everfit-india-2026 (checked, 15 Dec 2026),
// used as written, with the 'GST included' wording removed (compliance pending) and no trial line for Gymbo.
// Rendered by ArticlePage with the template blocks (key takeaways, comparison table, questions). The served
// <title>/<meta> and the FAQPage JSON-LD live in each page's static compare/<slug>/index.html
// (check-jsonld-sync keeps them equal to the visible questions).
import type { Post } from "../blog/posts";
import { PRICE_MONTHLY_INR, PRICE_ANNUAL_INR_DISPLAY } from "../../lib/trialAccess";

const PRO_PRICE_SENTENCE = `Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year`;
const GYMBO_ROW = `₹${PRICE_MONTHLY_INR} a month / ₹250 a month, billed ₹${PRICE_ANNUAL_INR_DISPLAY} a year`;

const trainerizeVsEverfit: Post = {
  slug: "trainerize-vs-everfit",
  title: "Trainerize vs Everfit for trainers in India",
  dek: "Everfit lists the lower price at 5, 10 and 20 clients. At 5 clients its Starter plan costs nothing, while Trainerize Pro 5 is $25 a month. Gymbo is the simpler pick if you meet clients in person, take cash and UPI, and need to know who owes you and how many classes each client has left. Both competitors list online coaching tools.",
  date: "2026-12-15",
  ctaLine: `Free to sign up, view and export records. ${PRO_PRICE_SENTENCE}, and adds clients, classes and payments.`,
  metaTitle: "Trainerize vs Everfit for Trainers in India (2026)",
  metaDescription: "Trainerize and Everfit prices at 5, 10 and 20 clients in dollars and rupees, with what each plan covers and where Gymbo is the simpler pick.",
  takeaways: [
    "Everfit lists a lower price than Trainerize at 5, 10 and 20 clients, and Everfit Starter costs nothing at 5 clients.",
    `At 20 clients with monthly billing, Trainerize Pro 30 is $79 (about ₹7,290), Everfit Pro 20 is $49 (about ₹4,520) and Gymbo Pro is ₹${PRICE_MONTHLY_INR}.`,
    "Trainerize Basic covers 1 client and lists habit coaching, while Everfit Starter covers 5 clients and lists habits and booking on Pro.",
    "Gymbo Free lets you view and export records. Adding clients, punching classes and recording payments need Pro, and you send reminders yourself on WhatsApp.",
    "Pick Everfit or Trainerize to coach online with programs. Pick Gymbo to keep classes, payments and balances for clients you train in person.",
  ],
  table: {
    caption: "What each plan costs at 5, 10 and 20 clients",
    head: ["Clients", "Trainerize plan", "Trainerize monthly / yearly-billed (per month)", "Everfit plan", "Everfit monthly / yearly-billed (per month)", "Gymbo Pro"],
    rows: [
      ["5", "Pro 5", "$25 (about ₹2,310) / $23 (about ₹2,120)", "Starter, up to 5 clients", "Free / Free", GYMBO_ROW],
      ["10", "Pro 15 (no 10-client step)", "$50 (about ₹4,610) / $45 (about ₹4,150)", "Pro 10", "$29 (about ₹2,680) / $24 (about ₹2,210)", GYMBO_ROW],
      ["20", "Pro 30 (no 20-client step)", "$79 (about ₹7,290) / $71 (about ₹6,550)", "Pro 20", "$49 (about ₹4,520) / $41 (about ₹3,780)", GYMBO_ROW],
    ],
    source: `Sources: trainerize.com/pricing/ and everfit.io/pricing/, read 15 December 2026. Dollar prices are per month, before add-ons. Trainerize states "All prices are in USD and subject to applicable taxes." Everfit's page shows a $ sign and names no currency or tax basis. Rupees at ₹92.27 to the dollar (open.er-api.com, 15 December 2026), rounded to the nearest ₹10. Gymbo: getgymbo.com/pricing/, read 15 December 2026.`,
  },
  faq: [
    { q: "Do my clients pay to use Trainerize or Everfit?", a: "No. Trainerize says there is no cost for your clients to use its platform. Everfit says it will stay free for your clients." },
    { q: "What happens to my clients if I leave a paid Trainerize plan?", a: "You move to the free plan, limited to 1 active client. Trainerize deactivates clients above that limit and cancels recurring products you set up in its payments tool." },
    { q: "Does every client count toward a Trainerize plan?", a: "No. Coaching clients count. Basic clients can book appointments and make purchases, and do not count against your plan's limit." },
    { q: "Are Trainerize and Everfit prices before tax?", a: "Trainerize says its prices are subject to applicable taxes. Everfit's pricing page names no tax basis." },
    { q: "Does Gymbo track session packs?", a: "Yes. Set a pack for each client. The balance updates when you punch a class." },
    { q: "Does Gymbo work on Android?", a: "Android app coming soon: until then Gymbo runs in your Android browser." },
  ],
  bodyMd: `Everfit's free Starter plan costs less than Gymbo Pro at 5 clients. Everfit lists a lower price than Trainerize at all three sizes. Gymbo Pro has one price at any client count, so it costs less than both paid plans at 10 and 20 clients.

## Trainerize and Everfit feature by feature

| Feature | Trainerize | Everfit |
|---|---|---|
| Free plan | Basic: 1 client, no credit card | Starter: up to 5 clients, no credit card |
| Client app | Mobile app for iOS and Android on the free plan | Client App for iOS and Android on Starter |
| Workouts | Workout programs and delivery on the free plan | Workout builder with 1000+ exercises on Starter |
| Nutrition | Client meal and macro tracking starts on Grow | Food journal and macros listed on Pro; Meal Plans & Recipe Books add-on from $39 a month ($33 yearly-billed) |
| Habits | Habit and lifestyle coaching on the free plan | Habit Coaching listed on Pro |
| Scheduling | Premium scheduling in the Business add-on, $25 a month | Booking & Scheduling listed on Pro |
| Taking payments | Stripe Integrated Payments add-on, $10 a month | Payments & Packages add-on from $9 a month ($8 yearly-billed) |
| Branding | Pro branded app, one-time $169 setup fee | Your logo and colour scheme in the client app on Pro or Studio |
| Rupee price and UPI | Priced in USD; UPI not listed on the pages we read | Priced with a $ sign; UPI not listed on the pages we read |

Sources: trainerize.com/pricing/ and everfit.io/pricing/, read 15 December 2026. Add-on prices are per month, in the currency each page shows. "Not listed on the pages we read" means we did not find it there.

## Pick Trainerize if, pick Everfit if

Pick Trainerize if you want habit coaching on a permanent free plan, or a branded app for a one-time $169 on Pro. Basic clients, who can book appointments and buy from you but cannot use programs, do not count against your plan's client limit.

Pick Everfit if you want the lower list price at any size above, or have 5 clients or fewer and want to pay nothing. Its payments add-on starts at $9 a month, against $10 for Trainerize's Stripe add-on.

## When Gymbo is the simpler pick, and when it is not

Gymbo is the simpler pick if you train clients at homes, parks or a shared gym, collect cash and UPI, and want one place for classes, balances and payments. You punch a class and the pack balance drops. ${PRO_PRICE_SENTENCE}, with no client tiers.

Gymbo is not the right pick if:

- You coach online with programs, habits or meal plans. Gymbo gives your clients no app to train in.
- You want the app to message clients or send reminders. Gymbo does not message clients. You send reminders yourself on WhatsApp.
- You want to collect payments online. Gymbo records cash and UPI. It does not collect them.
- You have 5 clients or fewer and want to pay nothing. Gymbo Free lets you sign up, view and export records. Adding clients, punching classes and recording payments need Pro.
- You want to bring clients over from another app. Gymbo has no import from other apps. On the web you type clients in.
- You run a gym or a team. Gymbo is built for a trainer who works alone.

Gymbo runs on the web and on iPhone. Android app coming soon: until then Gymbo runs in your Android browser.

## What the bill means in sessions

UrbanPro's Mumbai, Delhi and Bengaluru pages show an average price of ₹750 an hour (Verified: UrbanPro city pages, 11 December 2026, from [our trainer research](/research/state-of-indias-independent-trainers-2026/)). At 20 clients with monthly billing, the plan price in one-hour sessions at that rate:

| Plan at 20 clients, monthly billing | Price | One-hour sessions at ₹750 |
|---|---|---|
| Trainerize Pro 30 | about ₹7,290 | about 10 |
| Everfit Pro 20 | about ₹4,520 | about 6 |
| Gymbo Pro | ₹${PRICE_MONTHLY_INR} | under 1 |

This is our arithmetic on list prices, before tax and add-ons. The ₹750 figure is a listing average, not what any one trainer charges.`,
};

export const COMPARE_PAGES: Post[] = [trainerizeVsEverfit];

export function comparePageBySlug(slug: string): Post | undefined {
  return COMPARE_PAGES.find((p) => p.slug === slug);
}

/** Related links per compare page (only pages that are live in the same build). */
export const COMPARE_RELATED: Record<string, { href: string; label: string }[]> = {
  "trainerize-vs-everfit": [
    { href: "/alternatives/trainerize/", label: "Trainerize alternative for personal trainers in India" },
    { href: "/alternatives/everfit/", label: "Everfit alternative for personal trainers in India" },
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/research/state-of-indias-independent-trainers-2026/", label: "The State of India's Independent Personal Trainers, 2026" },
  ],
};
