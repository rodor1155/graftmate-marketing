import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLinks } from "@/components/layout/LegalPageLinks";
import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_ENTITY,
  LEGAL_LAST_UPDATED,
  LEGAL_SUPPORT_EMAIL,
  legalEntityDescription,
} from "@/lib/legal";

export const metadata: Metadata = {
  title: "Privacy Policy | GraftMate",
  description: `Privacy Policy for GraftMate, operated by ${legalEntityDescription()}. How we collect, use, and protect personal data under UK GDPR.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-muted-dim">
        Last updated: {LEGAL_LAST_UPDATED}
      </p>

      <div className="prose-custom mt-10 space-y-10 text-muted [&_a]:text-secondary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
        <section>
          <h2>1. Who We Are</h2>
          <p>
            GraftMate is operated by <strong>{LEGAL_ENTITY.name}</strong> (
            {LEGAL_ENTITY.status}). References to &ldquo;we&rdquo;,
            &ldquo;us&rdquo;, or &ldquo;our&rdquo; in this policy refer to{" "}
            {LEGAL_ENTITY.name}.
          </p>
          <p>
            <strong>Controller and processor roles.</strong> For your GraftMate
            account, billing, and our operation of the platform, we act as a{" "}
            <strong>data controller</strong> under UK GDPR. When you store or
            process personal data about your clients, suppliers, or other third
            parties in GraftMate, you are typically the <strong>controller</strong>{" "}
            for that data and we act as your <strong>processor</strong>, as set
            out in our UK GDPR Article 28{" "}
            <Link href="/dpa">Data Processing Addendum</Link> (&ldquo;DPA&rdquo;),
            which forms part of our contract with you. See also our{" "}
            <Link href="/terms">Terms &amp; Conditions</Link>.
          </p>
          <p>
            If you have questions about how we handle personal data, contact us
            at{" "}
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>{" "}
            (support:{" "}
            <a href={`mailto:${LEGAL_SUPPORT_EMAIL}`}>
              {LEGAL_SUPPORT_EMAIL}
            </a>
            ).
          </p>
        </section>

        <section>
          <h2>2. Personal Data We Collect</h2>
          <p>
            When you register for or use GraftMate, we may collect the following
            categories of personal data:
          </p>
          <ul>
            <li>
              <strong>Identity data</strong> — your name and business name.
            </li>
            <li>
              <strong>Contact data</strong> — your email address, phone number,
              and business address.
            </li>
            <li>
              <strong>Job and trade details</strong> — your trade type and
              information about the jobs you manage through the platform.
            </li>
            <li>
              <strong>Client and third-party data</strong> — contact details,
              addresses, job notes, messages, and other information you choose
              to store about your customers and contacts (you are responsible
              for having a lawful basis to collect and upload this data).
            </li>
            <li>
              <strong>Financial data</strong> — subscription and payment
              metadata processed via Stripe or Apple App Store in-app purchases
              (we do not store full card numbers).
            </li>
            <li>
              <strong>Usage data</strong> — how you interact with GraftMate,
              including features used and session activity.
            </li>
            <li>
              <strong>Communications data</strong> — support requests and
              correspondence with us; email or optional WhatsApp content you
              connect to the service.
            </li>
            <li>
              <strong>Integration data</strong> — OAuth tokens and connection
              metadata for optional integrations (e.g. Gmail, Xero), stored
              securely server-side.
            </li>
          </ul>
          <p>
            We only collect data that is necessary to provide GraftMate, to
            comply with law, or as you instruct through optional features.
          </p>
        </section>

        <section>
          <h2>3. How We Use Your Data</h2>
          <p>We use personal data for the following purposes:</p>
          <ul>
            <li>To create and manage your GraftMate account.</li>
            <li>
              To provide the GraftMate service, including AI-assisted quote
              generation, unified inbox, client management, invoicing, and
              optional integrations you enable.
            </li>
            <li>
              To process subscription payments (Stripe on the web, Apple on iOS)
              and maintain billing history.
            </li>
            <li>
              To send transactional emails via Resend (e.g. account
              confirmations, security notices, and notifications you configure).
            </li>
            <li>
              To operate optional channels you connect (e.g. Twilio for
              WhatsApp, Google for Gmail) solely to deliver those features.
            </li>
            <li>
              To monitor reliability and security, including error reporting via
              Sentry where enabled.
            </li>
            <li>
              To improve and develop GraftMate using aggregated and anonymised
              analytics where permitted (see section 6 for marketing-site
              cookies).
            </li>
            <li>To respond to support queries and legal requests.</li>
            <li>To comply with applicable law and legal obligations.</li>
          </ul>
          <p>
            The legal basis for processing is primarily performance of a
            contract with you, our legitimate interests in running and improving
            a secure B2B service, compliance with law, and your consent where
            required (e.g. optional analytics on the marketing site).
          </p>
        </section>

        <section>
          <h2>4. Data Storage</h2>
          <p>
            Your data is stored using <strong>Supabase</strong> (database,
            authentication, and file storage). Our primary Supabase project is
            hosted in the <strong>European Union</strong>. Supabase uses
            encryption in transit and at rest and industry-standard access
            controls.
          </p>
          <p>
            We retain personal data for as long as your account is active or as
            needed to provide the service. If you close your account, we delete
            or anonymise data within a reasonable period unless we must retain
            it by law or as described in the DPA.
          </p>
        </section>

        <section>
          <h2>5. Sub-Processors</h2>
          <p>
            We use trusted sub-processors who process personal data on our
            instructions, under contracts consistent with UK GDPR Article 28.
            The current list includes:
          </p>
          <ul>
            <li>
              <strong>Supabase</strong> — database, authentication, and storage
              (EU hosting for our primary project).
            </li>
            <li>
              <strong>Vercel</strong> — hosting and delivery of the marketing
              site and GraftMate application infrastructure.
            </li>
            <li>
              <strong>Stripe</strong> — web subscription and payment processing
              (PCI DSS-compliant; card data handled by Stripe).
            </li>
            <li>
              <strong>Apple App Store</strong> — in-app purchase and
              subscription billing for the GraftMate iOS app (Apple processes
              payment and subscription data under its own policies).
            </li>
            <li>
              <strong>Resend</strong> — transactional email delivery.
            </li>
            <li>
              <strong>AI providers</strong> — including providers such as
              Anthropic and others we use to power AI-assisted quoting, parsing,
              and filing features. We send only the text and context needed for
              the feature you use; data handling is governed by our agreements
              with those providers and their published policies.
            </li>
            <li>
              <strong>Twilio</strong> — optional WhatsApp messaging when you
              enable that integration.
            </li>
            <li>
              <strong>Google</strong> — optional Gmail (and related Google)
              integration when you connect your account via OAuth.
            </li>
            <li>
              <strong>Sentry</strong> — error monitoring and diagnostics to
              improve reliability (may include technical metadata and limited
              session context).
            </li>
          </ul>
          <p>
            We do not sell personal data. Sub-processors may not use your data
            for their own marketing purposes. Material changes to sub-processors
            are addressed in the DPA.
          </p>
        </section>

        <section>
          <h2>6. Xero Integration (One-Way Push)</h2>
          <p>
            If you connect Xero, GraftMate offers a <strong>one-way push</strong>{" "}
            to Xero: invoices, contacts, or related records are sent to your
            Xero organisation only when <strong>you instruct</strong> us to (for
            example by confirming a sync or push action). We do not continuously
            import your Xero ledger into GraftMate through this integration.
          </p>
          <ul>
            <li>
              Data pushed to Xero is transmitted using Xero&apos;s APIs under
              your authorisation; it is <strong>not sent to AI providers</strong>{" "}
              for quote generation or filing features.
            </li>
            <li>
              OAuth tokens and connection metadata are stored <strong>
                server-side
              </strong>{" "}
              with access controls; we do not expose long-lived tokens to the
              browser.
            </li>
            <li>
              You can <strong>disconnect Xero</strong> at any time in GraftMate
              Settings, which revokes our ability to push on your behalf until
              you reconnect.
            </li>
          </ul>
          <p>
            Xero acts as an independent controller for data in your Xero account;
            see Xero&apos;s privacy notice for how they process data on their
            side.
          </p>
        </section>

        <section id="cookies">
          <h2>7. Cookies</h2>
          <p>
            This section describes cookies and similar technologies on{" "}
            <strong>graftmate.net</strong> (the marketing site). The GraftMate
            application uses additional essential cookies for sign-in and
            features; those are listed below for reference.
          </p>
          <p>
            Under UK PECR and UK GDPR, we ask for consent before setting optional
            analytics on the marketing site. When you first visit graftmate.net,
            a cookie banner offers equally prominent <strong>Accept</strong> and{" "}
            <strong>Reject</strong> choices. You can change your choice via{" "}
            <strong>Cookie settings</strong> in the site footer.
          </p>
          <p>
            <strong>Strictly necessary storage</strong> — we store your analytics
            choice under <code>graftmate_analytics_consent</code> in{" "}
            <code>localStorage</code> to honour Accept or Reject.
          </p>
          <p>
            <strong>Analytics (consent required on graftmate.net)</strong> — if
            you accept analytics, we may load Google Analytics 4 and Vercel Web
            Analytics as described in our cookie banner. We use Google Consent
            Mode with analytics storage denied until you accept.
          </p>
          <p>
            <strong>Essential cookies (GraftMate app)</strong>:
          </p>
          <ul>
            <li>
              <code>sb-…-auth-token</code> — Supabase session cookies.
            </li>
            <li>
              <code>graftmate_native_shell</code> — marks a session from the
              GraftMate iOS app.
            </li>
            <li>
              <code>gmail_oauth_state</code> and related short-lived OAuth state
              cookies while you connect Gmail or calendar providers.
            </li>
          </ul>
        </section>

        <section>
          <h2>8. International Transfers</h2>
          <p>
            Some sub-processors may process data outside the UK. Where required,
            we rely on appropriate safeguards such as the UK International Data
            Transfer Agreement (IDTA) or equivalent mechanisms described in the{" "}
            <Link href="/dpa">DPA</Link>.
          </p>
        </section>

        <section>
          <h2>9. Your Rights Under UK GDPR</h2>
          <p>
            As a data subject, you have rights including access, rectification,
            erasure, restriction, objection, and data portability, subject to
            legal exceptions. To exercise rights relating to data we control,
            email{" "}
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>.
            We respond within one month in most cases.
          </p>
          <p>
            For data you control about your clients, you are responsible for
            handling their requests; we assist you as processor under the DPA.
          </p>
          <p>
            You may lodge a complaint with the{" "}
            <a
              href="https://ico.org.uk"
              target="_blank"
              rel="noopener noreferrer"
            >
              Information Commissioner&apos;s Office (ICO)
            </a>
            .
          </p>
        </section>

        <section>
          <h2>10. Data Security</h2>
          <p>
            We implement technical and organisational measures including HTTPS,
            encryption at rest where supported by our infrastructure, access
            controls, and monitoring. No method of transmission or storage is
            completely secure; please use strong passwords and protect your
            devices.
          </p>
        </section>

        <section>
          <h2>11. Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will post
            changes on this page with an updated date. For significant changes,
            we will notify you by email or in-app notice where appropriate.
          </p>
        </section>

        <section>
          <h2>12. Contact</h2>
          <p>
            Questions about this Privacy Policy or how {LEGAL_ENTITY.name}{" "}
            handles personal data:
          </p>
          <ul>
            <li>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>
                {LEGAL_CONTACT_EMAIL}
              </a>
            </li>
            <li>
              <strong>Support:</strong>{" "}
              <a href={`mailto:${LEGAL_SUPPORT_EMAIL}`}>
                {LEGAL_SUPPORT_EMAIL}
              </a>
            </li>
            <li>
              <strong>Entity:</strong> {LEGAL_ENTITY.name} ({LEGAL_ENTITY.status}
              )
            </li>
            <li>
              <strong>Address:</strong> {LEGAL_ENTITY.addressLines.join(", ")}
            </li>
          </ul>
          <p className="mt-4">
            Related documents:{" "}
            <Link href="/terms">Terms &amp; Conditions</Link> &middot;{" "}
            <Link href="/dpa">Data Processing Addendum</Link>
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-border-subtle pt-8">
        <LegalPageLinks />
      </div>
    </div>
  );
}