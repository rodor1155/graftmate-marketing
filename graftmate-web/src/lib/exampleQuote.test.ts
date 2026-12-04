import { describe, expect, it } from "vitest";
import { allTradePages } from "@/lib/tradePageCatalog";
import { validateExampleQuote } from "@/lib/exampleQuote";

describe("trade example quotes", () => {
  it("each trade has unique quote titles", () => {
    const titles = allTradePages.map((page) => page.exampleQuote.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("VAT and totals add up for every trade", () => {
    const failures: string[] = [];
    for (const page of allTradePages) {
      for (const quote of [
        page.exampleQuote,
        page.exampleQuoteLabourOnly,
      ].filter((q): q is NonNullable<typeof q> => q != null)) {
        const errors = validateExampleQuote(quote);
        if (errors.length) {
          failures.push(`${page.slug} (${quote.title}): ${errors.join("; ")}`);
        }
      }
    }
    expect(failures).toEqual([]);
  });
});
