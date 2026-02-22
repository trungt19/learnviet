import { describe, it, expect } from "vitest";
import { createInitialBadges, badgeDefinitions } from "@/lib/badges";

describe("createInitialBadges", () => {
  it("returns one badge per definition", () => {
    const badges = createInitialBadges();
    expect(badges).toHaveLength(badgeDefinitions.length);
  });

  it("all badges start with unlockedAt as null", () => {
    const badges = createInitialBadges();
    for (const badge of badges) {
      expect(badge.unlockedAt).toBeNull();
    }
  });

  it("preserves id, name, emoji, and description from definitions", () => {
    const badges = createInitialBadges();
    for (let i = 0; i < badgeDefinitions.length; i++) {
      expect(badges[i].id).toBe(badgeDefinitions[i].id);
      expect(badges[i].name).toBe(badgeDefinitions[i].name);
      expect(badges[i].emoji).toBe(badgeDefinitions[i].emoji);
      expect(badges[i].description).toBe(badgeDefinitions[i].description);
    }
  });
});
