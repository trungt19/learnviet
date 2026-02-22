import { describe, it, expect } from "vitest";
import {
  generateLeaderboard,
  getTierName,
  getTierEmoji,
  getPromotionCount,
  getDemotionCount,
} from "@/lib/leaderboard";

describe("getTierName", () => {
  it("returns Bronze for tier 0", () => {
    expect(getTierName(0)).toBe("Bronze");
  });

  it("returns Diamond for tier 9", () => {
    expect(getTierName(9)).toBe("Diamond");
  });

  it("clamps to last tier for out-of-range", () => {
    expect(getTierName(100)).toBe("Diamond");
  });
});

describe("getTierEmoji", () => {
  it("returns correct emoji for Bronze", () => {
    expect(getTierEmoji(0)).toBe("\u{1F949}"); // bronze medal
  });

  it("clamps to last emoji for out-of-range", () => {
    expect(getTierEmoji(100)).toBe("\u{1F48E}"); // diamond
  });
});

describe("generateLeaderboard", () => {
  it("returns 30 entries (29 bots + 1 user)", () => {
    const board = generateLeaderboard("Tester", 100, 0, "2026-02-17");
    expect(board).toHaveLength(30);
  });

  it("includes the user in the leaderboard", () => {
    const board = generateLeaderboard("Tester", 100, 0, "2026-02-17");
    const userEntry = board.find((e) => e.isUser);
    expect(userEntry).toBeDefined();
    expect(userEntry!.name).toBe("Tester");
    expect(userEntry!.xp).toBe(100);
  });

  it("sorts by XP descending", () => {
    const board = generateLeaderboard("Tester", 100, 0, "2026-02-17");
    for (let i = 1; i < board.length; i++) {
      expect(board[i - 1].xp).toBeGreaterThanOrEqual(board[i].xp);
    }
  });

  it("is deterministic for the same inputs", () => {
    const a = generateLeaderboard("A", 50, 1, "2026-02-17");
    const b = generateLeaderboard("A", 50, 1, "2026-02-17");
    expect(a).toEqual(b);
  });

  it("uses 'You' as fallback for empty name", () => {
    const board = generateLeaderboard("", 100, 0, "2026-02-17");
    const userEntry = board.find((e) => e.isUser);
    expect(userEntry!.name).toBe("You");
  });

  it("higher tiers generate higher XP bots", () => {
    const lowTier = generateLeaderboard("A", 0, 0, "2026-02-17");
    const highTier = generateLeaderboard("A", 0, 5, "2026-02-17");
    const lowAvg = lowTier.filter((e) => !e.isUser).reduce((s, e) => s + e.xp, 0) / 29;
    const highAvg = highTier.filter((e) => !e.isUser).reduce((s, e) => s + e.xp, 0) / 29;
    expect(highAvg).toBeGreaterThan(lowAvg);
  });
});

describe("getPromotionCount / getDemotionCount", () => {
  it("returns 10 for promotion", () => {
    expect(getPromotionCount()).toBe(10);
  });

  it("returns 5 for demotion", () => {
    expect(getDemotionCount()).toBe(5);
  });
});
