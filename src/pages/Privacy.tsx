import { PageShell, Prose } from "../components/PageShell";

/* getgymbo.com/privacy — Privacy Policy (gy-k2543.1). Honest v1 reflecting
   actual data practices; review with counsel before scale. */
export function Privacy() {
  return (
    <PageShell>
      <Prose
        title="Privacy policy"
        updated="Last updated 17 December 2026"
        intro="Gymbo is made by Material Lab for independent personal trainers in India. This policy explains what we collect, why, and the choices you have. Plain language, no surprises."
      >
        <section className="flex flex-col gap-3">
          <h2>Who we are</h2>
          <p>Gymbo is a product of Material Lab. You can reach us about privacy at <a href="mailto:grievance@getgymbo.com">grievance@getgymbo.com</a>. This policy covers the Gymbo iOS and Android apps, the Gymbo web app (app.getgymbo.com), and the getgymbo.com website.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>What we collect</h2>
          <ul>
            <li><strong>Your account.</strong> When you sign up as a trainer, the name and the phone number and/or email you use to sign in. When you sign up, we also email our two founders your name, sign-up time, sign-in method and trial status, so they can help you get started. If we send you a welcome, getting-started or trial-ending email, one founder gets a copy, which shows your email address and the message, to check that it went out. We keep these founder emails until we delete them.</li>
            <li><strong>How you found us.</strong> When you create your account, we record the short codes in your sign-up link that show how you found us: a campaign or referral code, a mark that you came from getgymbo.com, and the search engine or app that sent you there, or &quot;unknown&quot; if we cannot tell. We use it to count where sign-ups come from and to credit referrals. It holds no free text, no URL and no contact details. We keep it until you delete your account.</li>
            <li><strong>Shared invoice links.</strong> When a trainer sends a client an invoice link, anyone who has the link can open a page with the trainer's name, the client's first name, the invoice number, the dates, the items and amounts, and what is still due. It shows no phone number, email or notes, and needs no sign-in. The link stops working after 30 days, when the trainer sends a new link or cancels it, or when the trainer deletes the client or their own account. Gymbo does not count or track who opens it.</li>
            <li><strong>Messages when you leave Pro.</strong> When you cancel Pro you can send Kaushik, the founder, a short message about what was missing. We keep the message and your account ID for up to 12 months, then delete them, or sooner if you delete your account. We use the message only to improve Gymbo.</li>
            <li><strong>Data you enter about your clients.</strong> Client names, contact details, notes and goals, the classes you punch, and the payments and balances you record. You enter this information, and you decide what to add.</li>
            <li><strong>Waitlist and access requests.</strong> If you join the waitlist or request access on getgymbo.com, the name and the phone number and/or email you submit. We also record a short source label: the campaign tag in the link you used, or the search engine or app that sent you, or "unknown" if we cannot tell. We use it to see which channels bring people to Gymbo.</li>
            <li><strong>Contacting fitness professionals.</strong> If you have published your professional contact details yourself, for example on your own website, public profile or business listing, we may contact you about Gymbo by email, WhatsApp or Instagram message. We send at most one message and one follow-up, by hand. We keep your name, city, role or certification, business email or phone number, public handle or website, and where and when we found them. We keep them in a Google spreadsheet and send email through Google, which may process them outside India. WhatsApp and Instagram messages are handled by Meta under its own terms. Reply STOP, or write to <a href="mailto:grievance@getgymbo.com">grievance@getgymbo.com</a>, and we delete your details within 7 days, keeping only your email address, phone number or handle so that we do not contact you again. If you do not reply, we delete your details 90 days after our last message.</li>
            <li><strong>Referrals.</strong> In Settings you can copy a personal link to share Gymbo with another trainer. The link holds a code that belongs to your account. If someone signs up through your link, or types your code, we record that their account used your code, and the date. You see how many people used your code, never who. They do not see who shared it. We keep the record until either account is deleted. It gives no discount, reward or other benefit.</li>
            <li>
              <p><strong>Email updates.</strong> If you subscribe to product updates and tips on getgymbo.com, we collect your email address, the page you subscribed on, the time, the version of the wording you saw and a short source label: the campaign tag in your link, or the search engine or app that sent you, or "unknown".</p>
              <p>We use these to email you Gymbo product updates and tips, to see which pages and channels bring people to Gymbo, and to record your consent. Our legal basis is your consent.</p>
              <p>We store them in our database at Supabase, in Singapore. When you subscribe, we also email your address to two members of our team. We keep your details in our database for up to 180 days after you subscribe or after our last contact with you, whichever is later, and then delete them from it. The team email is kept until we delete it.</p>
              <p
                dangerouslySetInnerHTML={{
                  __html:
                    'To withdraw consent or delete your details, email <!--email_off--><a href="mailto:hello@getgymbo.com">hello@getgymbo.com</a><!--/email_off-->. Withdrawing does not affect anything done before.',
                }}
              />
            </li>
            <li><strong>Website analytics.</strong> Privacy-friendly, cookieless analytics (Umami and Cloudflare Web Analytics) on getgymbo.com, and four counts from the web app at app.getgymbo.com: aggregate page views and events, with no personal profiles and no cross-site tracking. If you accept cookies, Google Analytics and Google Ads measurement also run; see <a href="#analytics-and-cookies">Analytics and cookies</a> below.</li>
            <li><strong>Product analytics in the iPhone app.</strong> We record how the app is used (screens opened, features used, and errors) with PostHog. So we can tell one trainer's sessions apart, this includes a stable user ID for your Gymbo account, plus <strong>your own</strong> name and phone number, and, when an action is about a client, figures such as the payment amount, the number of classes added, or the class balance left, but never anything that identifies that client. Your clients' names, phone numbers, contact details, notes, and internal IDs are never sent. You control this under Settings → Privacy; when it is off, we send no usage events and none of your name, phone number, or activity. The app does still briefly contact PostHog's servers at launch to fetch configuration, which shares your device's IP address but no personal or usage data.</li>
            <li><strong>Product analytics in the Android app.</strong> The Android app sends usage data only if you turn on &quot;Share usage data&quot; under Settings, then Privacy. It is off until you turn it on, and while it is off the app does not contact PostHog. When it is on, the app sends PostHog your account ID; a record when you sign up, sign in or out, add a client, punch a class, log a payment or make an export; figures such as the payment amount, the number of classes added or the class balance left, but never anything that identifies the client; and the file type of an export. PostHog also gets your device details and IP address, and may use the address to estimate your city or country. The Android app does not send PostHog your name or phone number.</li>
            <li><strong>Technical data.</strong> Standard logs (such as IP address and device or browser type) used to keep the service secure and working.</li>
            {/* DEPENDANT: the takedown form (functions/m/takedown.js, gy-wwr2e.57) points readers HERE for
                how service logs treat their IP address. Do not remove or reword this item so that it
                stops naming IP address; tests/cross-page-references.test.mjs enforces it. */}
          </ul>
        </section>

        <section id="analytics-and-cookies" className="flex flex-col gap-3" style={{ scrollMarginTop: 88 }}>
          <h2>Analytics and cookies</h2>
          <p>This section covers the public website getgymbo.com and four counts that the web app at app.getgymbo.com sends. The iPhone and Android apps' usage analytics are described under "What we collect".</p>
          <p>Umami, Cloudflare and Google's tags measure visits to getgymbo.com.</p>
          <p>Umami runs on our own domain, sets no cookies and builds no visitor profile. It counts page views and events in aggregate. The web app sends Umami only these four counts: the sign-up page was viewed, the sign-up form was submitted (by phone, Google or Apple), the app was opened (at most once a day, when you are signed in), and the app was added to your home screen. A count carries no name, phone number, email, account ID or client data. The sign-up page view also carries the source tags in your link and the site that sent you. Your browser keeps one date, the day of the last app-open count. Like any web request, a count reaches our Umami server with your IP address.</p>
          <p>Cloudflare hosts getgymbo.com, and Cloudflare Web Analytics counts page views and times how fast pages load. Its script loads when you open a page, before you answer the cookie banner. It records the page address without anything after a question mark, the site that sent you, your browser and device type, and your country. Cloudflare says it uses no cookies for this and does not fingerprint you to show us these figures. As our host it also receives your IP address. Cloudflare may process this data outside India.</p>
          <p>Google Tag Manager, Google Analytics and Google Ads run only if you press Accept in the banner. Until then Google's code is not loaded, and Google's consent settings stay at denied. If you press Decline, or ignore the banner, nothing from Google loads.</p>
          <p>If you accept, Google receives: the pages you view, the ad, link or search that brought you here (including Google's ad click ID), your IP address and approximate location, your device, browser and screen size, how long you stay, and actions such as scrolling, link clicks, downloads, video plays and form use.</p>
          <p>If you press Accept, Google's tags look on the page you are on, including forms you fill in, for your name, email address, phone number and postal address. They may send what they find to Google. Name, email, phone and street are sent in hashed form. City, state, postal code and country are not hashed. Google can match these details to a Google account, so we can measure visits and which of our ads brought you. We do not use them to show you personalised ads.</p>
          <p>This covers every form on getgymbo.com, including access requests and email updates sign-up. Google's tags do not run on our free tool pages. If you press Decline, or ignore the banner, nothing is sent to Google.</p>
          <p>Google Analytics and Google Ads set cookies in your browser, such as _ga and _gcl_au. Google may also read cookies it already set on its own sites.</p>
          <p>We use this to learn which pages and buttons work and which of our ads bring visitors. We do not use it to show you ads based on your visit. Our legal basis is your consent.</p>
          <p>Google LLC and its affiliates may process this data in the United States and other countries outside India, and use it under <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google's privacy policy</a>. The _ga and _gcl cookies on getgymbo.com expire after at most two years.</p>
          <p>To withdraw consent, press "Cookie settings" in the footer of any page and choose Decline. We then stop loading Google's code and set Google's consent back to denied. You can also delete the cookies in your browser settings. Withdrawing is as easy as accepting, and it does not affect anything before you withdrew.</p>
          <p>Questions or complaints about this: <a href="mailto:grievance@getgymbo.com">grievance@getgymbo.com</a>.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>How we use it</h2>
          <p>To provide and operate Gymbo, maintain your account, respond to support requests, improve the product, keep it secure, and tell you about the service. If you joined our waitlist or asked for access, we use your email to tell you about Gymbo and to share launch updates, and you can unsubscribe at any time.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Payments</h2>
          <p>Gymbo helps you <strong>record</strong> the payments your clients make to you (cash or UPI) and keeps the running balance for your bookkeeping. Gymbo does not process payments, move money, or store card or bank details. The payment happens directly between you and your client. This is about the payments between you and your clients. Gymbo Pro, our own subscription, is paid separately: see "Payments for Gymbo Pro" below.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Payments for Gymbo Pro</h2>
          <ul>
            <li><strong>What it does:</strong> takes your payment when you subscribe to Gymbo Pro on the web. Razorpay's checkout window opens over the page. You enter your card, UPI or bank details there. Gymbo does not see or store them.</li>
            <li><strong>What we send:</strong> your Gymbo account ID and the plan you chose. Razorpay also gets your payment and contact details straight from you, and your device's IP address when the checkout window opens.</li>
            <li><strong>What we keep:</strong> the plan, its status, the renewal dates (and, for App Store subscribers, the end date of any introductory offer), and Razorpay's subscription ID, with your account. We delete them when your account is deleted.</li>
            <li><strong>What Razorpay keeps:</strong> Razorpay keeps its own payment records under its own <a href="https://razorpay.com/privacy/" rel="noopener noreferrer">privacy policy</a> and the rules that apply to it. Cancelling or deleting your Gymbo account stops future charges. It does not erase those records.</li>
          </ul>
        </section>

        <section className="flex flex-col gap-3">
          <h2>How we share it</h2>
          <p>We do not sell your data. We share it only with service providers who help us run Gymbo: our cloud database and hosting (Supabase), website hosting (Cloudflare), email delivery (Resend), sign-in (Google), login SMS (MSG91), payment collection for Gymbo Pro on the web (Razorpay), analytics (Umami on the website and the web app, Cloudflare on the website, Google Analytics and Google Ads on the website only after consent, PostHog in the iPhone and Android apps), and the AI providers described below, under appropriate confidentiality terms, and where required by law. <strong>Gymbo does not send messages to your clients.</strong></p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>AI features: Anthropic and Groq</h2>
          <p>Gymbo's AI features are Ask Gymbo (chat), client summaries and workout note reading. They use two outside companies: Anthropic (the Claude AI) and Groq (speech to text).</p>

          <h3>Your permission</h3>
          <p>The current version of the iPhone and iPad app asks before its first use of AI. It shows what is sent and to whom, and sends nothing to these AI services until you tap Allow. We record your choice, the wording you saw and the time. Earlier versions of the iPhone and iPad app, and the web app, do not show this choice: using AI features there sends the data described below. The Android app has no AI features.</p>

          <h3>What is sent, how we collect it and why</h3>

          <h3>Ask Gymbo (AI chat): Anthropic (Claude)</h3>
          <p>We collect what you type or say, and the records you have saved in Gymbo.</p>
          <ul>
            <li>Every message carries: your question; up to 10 earlier messages; your name, business name, tagline, currency, time zone and local time; your client count and overdue count; your top five clients by classes left or owed; today's session client names and the session client names for the next six days; collections and attendance for the past week; up to 20 notes you asked Gymbo to remember.</li>
            <li>When your question needs it: a client's name, record ID and client code, classes left or owed, amount due, rate and the date it changed, prepaid credit, package size, classes taken and skipped, trial classes left, attendance, missed classes, last attended date, next class and recent payments; your schedule, totals and profile (name, business name, tagline, currency, default rate, time zone).</li>
            <li>When you ask for a change: the details of that change, such as a new client's name and phone number or a payment amount.</li>
            <li>A client lookup sends at most 25 clients. A schedule lookup sends every client booked that day. To show your client list or total what is owed, our servers read your client records and send Anthropic counts and totals.</li>
            <li>Use: to answer you and make the changes you ask for.</li>
          </ul>

          <h3>Client summary: Anthropic (Claude)</h3>
          <p>When you open a client's screen with AI on: the client's name, classes left or owed, prepaid credit, rate, trial classes left, attendance and missed classes in the last 14 days, last attended date, last payment and next class. Use: to write a short status note.</p>

          <h3>Workout notes: Anthropic (Claude)</h3>
          <p>The text of a note you type or paste, or the text made from your recording. When you change a plan, also its title, length and exercises. Use: to turn the note into exercises you review before saving.</p>

          <h3>Voice input: Groq</h3>
          <p>In the current version of the iPhone and iPad app, the Ask Gymbo microphone and the add exercise microphone turn speech into text on your device. A recorded workout note is different: its audio goes through our servers to Groq. The web app microphone also sends audio through our servers to Groq. Earlier app versions send Ask Gymbo microphone audio straight from your phone to Groq: update the app to stop this. Use: to turn speech into text.</p>

          <h3>What is left out</h3>
          <p>Gymbo does not add client phone numbers, client profile notes, health records, body measurements or photos to what it sends. Our servers read phone numbers to remove opted-out clients from your remembered notes. Anything you type, say, paste or ask Gymbo to remember is sent as written, and can include these details.</p>
          <p>You can switch AI off for any client. Gymbo then leaves that client out of the records it adds, and removes remembered notes where it can match their name or number. It cannot remove them from words you type, say or paste, or from earlier messages in the same chat.</p>

          <h3>How these companies protect the data</h3>
          <p>Both act for us under business terms that include a data processing addendum: Anthropic's Commercial Terms and Groq's Services Agreement. Under those terms they protect your data to the same or an equal standard as this policy: they use it to run their service for us and to enforce their usage rules, must keep it secure, and may not train their AI models on it unless we allow it. We have not allowed it. We do not sell your data.</p>

          <h3>Where it goes</h3>
          <p>Anthropic stores the data in the United States. Anthropic and Groq may process it in the United States and other countries outside India. Data Groq keeps is stored in the United States.</p>

          <h3>How long it is kept</h3>
          <ul>
            <li>Anthropic normally deletes what we send, and its replies, within 30 days. If its safety systems flag content as breaking its usage rules, it may keep that content for up to 2 years and the safety scores for up to 7 years.</li>
            <li>Groq's published terms say it does not keep your audio or the text by default. Groq may keep them for up to 30 days to fix faults or look into suspected abuse, longer if the law requires. It keeps usage records that do not contain your content.</li>
            <li>The record of your AI choice holds your account ID, the wording version and when you allowed it or turned it off. We keep it while AI is on and delete it one year after you turn AI off. If you delete your account, we remove your account ID, keep a coded reference, and delete the record one year after you turned AI off or deleted the account, whichever came first.</li>
            <li>Gymbo does not save a copy of your Ask Gymbo chats in its database. A change you ask for in the web app is held for a short time so you can confirm it.</li>
            <li>The iPhone and iPad app keeps your latest Ask Gymbo chat on your device so you can reopen it. Signing out, starting a new chat, turning AI off in that app or deleting your account in that app removes it, and a chat older than 24 hours is not reopened.</li>
            <li>Notes you asked Gymbo to remember stay until you ask Gymbo to forget them, they expire or you delete your account. Deleting a client does not delete a remembered note that names them.</li>
            <li>Client summaries are saved in your account and rewritten when the client's data changes.</li>
            <li>Workout note text, transcripts and results are saved in your account until you delete it. Our servers do not keep the recording. A copy of a recording may stay on your device.</li>
          </ul>

          <h3>Turning it off and deleting data</h3>
          <p>Turn AI off in the current version of the iPhone and iPad app under Settings, Privacy. That app then stops sending data to Anthropic and Groq. It does not recall data already sent, and it does not yet stop the web app. To delete your account, use the app. To ask for deletion of specific data, including remembered notes or workout notes, email <a href="mailto:grievance@getgymbo.com">grievance@getgymbo.com</a>.</p>

          <h3>Your clients</h3>
          <p>Your clients' details are part of what these features send. Use AI for a client only if you are permitted to share their details with these companies, and switch AI off for a client who objects.</p>

          <h3>The rest of our infrastructure</h3>
          <ul>
            <li><strong>Supabase</strong>: hosts our database, sign-in, and backend services. Your clients, schedule, payments, and attendance records are stored here, on infrastructure located outside India, in Singapore.</li>
            <li><strong>Resend</strong>: delivers the emails we send you (sign-in codes, reminders, account notices, and welcome and getting-started mail after you sign up, and a notice before your Pro trial ends). Welcome, getting-started and trial-ending mails carry a link to stop them.</li>
            <li><strong>Google</strong>: Google Sign-In, if you choose it, to authenticate your account; our mailbox, where mail you send us is stored; and on getgymbo.com, only if you accept, Google Analytics and Google Ads (see Analytics and cookies).</li>
            <li><strong>Razorpay</strong>: takes the payment when you subscribe to Gymbo Pro on the web. See "Payments for Gymbo Pro" above.</li>
            <li><strong>PostHog</strong>: product analytics. The iOS and Android apps send this to PostHog's European Union region, so that data is processed in the EU. A data-processing agreement with PostHog is in place.</li>
            <li><strong>Cloudflare</strong>: hosts getgymbo.com and measures its page loads (see Analytics and cookies). What you type into a form on getgymbo.com, and what you see or enter on a shared invoice, workout or media page, passes through Cloudflare with your IP address. Mail you send to hello@getgymbo.com or grievance@getgymbo.com is received by Cloudflare and forwarded to our inbox. Cloudflare is a US company and may process this data outside India.</li>
            <li><strong>GitHub</strong>: hosts the web app's pages at app.getgymbo.com and logs your IP address for security. It may process this in the United States and other countries.</li>
          </ul>

          <p>You can ask us at any time what data we hold and request its deletion (see "Your choices" below).</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Your clients' information</h2>
          <p>The client records you enter are yours. We process them on your behalf so the app can work. You are responsible for having a lawful basis and any consent needed to store and use your clients' information in Gymbo.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Storage and security</h2>
          <p>Your data is stored on reputable cloud infrastructure, and we use reasonable technical and organisational measures to protect it. No method of storage or transmission is ever 100% secure, but we work to keep your data safe.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Keeping and deleting your data</h2>
          <p>We keep your data while your account is active. You can export your clients' attendance and payment records from the app at any time, and you can ask us to delete your account in the app.</p>
          <p>If you join the waitlist or request access, we keep the details you submit in our database for up to 180 days after your request or our last contact with you, whichever is later, and then delete them from it. When you submit, we also email your name and contact details to two members of our team and send you a confirmation email; those emails are not part of the 180 days and are kept until we delete them. You can ask us to delete your details at any time.</p>
          <p><strong>Delete your account.</strong> In the app, open Settings, then Account, then "Delete account &amp; all data". Your account stays recoverable for 30 days if you sign in again, then it is permanently erased. In the Android app, Settings, then &quot;Delete account &amp; all data&quot;, opens getgymbo.com/delete-account, which has the steps. If you cannot use the app, the steps are at <a href="/delete-account/">getgymbo.com/delete-account</a>.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Your choices</h2>
          <p>You can access, correct, export, or delete your data, in the app or by emailing us. If you joined our waitlist or asked for access, you can unsubscribe from our emails or ask us to delete your details at any time.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Children</h2>
          <p>Gymbo is for professional trainers and is not directed to children. Please don't use Gymbo if you are under 18.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Where we operate</h2>
          <p>Gymbo is operated from India, and your data may be processed there and by our service providers outside India. Specifically: your account and app data are stored in <strong>Singapore</strong> (Supabase); the AI features described above use Anthropic and Groq, which may process data in the United States and other countries outside India; app usage analytics from the iOS and Android apps are processed in the <strong>European Union</strong> (PostHog); login SMS is sent through MSG91, which may process data outside India; and website analytics, if you accept cookies, are processed by Google, which may process data in the United States and other countries.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Changes to this policy</h2>
          <p>If we make material changes, we'll update this page and the date above. Please check back from time to time.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>Contact</h2>
          <p>Questions about your privacy? Email <a href="mailto:grievance@getgymbo.com">grievance@getgymbo.com</a>.</p>
          <p
            dangerouslySetInnerHTML={{
              __html:
                'To raise a privacy question or grievance, contact us at <!--email_off--><a href="mailto:grievance@getgymbo.com">grievance@getgymbo.com</a><!--/email_off-->. We aim to respond within 30 days.',
            }}
          />
          <p>Grievance Officer: Kaushik Naarayan, <a href="mailto:grievance@getgymbo.com">grievance@getgymbo.com</a>.</p>
          <p>
            If you appear in an exercise video shown in Gymbo, or you hold rights in one, you can ask us to remove it with our{" "}
            <a href="/m/takedown">video removal request form</a>, and we stop serving that video from our servers while we review your request. A takedown stops new delivery from our servers. Copies that were already cached on a CDN or on a device may remain available until their cache lifetime ends, which is up to one year for the exercise images and videos.
          </p>
        </section>
      </Prose>
    </PageShell>
  );
}
