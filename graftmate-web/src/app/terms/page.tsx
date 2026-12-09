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
  title: "Terms & Conditions | GraftMate",
  description: `Terms and Conditions for using GraftMate, operated by ${legalEntityDescription()}. Governing law: England and Wales.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Terms &amp; Conditions
      </h1>
      <p className="mt-4 text-sm text-muted-dim">
        Last updated: {LEGAL_LAST_UPDATED}
      </p>

      <div className="mt-10 space-y-10 text-muted [&_a]:text-secondary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
        <section>
          <h2>1. About These Terms</h2>
          <p>
            GraftMate is a software-as-a-service platform for UK tradespeople,
            operated by <strong>{LEGAL_ENTITY.name}</strong> (
            {LEGAL_ENTITY.status}) (&ldquo;we&rdquo;, &ldquo;us&rdquo;, or
            &ldquo;our&rdquo;). These Terms &amp; Conditions
            (&ldquo;Terms&rdquo;) govern your use of GraftMate.
          </p>
          <p>
            By creating an account or using GraftMate, you agree to be bound by
            these Terms. If you do not agree, you must not use the service.
            Please also read our{" "}
            <Link href="/privacy">Privacy Policy</Link> and our UK GDPR Article
            28 <Link href="/dpa">Data Processing Addendum</Link> (&ldquo;DPA&rdquo;),
            each incorporated into these Terms by reference. Where you process
            personal data of your clients or other third parties through
            GraftMate, the DPA sets out our respective obligations as controller
            and processor.
          </p>
          <p>
            For questions about these Terms, contact us at{" "}
            <a href={`mailto:${LEGAL_CONTACT_EMAIL}`}>{LEGAL_CONTACT_EMAIL}</a>{" "}
            (support:{" "}
            <a href={`mailto:${LEGAL_SUPPORT_EMAIL}`}>
              {LEGAL_SUPPORT_EMAIL}
            </a>
            ).
          </p>
        </section>

        <section>
          <h2>2. Service Description</h2>
          <p>
            GraftMate is an AI-powered job management platform designed for UK
            sole traders and small teams. The service includes:
          </p>
          <ul>
            <li>
              AI-assisted quote generation — describe a job and GraftMate
              produces a professional draft quote you can review and send.
            </li>
            <li>
              Unified inbox — manage email messages (and optional WhatsApp where
              enabled) from a single interface, linked to clients and jobs.
            </li>
            <li>
              Client management — store contact details, addresses, job history,
              and notes.
            </li>
            <li>
              Invoicing — generate VAT-ready invoices from accepted quotes.
            </li>
            <li>
              Optional integrations — such as Gmail, calendar, Xero, and
              accounting or filing features where you choose to enable them.
            </li>
          </ul>
          <p>
            We reserve the right to add, modify, or remove features at any time.
            Where a material change affects paid features, we will give
            reasonable notice.
          </p>
        </section>

        <section>
          <h2>3. Subscription and Pricing</h2>
          <p>
            GraftMate is offered on a subscription basis. Fees, trials, and any
            applicable VAT or taxes are as shown on our{" "}
            <Link href="/pricing">pricing page</Link> and at checkout.
          </p>
          <p>
            <strong>14-day free trial:</strong> New accounts may receive a trial
            period as described on the pricing page, with no card required where
            stated. After the trial, a paid subscription is required to continue
            using paid features unless we agree otherwise in writing.
          </p>
          <ul>
            <li>
              <strong>Web subscriptions</strong> — billed via Stripe, our payment
              processor, in GBP unless stated otherwise on the pricing page or
              at checkout.
            </li>
            <li>
              <strong>iOS subscriptions</strong> — where you subscribe through
              the GraftMate iOS app, billing is handled by Apple via the App
              Store in-app purchase system. Apple&apos;s terms and refund rules
              apply to those purchases; manage or cancel iOS subscriptions in
              your Apple ID subscription settings.
            </li>
            <li>
              We will give at least 30 days&rsquo; notice of material price
              changes for web subscriptions where we can reasonably do so.
            </li>
            <li>
              You may cancel a web subscription from your account settings.
              Cancellation takes effect at the end of the current billing period
              unless stated otherwise at checkout; refunds are only given where
              required by law or explicitly offered.
            </li>
            <li>
              We reserve the right to suspend or terminate accounts with
              outstanding unpaid balances.
            </li>
          </ul>
        </section>

        <section>
          <h2>4. Account Registration</h2>
          <p>To use GraftMate, you must:</p>
          <ul>
            <li>Be at least 18 years old.</li>
            <li>
              Provide accurate, current, and complete registration information.
            </li>
            <li>
              Keep your login credentials confidential and notify us immediately
              of any suspected unauthorised access.
            </li>
          </ul>
          <p>
            You are responsible for all activity that occurs under your account.
            Each account is for use by a single individual or business entity;
            account sharing is not permitted unless we agree in writing.
          </p>
        </section>

        <section>
          <h2>5. Acceptable Use</h2>
          <p>
            You agree to use GraftMate only for lawful purposes and in
            accordance with these Terms. You must not:
          </p>
          <ul>
            <li>
              Use the service to create, store, or transmit any content that is
              unlawful, fraudulent, defamatory, harassing, or otherwise
              objectionable.
            </li>
            <li>
              Attempt to gain unauthorised access to any part of GraftMate or
              its underlying systems.
            </li>
            <li>
              Reverse-engineer, decompile, or attempt to extract the source code
              of the platform except where permitted by law.
            </li>
            <li>
              Use automated tools, bots, or scripts to scrape or excessively
              query the service in a way that degrades performance for other
              users.
            </li>
            <li>
              Resell, sublicense, or otherwise transfer access to GraftMate
              without our prior written consent.
            </li>
            <li>
              Use the AI features to generate content that could be considered
              spam, misleading, or harmful to recipients.
            </li>
          </ul>
          <p>
            We reserve the right to suspend or terminate accounts that breach
            these acceptable use requirements, without refund except where
            required by law.
          </p>
        </section>

        <section>
          <h2>6. Intellectual Property</h2>
          <p>
            All intellectual property in the GraftMate platform — including
            software, design, trademarks, and content created by us — belongs to{" "}
            {LEGAL_ENTITY.name} or our licensors.
          </p>
          <p>
            You retain ownership of any content you create and store in
            GraftMate (such as your quotes, invoices, client records, and job
            notes). By using the service, you grant us a limited licence to
            process and store that content solely to provide the service to you,
            in accordance with the Privacy Policy and DPA.
          </p>
        </section>

        <section>
          <h2>7. Availability and Downtime</h2>
          <p>
            We aim to keep GraftMate available at all times but we do not
            guarantee uninterrupted access. Planned maintenance, third-party
            service outages (e.g. Supabase, Vercel), or circumstances beyond
            our control may cause temporary unavailability. We will endeavour to
            give advance notice of planned maintenance where possible.
          </p>
        </section>

        <section>
          <h2>8. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by applicable law, {LEGAL_ENTITY.name}{" "}
            shall not be liable for any:
          </p>
          <ul>
            <li>
              Indirect, incidental, special, or consequential losses (including
              loss of revenue, profit, contracts, or data) arising from your use
              of, or inability to use, GraftMate.
            </li>
            <li>
              Loss or damage caused by errors or inaccuracies in AI-generated
              content (such as quote drafts) — you are responsible for reviewing
              all output before sending it to clients.
            </li>
            <li>
              Loss or damage resulting from unauthorised access to your account
              due to your failure to keep credentials secure.
            </li>
          </ul>
          <p>
            Our total aggregate liability to you for any claims arising out of
            or related to these Terms or your use of GraftMate shall not exceed
            the total subscription fees paid by you in the three months
            immediately preceding the claim.
          </p>
          <p>
            Nothing in these Terms excludes or limits liability for death or
            personal injury caused by negligence, fraud or fraudulent
            misrepresentation, or any other liability that cannot be excluded by
            law.
          </p>
        </section>

        <section>
          <h2>9. Termination</h2>
          <p>
            Either party may terminate this agreement at any time. You may close
            your account via the account settings page; we may suspend or
            terminate your account if you breach these Terms or if we decide to
            discontinue the service (with reasonable notice).
          </p>
          <p>
            On termination, your right to access GraftMate ceases. We will
            retain your data for a limited period after termination in
            accordance with our Privacy Policy and DPA, after which it will be
            deleted or returned as described there.
          </p>
        </section>

        <section>
          <h2>10. Changes to These Terms</h2>
          <p>
            We may update these Terms from time to time. We will post the
            revised Terms on this page with an updated &ldquo;last updated&rdquo;
            date and, for material changes, notify you by email at least 14 days
            in advance where practicable. Continued use of GraftMate after the
            effective date of updated Terms constitutes acceptance.
          </p>
        </section>

        <section>
          <h2>11. Governing Law</h2>
          <p>
            These Terms are governed by and construed in accordance with the
            laws of <strong>England and Wales</strong>. Any disputes arising
            from or related to these Terms or your use of GraftMate shall be
            subject to the exclusive jurisdiction of the courts of England and
            Wales.
          </p>
        </section>

        <section>
          <h2>12. Contact</h2>
          <p>
            For questions about these Terms, please contact {LEGAL_ENTITY.name}{" "}
            at:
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
              <strong>Address:</strong> {LEGAL_ENTITY.addressLines.join(", ")}
            </li>
          </ul>
        </section>
      </div>

      <div className="mt-12 border-t border-border-subtle pt-8">
        <LegalPageLinks />
      </div>
    </div>
  );
}