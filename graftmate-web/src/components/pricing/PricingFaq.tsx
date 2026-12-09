import {
  FAQ_AFTER_TRIAL_ANSWER,
  FAQ_AFTER_TRIAL_QUESTION,
  FAQ_CHRISTMAS_OFFER_ANSWER,
  FAQ_CHRISTMAS_OFFER_QUESTION,
} from "@/lib/promo";

const faqs = [
  {
    question: FAQ_AFTER_TRIAL_QUESTION,
    answer: FAQ_AFTER_TRIAL_ANSWER,
  },
  {
    question: FAQ_CHRISTMAS_OFFER_QUESTION,
    answer: FAQ_CHRISTMAS_OFFER_ANSWER,
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. Cancel from your account settings whenever you like. There are no long-term contracts or cancellation fees.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes — a 14-day free trial from sign-up, with no card needed. After that, GraftMate Pro is £29.99/month if you choose to subscribe.",
  },
  {
    question: "Is VAT included?",
    answer:
      "All prices include VAT. Rodor Technologies is not VAT registered, so no VAT is added at checkout.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "On the web, pay by card (including Apple Pay and Google Pay) via Stripe. On iPhone, subscribe through Apple in-app purchase on the App Store.",
  },
];

export function PricingFaq() {
  return (
    <section className="border-t border-border-subtle pt-16">
      <h2 className="font-display text-2xl font-bold text-foreground">
        Frequently asked questions
      </h2>
      <dl className="mt-8 space-y-8">
        {faqs.map((faq) => (
          <div key={faq.question}>
            <dt className="font-display text-base font-semibold text-foreground">
              {faq.question}
            </dt>
            <dd className="mt-2 text-sm leading-relaxed text-muted">
              {faq.answer}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
