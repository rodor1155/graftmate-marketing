import { describe, expect, it } from "vitest";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("includes public support page", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain("https://graftmate.net/support");
  });
});