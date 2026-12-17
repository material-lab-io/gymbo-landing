import { PageShell, Prose } from "../components/PageShell";

/* getgymbo.com/delete-account (gm-inh.68 / gy-jc5qsw): the public page Google Play asks for.
   Text of record: content's approved copy (gm-cz1.11, pm/growth/delete-account/delete-account.md, 3 Dec), built
   word for word. Landing writes no claims: the in-app steps and the kept-records lines are for gymbo compliance
   to check against the app and the live privacy notice before merge. No form, nothing is collected on this page. */
export function DeleteAccount() {
  return (
    <PageShell>
      <Prose title="Delete your Gymbo account" intro="You can delete your account in the app, or ask us by email.">
        <section className="flex flex-col gap-3">
          <h2>In the app</h2>
          <ol className="flex flex-col gap-2" style={{ listStyle: "decimal", paddingLeft: 22 }}>
            <li>Sign in at <a href="https://app.getgymbo.com/login">app.getgymbo.com</a>.</li>
            <li>Open Settings, then Account.</li>
            <li>Choose "Delete account &amp; all data".</li>
          </ol>
          <p>"Delete my account" keeps your account recoverable for 30 days: sign in again to restore it. After that it is permanently erased. "Permanently delete now instead" skips the 30 days.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>By email</h2>
          <p>Write to <a href="mailto:grievance@getgymbo.com?subject=Delete%20my%20Gymbo%20account">grievance@getgymbo.com</a> with the subject "Delete my Gymbo account". If you email us, we aim to respond within 30 days. We reply with the steps to delete your account in the app.</p>
          <p>Signed up with a phone number? Sign in with the one-time code sent to that number, then delete in the app. We never ask for ID documents by email. If you cannot sign in at all, email us the phone number on your account.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>What gets deleted</h2>
          <ul>
            <li>Your trainer profile, brand and packages</li>
            <li>Your clients: names, phone numbers, notes, photos and files</li>
            <li>Payment records, class balances, punches and schedule</li>
            <li>Your sign-in account</li>
            <li>The plan and subscription records Gymbo keeps, including Razorpay's subscription ID</li>
          </ul>
          <p>A live web subscription is cancelled so it does not charge again.</p>
          <p>An App Store subscription is not cancelled. Apple keeps charging until you cancel it: on your iPhone, open Settings, tap your name, then Subscriptions, and cancel Gymbo.</p>
        </section>

        <section className="flex flex-col gap-3">
          <h2>What we keep</h2>
          <p>Some records stay after deletion: Razorpay keeps its own payment records, and we keep a record that you turned AI on or off, for up to one year. Sign-in and SMS delivery records expire on their own schedule (the longest is 365 days). Emails and system backups may keep copies for longer. Ask us if you want details.</p>
          <p>If you joined the waitlist or requested access, we keep that database record for up to 180 days after your request or our last contact, whichever is later. The emails sent then are kept until we delete them.</p>
          <p>Want a copy of your client list? Export it at <a href="https://app.getgymbo.com/">app.getgymbo.com</a>, Settings, Data &amp; privacy, before you delete.</p>
          <p><a href="/privacy/">Privacy policy</a></p>
        </section>
      </Prose>
    </PageShell>
  );
}
