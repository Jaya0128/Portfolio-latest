import { describe, expect, it } from "vitest";
import { searchQuestions } from "./search";

describe("searchQuestions (Fuse.js)", () => {
  it("returns up to 3 matching questions for a relevant query", () => {
    const result = searchQuestions("concierge rag");
    expect(result.matched).toBe(true);
    expect(result.items.length).toBeGreaterThan(0);
    expect(result.items.length).toBeLessThanOrEqual(3);
    expect(result.items[0].id).toBe("concierge-architecture");
  });

  it("returns matched: false and 3 nearest fallback questions when nothing matches", () => {
    const result = searchQuestions("zzzzqqqqxxxx9999");
    expect(result.matched).toBe(false);
    expect(result.items).toHaveLength(3);
  });

  it("returns empty items for blank query", () => {
    const result = searchQuestions("   ");
    expect(result.matched).toBe(true);
    expect(result.items).toHaveLength(0);
  });
});
