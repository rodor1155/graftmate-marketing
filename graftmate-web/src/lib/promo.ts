import { PRO_PLAN_PRICE_FULL } from "@/lib/config";

export const PROMO_STRIP_TEXT = "14-day free trial – no card needed";

export const PRICING_SUBLINE = `14-day free trial from sign-up – no card needed. Then ${PRO_PLAN_PRICE_FULL}. One plan, cancel anytime.`;

export function getPricingSubline(): string {
  return PRICING_SUBLINE;
}

export const PRICING_CARD_BADGE = "14-day free trial";

export function getPricingCardBadge(): string {
  return PRICING_CARD_BADGE;
}

export const PRICING_CARD_DETAIL =
  "Try GraftMate free for 14 days from sign-up — no card needed. After that, GraftMate Pro is £29.99/month. One plan, every feature included. Subscribe via Apple in-app purchase on iPhone.";

export function getPricingCardDetail(): string {
  return PRICING_CARD_DETAIL;
}

const SITE_DESCRIPTION_LEAD =
  "Describe the job, send a professional quote in about two minutes, then invoice in one tap. AI quoting for UK trades.";

export function getSiteDescription(): string {
  return `${SITE_DESCRIPTION_LEAD} 14-day free trial – no card needed. Then ${PRO_PLAN_PRICE_FULL}. One plan, cancel anytime.`;
}

export function getPricingPageMetaDescription(): string {
  return "14-day free trial – no card needed. One plan with every feature, built for sole traders and small teams. Then £29.99/month. Cancel anytime.";
}

/** Shared pricing paragraph for trade pricing cards (counts as the page’s trial mention). */
export const CONTENT_PRICING_COPY =
  "Try GraftMate free for 14 days from sign-up — no card needed. After that, GraftMate Pro is £29.99/month. One plan, cancel anytime.";

/** Mid-page resource copy — no repeated trial line (banner + closing CTA carry that). */
export const CONTENT_PLAN_BLURB =
  "GraftMate Pro is £29.99/month with every feature on one plan — quotes, clients, jobs, and invoices. Cancel anytime.";

/** Matches visible on-page trial marketing (see trialLinePlacement.test.ts). */
export const TRIAL_LINE_SNIPPET = "14-day free trial";

export const FAQ_AFTER_TRIAL_QUESTION = "What happens after 14 days?";

export const FAQ_AFTER_TRIAL_ANSWER =
  "After your 14-day trial you can subscribe to GraftMate Pro at £29.99/month or stop using the service. We don't take a card during the trial — you're only charged if you choose to subscribe.";

export const BROWSER_ON_ANY_PHONE_COPY =
  "No iPhone? GraftMate works in the browser on any phone, including Android.";

export const CHRISTMAS_OFFER_HEADLINE =
  "Christmas offer: 50% off for life. Sign up before 25 December and enter CHRISTMAS50 at checkout.";

export const CHRISTMAS_OFFER_DETAIL =
  "Applies to new subscriptions started before 25 December. The discount is 50% off the monthly price for as long as your subscription continues.";

export function getChristmasOfferHeadline(): string {
  return CHRISTMAS_OFFER_HEADLINE;
}

export function getChristmasOfferDetail(): string {
  return CHRISTMAS_OFFER_DETAIL;
}

export const FAQ_CHRISTMAS_OFFER_QUESTION = "How does the Christmas offer work?";

export const FAQ_CHRISTMAS_OFFER_ANSWER =
  "Sign up before 25 December and enter CHRISTMAS50 at checkout. The offer applies to new subscriptions started before 25 December and gives you 50% off the monthly price for as long as your subscription continues.";
