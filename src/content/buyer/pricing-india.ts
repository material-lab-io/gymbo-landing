// gm-705.22: four India pricing pages at the site root. Copy: growth pm drafts of 15 Dec 2026 (checked), used as written,
// except that Gymbo trial lines and GST wording are left out (Terms and compliance rulings pending), and bare URLs
// became links. Rendered by ArticlePage with the buyer-page shell; the served <title>/<meta> and the FAQPage JSON-LD
// live in each page's static <slug>/index.html (check-jsonld-sync keeps them equal).
import type { Post } from "../blog/posts";
import {
  PRICE_MONTHLY_INR,
  PRICE_ANNUAL_INR_DISPLAY,
  PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR,
  ANNUAL_SAVINGS_PERCENT,
  APP_STORE_URL,
} from "../../lib/trialAccess";

const trainerizePricing: Post = {
  slug: "trainerize-pricing-india",
  title: "Trainerize pricing in India (2026)",
  dek: "",
  quickAnswer: `Trainerize charges in US dollars. A trainer with 5 clients pays $25 a month on the Pro plan, about ₹2,300, plus taxes. Gymbo costs ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year and is free to start.`,
  date: "2026-12-15",
  metaTitle: "Trainerize pricing in India (2026), in rupees | Gymbo",
  metaDescription: "Trainerize plans in US dollars and rupees for 5, 10 and 20 clients, add-on costs and how Gymbo's flat rupee price compares. Prices read 15 Dec 2026.",
  takeaways: [
    `Trainerize bills in USD only. Its page says prices are "subject to applicable taxes", so the total on your card can be higher than the list price.`,
    `The price rises with the number of coaching clients you add: Grow covers 2 clients, Pro starts at 5 and climbs to 200.`,
    `Paying yearly saves about 10%, per Trainerize's own pricing FAQ.`,
    `Payments, video calls, advanced nutrition and a branded app are paid add-ons on Grow and Pro.`,
    `Gymbo has two paid options, ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, with no per-client fee.`,
  ],
  table: {
    caption: "Trainerize and Gymbo compared",
    head: ["","Trainerize","Gymbo"],
    rows: [
      [`Currency`, `USD, plus applicable taxes`, `INR`],
      [`Free option`, `Basic, 1 client`, `Free: view and export your clients' records`],
      [`Entry paid price`, `$10 a month (Grow, 2 clients)`, `₹${PRICE_MONTHLY_INR} a month`],
      [`Yearly price`, `About 10% off`, `₹${PRICE_ANNUAL_INR_DISPLAY}, which works out to ₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month (${ANNUAL_SAVINGS_PERCENT}% off)`],
      [`Price grows with clients`, `Yes`, `No per-client fee listed`],
      [`Clients install an app`, `Yes, the Trainerize app`, `No, you punch the class and they just train`],
      [`Payment methods`, `Stripe add-on`, `You record cash and UPI payments; Gymbo does not touch your money`],
      [`Where it runs`, `iOS and Android`, `Web and iPhone, Android app coming soon`],
    ],
    source: "Trainerize: trainerize.com/pricing, read 15 Dec 2026. Gymbo: getgymbo.com and getgymbo.com/pricing, read 15 Dec 2026.",
  },
  faq: [
    { q: `How much is Trainerize in India?`, a: `Trainerize has no separate India price. It lists USD: free for 1 client, $10 a month for 2 clients on Grow, $25 a month for 5 clients on Pro. At ₹92.27 to the dollar, Pro 5 is about ₹2,310.` },
    { q: `Does Trainerize have a free plan?`, a: `Yes. Basic is free and covers 1 client. The page also offers a 30 day trial with no credit card.` },
    { q: `Is Trainerize billed in rupees?`, a: `The pricing page states "All prices are in USD and subject to applicable taxes." It shows no rupee billing option.` },
    { q: `Is there a discount for yearly billing?`, a: `Yes, about 10%. Grow drops from $10 to $9 a month and Pro 5 from $25 to $23.` },
    { q: `What does Gymbo cost?`, a: `Free to start. Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year. Pro is paid on the web with Razorpay.` },
    { q: `Do my clients pay or install anything on Gymbo?`, a: `No. You punch the class and your clients just train.` },
    { q: `Is Gymbo available on Android?`, a: `Gymbo runs in an Android browser today. The Android app is coming soon. An iPhone app is available.` },
    { q: `Can I move my clients from Trainerize to Gymbo?`, a: `Yes. Add them from your phone contacts or type them in, then export their records any time.` },
  ],
  bodyMd: `*Prices read on 15 Dec 2026. Rupee figures use 1 USD = ₹92.27 (open.er-api.com, 15 Dec 2026) and are rounded. Your card bank's rate and any tax will change the final amount.*

## Trainerize plans in USD and rupees

| Plan | Clients | Monthly price (USD) | Approx. INR | Billed yearly, per month (USD) |
|---|---|---|---|---|
| Basic | 1 | Free | Free | Free |
| Grow | 2 | $10 | ₹920 | $9 (₹830) |
| Pro 5 | 5 | $25 | ₹2,310 | $23 (₹2,120) |
| Pro 50 | 50 | $135 | ₹12,460 | Not shown |
| Studio Plus | 500 | $275 | ₹25,370 | $248 (₹22,880) |

Sources, all read 15 Dec 2026: [trainerize.com/pricing](https://www.trainerize.com/pricing/) for the plan cards, the comparison table and the FAQ text that gives the Grow, Pro 5, Pro 50 and Studio Plus monthly prices. Yearly figures come from the same page's annual toggle.

The Pro plan sells in steps of 5, 15, 30, 50, 75, 100 and 200 clients. The page text prints prices only for the 5 and 50 steps. The 15 and 30 steps sit between them, and you read their exact price off the plan slider on the pricing page.

## What a 5, 10 and 20 client trainer pays

- **5 clients.** Pro 5 at $25 a month, about ₹2,310. On yearly billing, $23 a month, about ₹2,120, or roughly ₹25,400 a year.
- **10 clients.** You need the Pro 15 step. Trainerize does not print that price in the page text, so it is not quoted here. It is above $25 and below $135, since those are the 5 and 50 client prices.
- **20 clients.** You need the Pro 30 step. Same situation: above Pro 5 and below Pro 50, exact price on the slider.

On Gymbo, all three trainers pay the same: Free to start, then ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year. Gymbo's pricing page lists no per-client charge. Source: [getgymbo.com/pricing](/pricing/), read 15 Dec 2026.

## Add-ons that change the bill

| Add-on | Price (USD a month) | Approx. INR |
|---|---|---|
| Business (scheduling, referrals, payments) | $25 | ₹2,310 |
| Advanced Nutrition Coaching, Grow to Pro 15 | $20 | ₹1,850 |
| Advanced Nutrition Coaching, Pro 30 to Pro 200 | $45 | ₹4,150 |
| Video Coaching | $10 | ₹920 |
| Stripe Integrated Payments | $10 | ₹920 |
| Pro custom branded app | $169 one time | ₹15,590 |

Source: [trainerize.com/pricing](https://www.trainerize.com/pricing/), read 15 Dec 2026. Trainerize also notes that publishing a branded app under your own name needs an Apple Developer account at $99 a year, paid to Apple.

A 5 client trainer who adds Business and Video Coaching to Pro 5 pays $60 a month, about ₹5,540.

## How Gymbo compares

Gymbo source: [getgymbo.com](/) and [getgymbo.com/pricing](/pricing/), read 15 Dec 2026. Trainerize source: [trainerize.com/pricing](https://www.trainerize.com/pricing/), read 15 Dec 2026.

Gymbo Pro adds clients, class punching, payment records, class packs, workouts and your brand on statements. On Free you view and export records only. Gymbo does not message your clients. Gymbo for iPhone is on the [App Store](${APP_STORE_URL}).

## Who should pick which

**Pick Trainerize** if your clients want a full coaching app on their phone with program delivery, meal tracking and in-app messaging, and you are happy to pay in dollars. The free Basic plan fits a first client.

**Pick Gymbo** if your main problem is keeping count: classes left per client, who owes you, what came in this month. It also fits trainers who take cash and UPI and want a flat rupee price that does not move as the client list grows.

**Use both** if you want Trainerize for programs and Gymbo for the business records. Nothing on either page ties you to one.

*Prices change. Check trainerize.com/pricing before you buy.*`,
};

const everfitPricing: Post = {
  slug: "everfit-pricing-india",
  title: "Everfit pricing in India (2026)",
  dek: `Everfit prices its plans in US dollars. If you are a personal trainer in India with 5 to 20 clients, the useful question is what you would pay each month and what you get for it. This page lays out Everfit's published plans, the cost at 5, 10 and 20 clients, and how Gymbo compares for a trainer who mostly needs session counts and fee records.`,
  date: "2026-12-15",
  metaTitle: "Everfit pricing in India (2026) for 5, 10 and 20 clients | Gymbo",
  metaDescription: "Everfit plans and prices in US dollars for 5, 10 and 20 clients, what each plan includes and how Gymbo's flat rupee price compares. Read 15 Dec 2026.",
  takeaways: [
    `Everfit prices in US dollars. Its pricing page shows no rupee price and does not mention India.`,
    `Starter is free for up to 5 clients. Pro is $29 a month at 10 clients and $49 at 20 clients on monthly billing.`,
    `Annual billing is marked "save 16%": $24 a month at 10 clients and $41 at 20 clients.`,
    `Everfit is built for online coaching: programs, nutrition and client engagement. Its pricing page does not mention UPI.`,
    `Gymbo is free to start, then ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, with no per-client tiers.`,
  ],
  table: {
    caption: "Everfit and Gymbo compared",
    head: ["","Everfit","Gymbo"],
    rows: [
      [`Priced in`, `US dollars`, `Rupees`],
      [`Free plan`, `Up to 5 clients`, `Free to start`],
      [`Paid plan at 10 clients`, `$29 a month ($24 annual)`, `₹${PRICE_MONTHLY_INR} a month (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} annual)`],
      [`Paid plan at 20 clients`, `$49 a month ($41 annual)`, `₹${PRICE_MONTHLY_INR} a month (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} annual)`],
      [`Main job`, `Online coaching: programs, nutrition, engagement`, `Session counts, fees owed, schedule`],
      [`Records payments in cash and UPI`, `Not mentioned on its pricing page`, `Yes`],
      [`Platforms`, `iOS and Android apps`, `Web and iPhone, Android browser`],
    ],
    source: "Everfit: everfit.io/pricing, read 15 Dec 2026. Gymbo: getgymbo.com, read 15 Dec 2026.",
  },
  faq: [
    { q: `Is Everfit free in India?`, a: `Everfit lists a free Starter plan for up to 5 clients. It does not state an India-specific plan on its pricing page.` },
    { q: `How much does Everfit cost for 10 clients?`, a: `$29 a month, or $24 a month billed annually, on the Pro plan.` },
    { q: `How much does Everfit cost for 20 clients?`, a: `$49 a month, or $41 a month billed annually.` },
    { q: `Does Everfit have a rupee price?`, a: `Its pricing page shows dollars only, read 15 Dec 2026.` },
    { q: `How much is Gymbo?`, a: `Free to start. Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year.` },
    { q: `Can I record UPI and cash payments in Gymbo?`, a: `Yes. Gymbo keeps the running balance for each client.` },
    { q: `Do my clients need an app with Gymbo?`, a: `No.` },
    { q: `Can I export my records if I leave?`, a: `Yes. Gymbo exports attendance and payment records from the app as PDF or CSV.` },
  ],
  bodyMd: `## What Everfit charges

Source: [everfit.io/pricing](https://everfit.io/pricing), read 15 Dec 2026. Everfit shows plans in dollars and lets you choose monthly or annual billing. Annual billing is marked "save 16%".

| Plan | Clients | Billed monthly | Billed annually (per month) |
|---|---|---|---|
| Starter | up to 5 | Free | Free |
| Pro | 5 | $19 | $16 |
| Pro | 10 | $29 | $24 |
| Pro | 20 | $49 | $41 |
| Studio | 50 | $105 | $88 |

Pro keeps going up in tiers (35, 50, 75 clients and more). Studio starts at 50 clients, so it is not aimed at a trainer with a small list. Everfit lists a trial with no credit card needed for the paid plans.

## Cost at 5, 10 and 20 clients

At 5 clients you can stay on Starter, which Everfit lists as free forever for up to 5 clients. The Starter plan covers the exercise library, workout builder, progress metrics, tasks, messaging and the client and coach apps.

At 10 clients you move to Pro: $29 a month, or $24 a month on annual billing. That is $348 a year monthly-billed or $288 a year billed annually.

At 20 clients: $49 a month, or $41 a month annually. That is $588 a year monthly-billed or $492 a year annually.

We have not converted these to rupees. The rupee amount moves with the exchange rate on the day your card is charged, and your bank may add its own foreign-currency charge. Check the dollar price against today's rate before you decide.

## What the plans include

Starter is a workout tool. Pro adds booking and scheduling, habit coaching, forms and questionnaires, a food journal with macros, basic meal plans, an advanced program builder, saved responses and AI-drafted replies, custom branding, and community forums. Everfit also lists a Marketplace listing, noting it is available in the US, UK, Australia, Canada and New Zealand.

Everfit is built for online coaching: programs, nutrition and client engagement. Its pricing page does not mention UPI, rupee pricing or India.

## What Gymbo charges

Source: [getgymbo.com](/), read 15 Dec 2026.

- Free to start: sign up, view and export your clients' records.
- Pro: ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_INR_DISPLAY} a year (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month, which Gymbo lists as saving ${ANNUAL_SAVINGS_PERCENT}%).
- Pro is paid on the web with Razorpay.
- Gymbo runs on the web and as an iPhone app. Gymbo for iPhone is on the [App Store](${APP_STORE_URL}). An Android app is coming soon; until then it runs in an Android browser.

Gymbo shows one Pro price. It does not list per-client tiers.

## Which one fits

Pick Everfit if you coach clients remotely, write programs and meal plans for them, and want your clients to have their own app with check-ins and habit tracking.

Pick Gymbo if your problem is bookkeeping: how many classes each client has left, who owes you, and what came in this month. You punch each class, add each payment (cash or UPI), and Gymbo shows the running balance. Your clients do not need to download anything, and Gymbo never touches your money. Gymbo does not message your clients.

Some trainers use both: a programming tool for the training, Gymbo for the records. Gymbo also lets you build workouts from templates and share one as a link your client opens without signing in, so a small list may not need a second tool.

Want the longer comparison? Read the [Everfit alternative page](/alternatives/everfit/).

*Prices change. Check everfit.io/pricing before you buy.*`,
};

const truecoachPricing: Post = {
  slug: "truecoach-pricing-india",
  title: "TrueCoach pricing in India (2026)",
  dek: `TrueCoach prices its plans in US dollars. If you are a personal trainer in India with 5 to 20 clients, the useful question is what you would pay each month in rupees and what you get for it. This page lays out TrueCoach's published plans, the cost at 5, 10 and 20 clients at today's rate, and how Gymbo compares for a trainer who mostly needs session counts and fee records.`,
  date: "2026-12-15",
  metaTitle: "TrueCoach pricing in India (2026), in rupees | Gymbo",
  metaDescription: "TrueCoach plans in dollars and rupees for 5, 10 and 20 clients, what each plan includes and how Gymbo's flat rupee price compares. Read 15 Dec 2026.",
  takeaways: [
    `TrueCoach bills in dollars. Starter is $29.98 a month for up to 5 clients, about ₹2,766.`,
    `A sixth client moves you from Starter to Standard at $69.98 a month, about ₹6,457, which is more than double.`,
    `Annual billing brings Standard to $57.99 a month, about ₹5,351.`,
    `The pricing page lists no free plan. It offers a 14-day free trial with no credit card.`,
    `Gymbo is free to start, then ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, the same price at 5, 10 or 20 clients.`,
  ],
  table: {
    caption: "TrueCoach and Gymbo compared",
    head: ["","TrueCoach","Gymbo"],
    rows: [
      [`Priced in`, `US dollars`, `Rupees`],
      [`Free plan`, `None found; 14-day trial`, `Free to start`],
      [`Paid plan at 5 clients`, `$29.98 a month (about ₹2,766)`, `₹${PRICE_MONTHLY_INR} a month`],
      [`Paid plan at 10 and 20 clients`, `$69.98 a month (about ₹6,457)`, `₹${PRICE_MONTHLY_INR} a month`],
      [`Pricing by client count`, `Yes, 5 / 20 / 50`, `No, one Pro price`],
      [`Main job`, `Programming, nutrition, client engagement`, `Session counts, fees owed, schedule`],
      [`Records payments in cash and UPI`, `Not mentioned on its pricing page`, `Yes`],
      [`Platforms`, `Web and apps for coaches and clients`, `Web and iPhone, Android browser`],
    ],
    source: "TrueCoach: truecoach.co/pricing, read 15 Dec 2026, converted at ₹92.27 to the dollar. Gymbo: getgymbo.com, read 15 Dec 2026.",
  },
  faq: [
    { q: `How much does TrueCoach cost in India?`, a: `TrueCoach does not publish a rupee price. Starter is $29.98 a month (about ₹2,766 at ₹92.27 per dollar), Standard is $69.98 (about ₹6,457), both billed monthly.` },
    { q: `Is TrueCoach free?`, a: `Its pricing page lists a 14-day free trial with no credit card and no free plan.` },
    { q: `How much does TrueCoach cost for 10 clients?`, a: `Standard, at $69.98 a month or $57.99 a month billed annually. That is about ₹6,457 or ₹5,351 a month.` },
    { q: `How much does TrueCoach cost for 20 clients?`, a: `The same Standard plan, which covers up to 20 active clients.` },
    { q: `How much is Gymbo?`, a: `Free to start. Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year.` },
    { q: `Can I record UPI and cash payments in Gymbo?`, a: `Yes. Gymbo keeps the running balance for each client.` },
    { q: `Do my clients need an app with Gymbo?`, a: `No.` },
    { q: `Can I export my records if I leave?`, a: `Yes. Gymbo exports attendance and payment records from the app as PDF or CSV.` },
  ],
  bodyMd: `## What TrueCoach charges

Source: [truecoach.co/pricing](https://truecoach.co/pricing/), read 15 Dec 2026. Rupee amounts use 1 US dollar = ₹92.27, the rate published at 00:02 UTC on 15 Dec 2026 by [open.er-api.com](https://open.er-api.com/v6/latest/USD). TrueCoach lists three plans and a monthly or annual billing choice. Plans are capped by active clients.

| Plan | Active clients | Billed monthly | Billed annually (per month) |
|---|---|---|---|
| Starter | up to 5 | $29.98 | $26.34 |
| Standard | up to 20 | $69.98 | $57.99 |
| Pro | up to 50 | $164.98 | $136.99 |

TrueCoach marks annual billing as "1 month free" on Starter and "2 months free" on Standard and Pro, compared with paying monthly. It offers a 14-day free trial with no credit card required, and says to contact them for other pricing options. We found no free plan on the page.

## Cost at 5, 10 and 20 clients in rupees

Rate used: ₹92.27 per dollar, 15 Dec 2026. Your card is charged at the rate on the day of payment, and your bank may add a foreign-currency fee, so treat these as a guide.

| Clients | TrueCoach plan | Monthly billing | Annual billing (per month) |
|---|---|---|---|
| 5 | Starter | $29.98, about ₹2,766 | $26.34, about ₹2,430 |
| 10 | Standard | $69.98, about ₹6,457 | $57.99, about ₹5,351 |
| 20 | Standard | $69.98, about ₹6,457 | $57.99, about ₹5,351 |

Over a year, Starter at 5 clients comes to about ₹33,196 billed monthly or ₹29,166 billed annually. Standard at 10 or 20 clients comes to about ₹77,487 billed monthly or ₹64,211 billed annually. These are the per-month prices multiplied by 12.

The step from 5 to 6 clients is the one to watch. A sixth client moves you from Starter to Standard, which is more than double the monthly price.

## What the plans include

All three plans list a program and workout builder, client tracking, a MyFitnessPal nutrition and habit tracker, a client dashboard, a 3,000-video exercise library, in-app messaging and automated payments. Standard and Pro add public coach profiles, wearable data from Apple, Garmin, WHOOP and others, a custom-branded app, advanced habit and nutrition tracking, and Zapier automations.

TrueCoach is built for programming and coaching clients online. Its pricing page does not mention UPI, cash payments or rupee pricing. It lists automated payments through Stripe for client subscriptions.

## What Gymbo charges

Source: [getgymbo.com](/), read 15 Dec 2026.

- Free to start: sign up, view and export your clients' records.
- Pro: ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_INR_DISPLAY} a year (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month, which Gymbo lists as saving ${ANNUAL_SAVINGS_PERCENT}%).
- Pro is paid on the web with Razorpay.
- Gymbo runs on the web and as an iPhone app. Gymbo for iPhone is on the [App Store](${APP_STORE_URL}). An Android app is coming soon; until then it runs in an Android browser.

Gymbo shows one Pro price. It does not list per-client tiers, so the price is the same at 5, 10 or 20 clients.

At 20 clients, a year of Gymbo Pro at ₹${PRICE_ANNUAL_INR_DISPLAY} is about 5% of TrueCoach Standard billed annually. The two do different jobs, so this is a price gap and not a like-for-like swap.

## Which one fits

Pick TrueCoach if you coach clients remotely, write detailed programs, want exercise videos and nutrition tracking in one place, and your clients will use a branded app. The price makes sense if programming is your main product.

Pick Gymbo if your problem is bookkeeping: how many classes each client has left, who owes you, and what came in this month. You punch each class, add each payment (cash or UPI), and Gymbo shows the running balance. Your clients do not need to download anything, and Gymbo never touches your money. Gymbo does not message your clients.

Some trainers use both: a programming tool for the training, Gymbo for the records. Gymbo also lets you build workouts from templates and share one as a link your client opens without signing in, so a small list may not need a second tool.

Want the longer comparison? Read the [TrueCoach alternative page](/alternatives/truecoach/).

*Prices change. Check truecoach.co/pricing before you buy.*`,
};

const fitbuddPricing: Post = {
  slug: "fitbudd-pricing-india",
  title: "FitBudd pricing in India (2026)",
  dek: `FitBudd prices its plans in US dollars. If you are a personal trainer in India with a small list of clients, the useful question is what you would pay each month and what you get for it. This page sets out FitBudd's published plans, the cost at 5, 10 and 20 clients, and how Gymbo compares for a trainer who mostly needs session counts and fee records.`,
  date: "2026-12-15",
  metaTitle: "FitBudd pricing in India (2026), in rupees | Gymbo",
  metaDescription: "FitBudd plans in dollars and rupees for 5, 10 and 20 clients, what each plan includes and how Gymbo's flat rupee price compares. Read 15 Dec 2026.",
  takeaways: [
    `FitBudd bills in US dollars and shows no rupee price. Starter is $15 a month for 2 clients, plus $4 per client over 2.`,
    `On Starter, 5 clients cost $27 a month (about ₹2,489), 10 cost $47 (about ₹4,333) and 20 cost $87 (about ₹8,021). Pro covers 20 clients for $79 (about ₹7,283).`,
    `Yearly billing is marked "2 months free".`,
    `FitBudd is built for coaching and for launching your own branded app. Its pricing page does not mention UPI.`,
    `Gymbo is free to start, then ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year, with no per-client charge.`,
  ],
  table: {
    caption: "FitBudd and Gymbo compared",
    head: ["","FitBudd","Gymbo"],
    rows: [
      [`Priced in`, `US dollars`, `Rupees`],
      [`Cost at 10 clients`, `$47 a month (about ₹4,333) on Starter`, `₹${PRICE_MONTHLY_INR} a month on Pro`],
      [`Cost at 20 clients`, `$79 a month (about ₹7,283) on Pro`, `₹${PRICE_MONTHLY_INR} a month on Pro`],
      [`Main job`, `Coaching app: programs, nutrition, chat, your own branded app`, `Session counts, fees owed, schedule`],
      [`Clients need an app`, `Yes, the FitBudd client app`, `No: you punch the class and your clients just train`],
      [`Records payments in cash and UPI`, `Not mentioned on its pricing page`, `Yes`],
      [`Platforms`, `iOS and Android`, `Web and iPhone, Android browser`],
    ],
    source: "FitBudd: fitbudd.com/pricing, read 15 Dec 2026, monthly list prices. Gymbo: getgymbo.com, read 15 Dec 2026.",
  },
  faq: [
    { q: `Is FitBudd free in India?`, a: `FitBudd's pricing page lists a 30-day free trial with no credit card required. After that, plans start at $15 a month for 2 clients. It does not list a free plan.` },
    { q: `How much is FitBudd for 10 clients?`, a: `On Starter, $47 a month at the list price, about ₹4,333 at the 14 Dec 2026 ECB rate.` },
    { q: `Can I pay FitBudd in rupees?`, a: `Its pricing page shows dollars. Check the amount your card or bank will charge on the day.` },
    { q: `Does FitBudd charge per client?`, a: `Yes. Starter adds $4 per client per month after 2 clients. Pro and Super Pro add $2 per client per month after 20.` },
    { q: `Does Gymbo charge per client?`, a: `No. Gymbo is free to start, and Pro is ₹${PRICE_MONTHLY_INR} a month or ₹${PRICE_ANNUAL_INR_DISPLAY} a year.` },
    { q: `Can I move from a sheet or another tool to Gymbo?`, a: `Yes. Add clients from your phone's contacts or type them in. You can export your clients' attendance and payment records at any time.` },
    { q: `Do my clients need to install Gymbo?`, a: `No. You punch the class and your clients just train.` },
  ],
  bodyMd: `## What FitBudd charges

Source: [fitbudd.com/pricing](https://www.fitbudd.com/pricing), read 15 Dec 2026. FitBudd lists a monthly and a yearly view, and marks yearly as "2 months free". Rupee figures use the ECB reference rates published 14 Dec 2026 ([ECB euro foreign exchange reference rates](https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml)): 1 EUR = 1.0754 USD and 99.1450 INR, so 1 USD is about ₹92.19. Rupee amounts are rounded and move with the exchange rate. Your bank may add a foreign-currency charge.

| Plan | Billed monthly | About in rupees | Billed yearly | About in rupees |
|---|---|---|---|---|
| Starter | $15 for 2 clients, plus $4 per client per month over 2 | ₹1,383 for 2 clients, plus ₹369 per extra client | $159 for 2 clients, plus $4 per client per month over 2 | ₹14,659 for 2 clients |
| Pro | $79 for 20 clients, plus $2 per client per month over 20 | ₹7,283 for 20 clients | $799 for 20 clients (struck-through $948), plus $2 per client per month over 20 | ₹73,663 for 20 clients |
| Super Pro | $149 for 20 clients, plus $2 per client per month over 20 | ₹13,737 for 20 clients | $1,499 for 20 clients (struck-through $1,788) | ₹138,198 for 20 clients |
| Elite Studio Creator | Custom, book a demo | | Custom | |

Super Pro lists a one-time setup fee of $75. The Elite plans list a one-time setup fee of $100. FitBudd's pricing page offers a 30-day free trial with no credit card required.

## Cost at 5, 10 and 20 clients

Using the monthly list prices above:

| Clients | FitBudd plan | Per month | About in rupees |
|---|---|---|---|
| 5 | Starter: $15 + 3 × $4 | $27 | ₹2,489 |
| 10 | Starter: $15 + 8 × $4 | $47 | ₹4,333 |
| 20 | Starter: $15 + 18 × $4 | $87 | ₹8,021 |
| 20 | Pro | $79 | ₹7,283 |

At 20 clients, Pro costs less than Starter, because Pro's base price already covers 20 clients. Starter and Pro differ in what they include, so pick on features first.

## What each plan includes

**Starter** (from the pricing page): the FitBudd client app on iOS and Android, an exercise library, a workout builder, a nutrition library with a meals and macros tracker, check-ins and progress photos, chat, and email support. Custom website and payments and custom app styling are listed as add-ons.

**Pro**: custom app theming, a logo update after login, a branded website, wearable integration, 1:1 video calling, group chat and broadcast messaging, resource sharing, a recipe library, push notifications, email and chat support, and basic Smart Flow automation.

**Super Pro**: everything in Pro, plus a fully branded, white-labelled app on iOS and Android, Apple Pay and Google Pay integration, Zapier and Mailchimp integrations, and direct app sign-ups.

**Elite Studio Creator**: aimed at studios and gyms, with group classes, QR check-in, multi-location access, coach logins and analytics.

FitBudd is built for coaching and for launching your own branded app. The pricing page does not mention UPI or rupee pricing.

## What Gymbo charges

Source: [getgymbo.com](/), read 15 Dec 2026.

- Free to start: sign up, view and export your clients' records.
- Pro: ₹${PRICE_MONTHLY_INR} a month, or ₹${PRICE_ANNUAL_INR_DISPLAY} a year (₹${PRICE_ANNUAL_MONTHLY_EQUIVALENT_INR} a month, which Gymbo lists as saving ${ANNUAL_SAVINGS_PERCENT}%).
- Pro is paid on the web with Razorpay.
- Gymbo runs on the web and as an iPhone app. Gymbo for iPhone is on the [App Store](${APP_STORE_URL}). An Android app is coming soon; until then it runs in an Android browser.

Gymbo shows one Pro price. It does not charge per client.

These two do different jobs, so the price gap is only part of the story. FitBudd gives you a coaching app for your clients. Gymbo is your own business record.

## Who should pick which

Pick FitBudd if you coach clients remotely, write programs and meal plans for them, and want your clients to log in to an app with your branding.

Pick Gymbo if your problem is bookkeeping: how many classes each client has left, who owes you, and what came in this month. You punch each class, add each payment (cash or UPI), and Gymbo shows the running balance. Your clients download nothing, and Gymbo never touches your money. Gymbo does not message your clients.

Some trainers use a coaching app for the training and Gymbo for the records. Gymbo also lets you build workouts from templates and share one as a link your client opens without signing in, so a small list may not need a second tool.

Want the longer comparison? Read the [FitBudd alternative page](/alternatives/fitbudd/).

*Prices change. Check fitbudd.com/pricing before you buy.*`,
};

export const PRICING_INDIA_PAGES: Post[] = [trainerizePricing, everfitPricing, truecoachPricing, fitbuddPricing];

/** Related links for the four pricing pages (all live in the same build). */
export const PRICING_INDIA_RELATED: Record<string, { href: string; label: string }[]> = {
  "trainerize-pricing-india": [
    { href: "/alternatives/trainerize/", label: "Trainerize alternative for personal trainers in India" },
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/everfit-pricing-india/", label: "Everfit pricing in India" },
  ],
  "everfit-pricing-india": [
    { href: "/alternatives/everfit/", label: "Everfit alternative for personal trainers in India" },
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/trainerize-pricing-india/", label: "Trainerize pricing in India" },
  ],
  "truecoach-pricing-india": [
    { href: "/alternatives/truecoach/", label: "TrueCoach alternative for personal trainers in India" },
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/trainerize-pricing-india/", label: "Trainerize pricing in India" },
  ],
  "fitbudd-pricing-india": [
    { href: "/alternatives/fitbudd/", label: "FitBudd alternative for personal trainers in India" },
    { href: "/pricing/", label: "Gymbo pricing" },
    { href: "/trainerize-pricing-india/", label: "Trainerize pricing in India" },
  ],
};
