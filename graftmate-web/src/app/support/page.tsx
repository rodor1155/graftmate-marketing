import type { Metadata } from "next";
import Link from "next/link";
import { LegalPageLinks } from "@/components/layout/LegalPageLinks";
import { LEGAL_ENTITY, legalEntityDescription } from "@/lib/legal";

const ROUTE = "/support";
const SUPPORT_EMAIL = "support@graftmate.net";

export const metadata: Metadata = {
  title: "Support | GraftMate",
  description: `Get help with GraftMate. Email ${SUPPORT_EMAIL} and we aim to reply within one working day. Operated by ${legalEntityDescription()}.`,
  alternates: {
    canonical: `https://graftmate.net${ROUTE}`,
  },
};

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
        Support
      </h1>
      <p className="mt-4 text-muted leading-relaxed">
        GraftMate is operated by <strong>{LEGAL_ENTITY.name}</strong> (
        {LEGAL_ENTITY.status}). If you need help with your account, billing, or
        how to use the product, the fastest way to reach us is by email.
      </p>

      <div className="mt-10 space-y-10 text-muted [&_a]:text-secondary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground [&_p]:leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1">
        <section>
          <h2>How to get help</h2>
          <p>
            Email us at{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. We aim to
            reply within <strong>one working day</strong> (UK business days).
          </p>
          <p>
            For data protection or DPA enquiries, use{" "}
            <a href="mailto:hello@graftmate.net">hello@graftmate.net</a> as
            described in our <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </section>

        <section>
          <h2>What to include</h2>
          <p>So we can help quickly, please include:</p>
          <ul>
            <li>Your business name (as shown on your GraftMate account).</li>
            <li>
              What you were doing when the issue occurred (for example,
              creating a quote or sending an invoice).
            </li>
            <li>A screenshot if it helps show the problem.</li>
          </ul>
        </section>

        <section>
          <h2>Helpful links</h2>
          <ul>
            <li>
              <Link href="/guides">Guides</Link> — step-by-step articles on
              quotes, CIS, and running your trade business.
            </li>
            <li>
              <Link href="/pricing">Pricing &amp; FAQ</Link> — plans, billing,
              and common questions.
            </li>
            <li>
              <Link href="/terms">Terms &amp; Conditions</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/dpa">Data Processing Addendum</Link>
            </li>
          </ul>
        </section>

        <section>
          <h2>Contact address</h2>
          <p>
            <strong>{LEGAL_ENTITY.name}</strong>
            <br />
            {LEGAL_ENTITY.addressLines.map((line) => (
              <span key={line}>
                {line}
                <br />
              </span>
            ))}
          </p>
        </section>
      </div>

      <div className="mt-12 border-t border-border-subtle pt-8">
        <LegalPageLinks />
      </div>
    </div>
  );
}