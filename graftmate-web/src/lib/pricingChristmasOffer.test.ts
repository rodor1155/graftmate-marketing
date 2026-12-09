import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  CHRISTMAS_OFFER_DETAIL,
  CHRISTMAS_OFFER_HEADLINE,
  FAQ_CHRISTMAS_OFFER_ANSWER,
  FAQ_CHRISTMAS_OFFER_QUESTION,
  PROMO_STRIP_TEXT,
} from "@/lib/promo";

const webRoot = join(import.meta.dirname, "..");

function readSrc(relativePath: string): string {
  return readFileSync(join(webRoot, relativePath), "utf8");
}

const DISALLOWED_MARKETING_PATTERNS = [
  /limited\s+(places|spots|seats)/i,
  /\bwas\b.*\bnow\b/i,
  /countdown/i,
  /<s>|line-through|strikethrough/i,
];

function expectNoDisallowedMarketing(source: string, label: string): void {
  for (const pattern of DISALLOWED_MARKETING_PATTERNS) {
    expect(source, `${label} should not match ${pattern}`).not.toMatch(pattern);
  }
}

const VAT_FAQ_SNIPPET =
  "All prices include VAT. Rodor Technologies is not VAT registered, so no VAT is added at checkout.";

describe("Christmas offer on pricing page", () => {
  const offerCopy = readSrc("components/pricing/PricingOfferCopy.tsx");
  const pricingPage = readSrc("app/pricing/page.tsx");
  const pricingFaq = readSrc("components/pricing/PricingFaq.tsx");
  const promo = readSrc("lib/promo.ts");
  const promoBanner = readSrc("components/layout/PromoBanner.tsx");

  const pricingBundle = [offerCopy, pricingPage, pricingFaq, promo].join("\n");

  it("exports core Christmas offer copy with CHRISTMAS50 and eligibility facts", () => {
    expect(CHRISTMAS_OFFER_HEADLINE).toContain("CHRISTMAS50");
    expect(CHRISTMAS_OFFER_HEADLINE).toMatch(/before 25 December/i);
    expect(CHRISTMAS_OFFER_DETAIL).toMatch(/new subscriptions started before 25 December/i);
    expect(CHRISTMAS_OFFER_DETAIL).toMatch(
      /50% off the monthly price for as long as your subscription continues/i,
    );
    expect(FAQ_CHRISTMAS_OFFER_QUESTION).toBe("How does the Christmas offer work?");
    expect(FAQ_CHRISTMAS_OFFER_ANSWER).toContain("CHRISTMAS50");
    expect(FAQ_CHRISTMAS_OFFER_ANSWER).toMatch(/before 25 December/i);
    expect(FAQ_CHRISTMAS_OFFER_ANSWER).toMatch(/new subscriptions/i);
    expect(FAQ_CHRISTMAS_OFFER_ANSWER).toMatch(
      /50% off the monthly price for as long as your subscription continues/i,
    );
  });

  it("renders Christmas offer callout on the pricing card via PricingOfferCopy", () => {
    expect(offerCopy).toContain("getChristmasOfferHeadline");
    expect(offerCopy).toContain("getChristmasOfferDetail");
    expect(offerCopy).toContain("£29.99");
    expect(pricingPage).toContain("PricingOfferCopy");
  });

  it("includes a Christmas FAQ entry sourced from promo constants", () => {
    expect(pricingFaq).toContain("FAQ_CHRISTMAS_OFFER_QUESTION");
    expect(pricingFaq).toContain("FAQ_CHRISTMAS_OFFER_ANSWER");
  });

  it("keeps VAT FAQ wording unchanged on the pricing page", () => {
    expect(pricingFaq).toContain(VAT_FAQ_SNIPPET);
  });

  it("does not use limited-places, was-now, or countdown framing on pricing Christmas copy", () => {
    expectNoDisallowedMarketing(pricingBundle, "pricing Christmas bundle");
  });

  it("leaves PromoBanner and PROMO_STRIP_TEXT unchanged", () => {
    expect(promo).toContain(
      'export const PROMO_STRIP_TEXT = "14-day free trial – no card needed";',
    );
    expect(promoBanner).toContain("PROMO_STRIP_TEXT");
    expect(promoBanner).not.toContain("CHRISTMAS50");
    expect(PROMO_STRIP_TEXT).toBe("14-day free trial – no card needed");
  });
});