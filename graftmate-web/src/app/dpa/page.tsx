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
  title: "Data Processing Addendum | GraftMate",
  description: `UK GDPR Article 28 Data Processing Addendum between you and ${legalEntityDescription()} for GraftMate.`,
};

export default function DpaPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Data Processing Addendum
      </h1>
      <p className="mt-2 text-sm text-muted-dim">
        UK GDPR Article 28 &middot; Version {LEGAL_LAST_UPDATED}
      </p>
      <p className="mt-2 text-sm text-muted-dim">
        Last updated: {LEGAL_LAST_UPDATED}
      </p>

      <div className="mt-10 space-y-10 text-muted [&_a]:text-secondary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
        <section>
          <h2>1. Introduction and Incorporation</h2>
          <p>
            This Data Processing Addendum (&ldquo;DPA&rdquo;) forms part of the
            agreement between you (&ldquo;Customer&rdquo;, &ldquo;Controller&rdquo;)
            and <strong>{LEGAL_ENTITY.name}</strong> ({LEGAL_ENTITY.status})
            (&ldquo;GraftMate&rdquo;, &ldquo;Processor&rdquo;) governing use of
            the GraftMate service. It is incorporated by reference into our{" "}
            <Link href="/terms">Terms &amp; Conditions</Link> and should be read
            with our <Link href="/privacy">Privacy Policy</Link>.
          </p>
          <p>
            By using GraftMate to store or process personal data about your
            clients, contacts, or other third parties, you agree to this DPA.
            If you do not agree, you must not upload or process such personal
            data through GraftMate.
          </p>
        </section>

        <section>
          <h2>2. Parties and Roles</h2>
          <ul>
            <li>
              <strong>Customer</strong> — the business or individual with a
              GraftMate account who determines the purposes and means of
              processing personal data relating to their clients and contacts
              (&ldquo;Customer Personal Data&rdquo;).
            </li>
            <li>
              <strong>GraftMate / Processor</strong> — {LEGAL_ENTITY.name},
              which processes Customer Personal Data on documented instructions
              from Customer solely to provide GraftMate.
            </li>
          </ul>
          <p>
            For account, billing, and platform-operation data about Customer,
            GraftMate acts as controller as described in the Privacy Policy.
          </p>
        </section>

        <section>
          <h2>3. Subject Matter, Duration, Nature, and Purpose</h2>
          <p>
            <strong>Subject matter:</strong> provision of the GraftMate B2B SaaS
            platform (quotes, jobs, clients, inbox, invoicing, and related
            features).
          </p>
          <p>
            <strong>Duration:</strong> for as long as Customer has an active
            subscription or account using the service, and until deletion or
            return of Customer Personal Data as set out below.
          </p>
          <p>
            <strong>Nature and purpose of processing:</strong> storage,
            organisation, retrieval, transmission, and other processing
            necessary to host Customer Personal Data, run features Customer
            enables, deliver notifications Customer configures, and provide
            support and security for the service.
          </p>
        </section>

        <section>
          <h2>4. Types of Personal Data and Categories of Data Subjects</h2>
          <p>
            <strong>Types of personal data</strong> (as determined by Customer)
            may include:
          </p>
          <ul>
            <li>Names, business names, contact details, and addresses.</li>
            <li>
              Job descriptions, quotes, invoices, notes, and communications
              linked to jobs.
            </li>
            <li>
              Message content from email or optional channels (e.g. WhatsApp)
              Customer connects.
            </li>
            <li>
              Other personal data Customer chooses to upload or generate in
              GraftMate.
            </li>
          </ul>
          <p>
            <strong>Data subjects</strong> may include Customer&apos;s clients,
            prospects, suppliers, employees, and other individuals whose data
            Customer stores in GraftMate.
          </p>
        </section>

        <section>
          <h2>5. Documented Instructions</h2>
          <p>
            Processor shall process Customer Personal Data only on documented
            instructions from Customer, including as set out in the Terms,
            this DPA, Customer&apos;s use of in-product settings, and
            documented support requests — unless required by UK or EU law to
            process without such instructions (in which case Processor shall
            inform Customer unless prohibited by law).
          </p>
          <p>
            Customer instructs Processor to use sub-processors listed in the
            Privacy Policy and section 8 below, subject to this DPA.
          </p>
        </section>

        <section>
          <h2>6. Confidentiality</h2>
          <p>
            Processor ensures that persons authorised to process Customer
            Personal Data are bound by confidentiality obligations or are under
            an appropriate statutory duty of confidence.
          </p>
        </section>

        <section>
          <h2>7. Security Measures</h2>
          <p>
            Taking into account the state of the art, costs, and nature of
            processing, Processor implements appropriate technical and
            organisational measures to protect Customer Personal Data, including
            substantially:
          </p>
          <ul>
            <li>Encryption in transit (HTTPS/TLS) for service access.</li>
            <li>
              Encryption at rest and access controls on infrastructure provided
              by our hosting and database providers.
            </li>
            <li>
              Authentication, session management, and permission models within
              the application.
            </li>
            <li>
              Monitoring, logging, and incident response procedures, including
              use of tools such as Sentry for error diagnostics.
            </li>
            <li>
              Restricting access to production systems to personnel who need it
              for support and operations.
            </li>
          </ul>
          <p>
            Customer is responsible for securing their account credentials and
            devices and for configuring integrations (e.g. Gmail, Xero, WhatsApp)
            appropriately.
          </p>
        </section>

        <section>
          <h2>8. Sub-Processors</h2>
          <p>
            Customer authorises Processor to engage sub-processors to support
            the service. The current sub-processor categories are described in
            our <Link href="/privacy">Privacy Policy</Link>, including Supabase
            (EU), Vercel, Stripe, Apple App Store IAP, Resend, AI providers used
            for quoting and filing features, Twilio (optional WhatsApp), Google
            (optional Gmail), and Sentry.
          </p>
          <p>
            Processor imposes data protection obligations on sub-processors
            that are no less protective than this DPA. Processor remains liable
            to Customer for sub-processor performance of Processor obligations.
          </p>
          <p>
            Processor will provide reasonable advance notice of intended
            additions or replacements of sub-processors (for example by updating
            the Privacy Policy and, where material, notifying Customer by email
            or in-app notice). Customer may object on reasonable data-protection
            grounds within 14 days of notice; if the parties cannot resolve the
            objection, Customer may terminate the affected service or account in
            accordance with the Terms.
          </p>
        </section>

        <section>
          <h2>9. International Transfers</h2>
          <p>
            Where sub-processors process Customer Personal Data outside the UK,
            Processor ensures appropriate safeguards under UK GDPR, which may
            include the UK International Data Transfer Agreement (IDTA) and any
            required UK Addendum, or other lawful transfer mechanisms recognised
            in the UK.
          </p>
        </section>

        <section>
          <h2>10. Personal Data Breach</h2>
          <p>
            Processor shall notify Customer without undue delay after becoming
            aware of a personal data breach affecting Customer Personal Data,
            with a target of notification within <strong>48 hours</strong> where
            feasible. Notification shall include, to the extent known, the nature
            of the breach, likely consequences, and measures taken or proposed.
            Processor shall cooperate with Customer and provide reasonable
            assistance to meet Customer&apos;s obligations under UK GDPR.
          </p>
        </section>

        <section>
          <h2>11. Assistance with Data Subject Rights and DPIAs</h2>
          <p>
            Processor shall assist Customer, taking into account the nature of
            processing and information available to Processor, with:
          </p>
          <ul>
            <li>
              Responding to data subject requests (access, rectification, erasure,
              restriction, portability, objection) relating to Customer Personal
              Data, where Customer cannot fulfil the request through the product
              and requests Processor support in writing.
            </li>
            <li>
              Data protection impact assessments and prior consultations with
              supervisory authorities where Customer is required to carry them out
              and requests Processor assistance.
            </li>
          </ul>
          <p>
            Processor may charge reasonable fees for extensive assistance beyond
            standard product features, unless the assistance is required due to
            Processor&apos;s breach of this DPA.
          </p>
        </section>

        <section>
          <h2>12. Deletion or Return on Termination</h2>
          <p>
            On termination or expiry of the service, Customer may export data
            using available product features where offered. Within a reasonable
            period after termination, Processor shall delete Customer Personal
            Data (including backups within normal rotation cycles), unless UK
            law requires retention. Processor may retain anonymised or aggregated
            data that cannot identify data subjects.
          </p>
        </section>

        <section>
          <h2>13. Audit and Information</h2>
          <p>
            Processor shall make available to Customer information reasonably
            necessary to demonstrate compliance with this DPA and shall allow
            for audits or inspections by Customer or an independent auditor
            appointed by Customer, no more than once per year except following a
            material breach, on reasonable notice, during business hours, and
            subject to confidentiality and security requirements. Processor may
            satisfy audit obligations through third-party certifications or
            summaries where appropriate.
          </p>
        </section>

        <section>
          <h2>14. Governing Law</h2>
          <p>
            This DPA is governed by the laws of <strong>England and Wales</strong>
            . The courts of England and Wales have exclusive jurisdiction, without
            prejudice to mandatory rights of data subjects or supervisory
            authorities.
          </p>
        </section>

        <section>
          <h2>15. Contact</h2>
          <p>
            Data protection and DPA enquiries:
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
              <strong>Processor:</strong> {LEGAL_ENTITY.name} (
              {LEGAL_ENTITY.status})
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