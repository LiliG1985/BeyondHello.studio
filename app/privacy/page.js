import Link from "next/link";
import PageBanner from "@/components/PageBanner";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Beyond Hello collects, uses and protects the personal information you share through this website.";
const LAST_UPDATED = "12 December 2026";
const EMAIL = "hello@beyondhello.studio";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "website",
    url: "/privacy",
    siteName: "Beyond Hello",
    title: `${TITLE} · Beyond Hello`,
    description: DESCRIPTION,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} · Beyond Hello`,
    description: DESCRIPTION,
  },
};

const SECTIONS = [
  {
    heading: "Who we are",
    body: [
      "Beyond Hello is a website design and build studio based in Dubai, United Arab Emirates, working with clients in the UAE and worldwide. In this policy, \"we\", \"us\" and \"our\" mean Beyond Hello, and \"you\" means anyone who visits beyondhello.studio or gets in touch with us through it.",
      "We are responsible for the personal information described here. We aim to handle it in line with the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021) and, where it applies to you, the UK and EU GDPR.",
    ],
  },
  {
    heading: "What we collect",
    body: ["We only collect what you choose to give us, plus the basic technical details any website needs to work:"],
    list: [
      "Contact and enquiry forms: your name, email address and message.",
      "Booking requests: your name, email address, company name, preferred date, time zone, the package you're interested in and any project details you share.",
      "Payments: if you pay a deposit, your payment is handled by Stripe. We see your name, email address and the amount paid, but we never see or store your full card details.",
      "WhatsApp and email: if you message us directly, we receive your name, number or email address and whatever you choose to send.",
      "Technical data: our hosting provider automatically records standard server logs (such as IP address, browser type and the pages requested) to keep the site secure and running.",
    ],
  },
  {
    heading: "How we use it",
    list: [
      "To reply to your enquiry and talk through your project.",
      "To scope, quote for and deliver the work you book with us.",
      "To take deposits and send invoices.",
      "To keep records we are required to keep for tax and accounting.",
      "To keep the website secure and fix problems.",
    ],
    body2: [
      "We do not sell your information, and we do not use it for advertising. We'll only send you updates or marketing if you've asked us to, and you can ask us to stop at any time.",
    ],
  },
  {
    heading: "Our legal basis",
    body: [
      "We use your information because you've asked us to (for example, by sending an enquiry or booking a call), because we need it to carry out a contract with you, because the law requires it (such as keeping financial records), or because we have a legitimate interest in running and protecting our business in a way that doesn't override your rights.",
    ],
  },
  {
    heading: "Who we share it with",
    body: ["We use a small number of trusted services to run the site and the business. They only process your information on our behalf:"],
    list: [
      "Vercel, which hosts this website.",
      "Web3Forms, which delivers contact and booking form messages to our inbox.",
      "Stripe, which processes deposit payments securely.",
      "Resend, which sends booking notification emails.",
      "Google, for email and calendar scheduling.",
      "WhatsApp (Meta), if you choose to contact us there.",
    ],
    body2: [
      "Some of these providers store data outside the UAE, including in the United States and Europe. Where that happens, we rely on their published security and data protection safeguards. We may also share information if the law requires it.",
    ],
  },
  {
    heading: "Cookies",
    body: [
      "This website does not use advertising or tracking cookies, and we don't run third-party analytics. Our payment provider, Stripe, may set strictly necessary cookies on its own checkout pages to keep payments secure and prevent fraud.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep enquiries that don't turn into a project for up to 12 months, then delete them. For clients, we keep project and billing records for as long as we work together and then for up to 5 years afterwards, as required for tax and accounting in the UAE.",
    ],
  },
  {
    heading: "Keeping it safe",
    body: [
      "The website runs over a secure (HTTPS) connection, and we only use reputable providers with strong security. Access to your information is limited to the people who need it to work on your project. No method of sending data over the internet is completely secure, but we take reasonable steps to protect it.",
    ],
  },
  {
    heading: "Your rights",
    body: ["Depending on where you live, you can ask us to:"],
    list: [
      "Tell you what personal information we hold about you and send you a copy.",
      "Correct anything that's wrong or out of date.",
      "Delete your information, where we don't need to keep it by law.",
      "Stop or limit how we use it, or object to a particular use.",
      "Withdraw any consent you've given.",
    ],
    body2: [
      `To do any of these, email ${EMAIL}. We'll reply within 30 days. If you're unhappy with how we've handled your information, you can also complain to the data protection authority where you live.`,
    ],
  },
  {
    heading: "Children",
    body: [
      "Our services are for businesses and adults. We don't knowingly collect information from anyone under 18.",
    ],
  },
  {
    heading: "Links to other sites",
    body: [
      "Our portfolio links to client websites and our social media pages. We aren't responsible for how those sites handle your information, so please read their own privacy policies.",
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be on this page, with the date it was last updated at the top.",
    ],
  },
];

function Paragraphs({ items }) {
  return (items || []).map((p) => (
    <p key={p} className="mt-3 leading-relaxed text-muted">
      {p}
    </p>
  ));
}

export default function PrivacyPage() {
  return (
    <main className="pb-14">
      <PageBanner
        eyebrow="Legal"
        title="Privacy Policy"
        subtitle="How we collect, use and look after your personal information. Plain English, no small print."
        image="/images/page-banner.jpg"
      />

      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/60">
          Last updated: {LAST_UPDATED}
        </p>

        <div className="mt-8 flex flex-col divide-y divide-line border-t border-line">
          {SECTIONS.map((s, i) => (
            <section key={s.heading} className="py-8">
              <h2 className="flex items-baseline gap-3 font-body text-lg font-bold">
                <span className="font-display text-sm text-paper/30">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              <Paragraphs items={s.body} />
              {s.list && (
                <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-paper/90">
                  {s.list.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-0.5 shrink-0 text-pink">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              <Paragraphs items={s.body2} />
            </section>
          ))}

          <section className="py-8">
            <h2 className="font-body text-lg font-bold">Contact us</h2>
            <p className="mt-3 leading-relaxed text-muted">
              Questions about this policy or your information? Email{" "}
              <a href={`mailto:${EMAIL}`} className="text-paper underline underline-offset-2 hover:text-pink">
                {EMAIL}
              </a>{" "}
              or message us on{" "}
              <a
                href="https://wa.me/971552537712"
                target="_blank"
                rel="noreferrer"
                className="text-paper underline underline-offset-2 hover:text-pink"
              >
                WhatsApp
              </a>
              . Beyond Hello, Dubai, United Arab Emirates.
            </p>
            <Link href="/contact" className="btn-secondary mt-6 w-fit text-sm">
              Get in touch →
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
