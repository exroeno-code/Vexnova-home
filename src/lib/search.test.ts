import { matchesSearchTokens, normalizeSearchText, searchTokens } from "./search";

describe("search helpers", () => {
  it("normalizes accents and punctuation for forgiving matching", () => {
    expect(normalizeSearchText("Café & É-commerce")).toBe("cafe e commerce");
  });

  it("matches partial multi-word queries in any order", () => {
    const text = normalizeSearchText("Cybersecurity & Digital Infrastructure");

    expect(matchesSearchTokens(text, searchTokens("infra cyber"))).toBe(true);
    expect(matchesSearchTokens(text, searchTokens("infra finance"))).toBe(false);
  });
});
