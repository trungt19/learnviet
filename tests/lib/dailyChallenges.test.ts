import { describe, it, expect } from "vitest";
import { generateDailyChallenges } from "@/lib/dailyChallenges";

describe("generateDailyChallenges", () => {
  it("returns exactly 3 challenges", () => {
    const challenges = generateDailyChallenges("2026-02-22");
    expect(challenges).toHaveLength(3);
  });

  it("returns deterministic results for the same date", () => {
    const a = generateDailyChallenges("2026-01-15");
    const b = generateDailyChallenges("2026-01-15");
    expect(a).toEqual(b);
  });

  it("returns different challenges for different dates", () => {
    const a = generateDailyChallenges("2026-01-01");
    const b = generateDailyChallenges("2026-06-15");
    const aIds = a.map((c) => c.title).join(",");
    const bIds = b.map((c) => c.title).join(",");
    expect(aIds).not.toBe(bIds);
  });

  it("ensures all 3 challenges have unique types", () => {
    const challenges = generateDailyChallenges("2026-03-10");
    const types = challenges.map((c) => c.type);
    expect(new Set(types).size).toBe(3);
  });

  it("sets initial current to 0 and completed to false", () => {
    const challenges = generateDailyChallenges("2026-02-22");
    for (const c of challenges) {
      expect(c.current).toBe(0);
      expect(c.completed).toBe(false);
    }
  });

  it("generates correct id format", () => {
    const challenges = generateDailyChallenges("2026-02-22");
    expect(challenges[0].id).toBe("2026-02-22-0");
    expect(challenges[1].id).toBe("2026-02-22-1");
    expect(challenges[2].id).toBe("2026-02-22-2");
  });
});
