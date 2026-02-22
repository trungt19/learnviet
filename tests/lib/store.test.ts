import { describe, it, expect, beforeEach, vi } from "vitest";

// Mock zustand's persist middleware to be a pass-through
vi.mock("zustand/middleware", async () => {
  const actual = await vi.importActual("zustand/middleware");
  return {
    ...actual,
    persist: (fn: Function) => fn,
    createJSONStorage: () => ({
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    }),
  };
});

import { useAppStore } from "@/lib/store";

beforeEach(() => {
  useAppStore.setState({
    xp: 0,
    level: 1,
    currentCombo: 0,
    bestCombo: 0,
    lives: 5,
    maxLives: 5,
    isPremium: false,
    lastLifeLostAt: null,
    weeklyXP: 0,
    weekStartDate: null,
  });
});

describe("addXP", () => {
  it("adds XP with no combo multiplier (combo < 5)", () => {
    useAppStore.setState({ currentCombo: 0, xp: 0 });
    useAppStore.getState().addXP(10);
    expect(useAppStore.getState().xp).toBe(10);
  });

  it("applies 2x multiplier at combo 5", () => {
    useAppStore.setState({ currentCombo: 5, xp: 0 });
    useAppStore.getState().addXP(10);
    expect(useAppStore.getState().xp).toBe(20);
  });

  it("applies 3x multiplier at combo 10", () => {
    useAppStore.setState({ currentCombo: 10, xp: 0 });
    useAppStore.getState().addXP(10);
    expect(useAppStore.getState().xp).toBe(30);
  });

  it("applies 4x multiplier at combo 20", () => {
    useAppStore.setState({ currentCombo: 20, xp: 0 });
    useAppStore.getState().addXP(10);
    expect(useAppStore.getState().xp).toBe(40);
  });

  it("updates level based on XP", () => {
    useAppStore.setState({ xp: 0, currentCombo: 0 });
    useAppStore.getState().addXP(250);
    expect(useAppStore.getState().level).toBe(3); // floor(250/100) + 1
  });
});

describe("incrementCombo", () => {
  it("increments currentCombo by 1", () => {
    useAppStore.setState({ currentCombo: 0, bestCombo: 0 });
    useAppStore.getState().incrementCombo();
    expect(useAppStore.getState().currentCombo).toBe(1);
  });

  it("updates bestCombo when current exceeds it", () => {
    useAppStore.setState({ currentCombo: 4, bestCombo: 4 });
    useAppStore.getState().incrementCombo();
    expect(useAppStore.getState().bestCombo).toBe(5);
  });

  it("does not update bestCombo when current is lower", () => {
    useAppStore.setState({ currentCombo: 2, bestCombo: 10 });
    useAppStore.getState().incrementCombo();
    expect(useAppStore.getState().bestCombo).toBe(10);
  });
});

describe("loseLife", () => {
  it("decrements lives by 1", () => {
    useAppStore.setState({ lives: 5, isPremium: false });
    useAppStore.getState().loseLife();
    expect(useAppStore.getState().lives).toBe(4);
  });

  it("sets lastLifeLostAt", () => {
    useAppStore.setState({ lives: 3, isPremium: false, lastLifeLostAt: null });
    useAppStore.getState().loseLife();
    expect(useAppStore.getState().lastLifeLostAt).not.toBeNull();
  });

  it("does not lose life when premium", () => {
    useAppStore.setState({ lives: 5, isPremium: true });
    useAppStore.getState().loseLife();
    expect(useAppStore.getState().lives).toBe(5);
  });

  it("does not go below 0 lives", () => {
    useAppStore.setState({ lives: 0, isPremium: false });
    useAppStore.getState().loseLife();
    expect(useAppStore.getState().lives).toBe(0);
  });
});

describe("checkLifeRefill", () => {
  it("does nothing at max lives", () => {
    useAppStore.setState({ lives: 5, maxLives: 5 });
    useAppStore.getState().checkLifeRefill();
    expect(useAppStore.getState().lives).toBe(5);
  });

  it("refills lives after 30 minutes", () => {
    const thirtyMinsAgo = new Date(Date.now() - 31 * 60 * 1000).toISOString();
    useAppStore.setState({ lives: 3, maxLives: 5, lastLifeLostAt: thirtyMinsAgo });
    useAppStore.getState().checkLifeRefill();
    expect(useAppStore.getState().lives).toBe(4);
  });

  it("refills multiple lives after long wait", () => {
    const twoHoursAgo = new Date(Date.now() - 120 * 60 * 1000).toISOString();
    useAppStore.setState({ lives: 1, maxLives: 5, lastLifeLostAt: twoHoursAgo });
    useAppStore.getState().checkLifeRefill();
    expect(useAppStore.getState().lives).toBe(5);
  });

  it("caps at maxLives", () => {
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    useAppStore.setState({ lives: 4, maxLives: 5, lastLifeLostAt: dayAgo });
    useAppStore.getState().checkLifeRefill();
    expect(useAppStore.getState().lives).toBe(5);
  });
});
