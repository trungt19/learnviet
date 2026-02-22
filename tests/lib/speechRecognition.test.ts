import { describe, it, expect } from "vitest";
import {
  normalizeForComparison,
  normalizeForQuiz,
  evaluatePronunciation,
} from "@/lib/speechRecognition";

describe("normalizeForComparison", () => {
  it("lowercases text", () => {
    expect(normalizeForComparison("Xin Chào")).toBe("xin chào");
  });

  it("trims whitespace", () => {
    expect(normalizeForComparison("  hello  ")).toBe("hello");
  });

  it("preserves Vietnamese diacritics", () => {
    expect(normalizeForComparison("phở")).toBe("phở");
  });

  it("removes punctuation", () => {
    expect(normalizeForComparison("xin chào!")).toBe("xin chào");
  });

  it("collapses multiple spaces", () => {
    expect(normalizeForComparison("xin   chào")).toBe("xin chào");
  });

  it("handles empty string", () => {
    expect(normalizeForComparison("")).toBe("");
  });
});

describe("normalizeForQuiz", () => {
  it("strips Vietnamese diacritics", () => {
    expect(normalizeForQuiz("phở")).toBe("pho");
  });

  it("replaces đ with d", () => {
    expect(normalizeForQuiz("đi")).toBe("di");
  });

  it("replaces Đ with D", () => {
    expect(normalizeForQuiz("Đi")).toBe("di");
  });

  it("lowercases and trims", () => {
    expect(normalizeForQuiz("  XIN CHÀO  ")).toBe("xin chao");
  });

  it("removes punctuation", () => {
    expect(normalizeForQuiz("xin chào!")).toBe("xin chao");
  });

  it("handles complex Vietnamese text", () => {
    expect(normalizeForQuiz("Cảm ơn bạn!")).toBe("cam on ban");
  });
});

describe("evaluatePronunciation", () => {
  it("returns good match for exact match", () => {
    const result = evaluatePronunciation("xin chào", "xin chào");
    expect(result.score).toBe(1);
    expect(result.match).toBe("good");
  });

  it("returns good for case-insensitive match", () => {
    const result = evaluatePronunciation("Xin Chào", "xin chào");
    expect(result.score).toBe(1);
    expect(result.match).toBe("good");
  });

  it("returns good when recognized contains expected", () => {
    const result = evaluatePronunciation("xin chào bạn", "xin chào");
    // "xin chào" is contained in "xin chào bạn", ratio = 8/12 ≈ 0.667
    // This falls through to levenshtein: score ≈ 0.67 → "good" (>= 0.6)
    expect(result.match).toBe("good");
    expect(result.score).toBeGreaterThanOrEqual(0.6);
  });

  it("returns miss for completely different text", () => {
    const result = evaluatePronunciation("abc", "xin chào");
    expect(result.match).toBe("miss");
    expect(result.score).toBeLessThan(0.4);
  });

  it("returns close for similar but not matching text", () => {
    const result = evaluatePronunciation("xin chao", "xin chào");
    // Levenshtein with accent difference — should be close or good
    expect(["good", "close"]).toContain(result.match);
  });

  it("handles empty strings", () => {
    const result = evaluatePronunciation("", "");
    expect(result.score).toBe(1);
    expect(result.match).toBe("good");
  });
});
