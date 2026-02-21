"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { AppState, Badge, DailyChallenge, MistakeEntry, VocabPack, WordProgress } from "@/types";
import { createInitialBadges } from "@/lib/badges";
import { getNextBucket } from "@/lib/spacedRepetition";
import { generateDailyChallenges } from "@/lib/dailyChallenges";

function getTodayStr(): string {
  return new Date().toISOString().split("T")[0];
}

function getWeekStartStr(): string {
  const d = new Date();
  const day = d.getDay();
  const diff = d.getDate() - day + (day === 0 ? -6 : 1);
  const monday = new Date(d.setDate(diff));
  return monday.toISOString().split("T")[0];
}

const safeStorage = createJSONStorage(() => {
  if (typeof window === "undefined") {
    return {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    };
  }
  return localStorage;
});

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // State
      userName: "",
      hasOnboarded: false,
      soundEnabled: true,
      dailyGoalXP: 50,
      darkMode: false,
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      streakHistory: [],
      streakFreezes: 1,
      wordProgress: {},
      packProgress: {},
      lastPackId: null,
      crownLevels: {},
      badges: createInitialBadges(),
      customPacks: [],
      dailyChallenges: [],
      dailyChallengeDate: null,
      dailyChallengeStreak: 0,
      currentCombo: 0,
      bestCombo: 0,
      mistakes: [],
      leaderboardTier: 0,
      weeklyXP: 0,
      weekStartDate: null,
      scriptProgress: {},
      dialogueProgress: {},
      lives: 5,
      maxLives: 5,
      lastLifeLostAt: null,
      isPremium: false,

      // Actions
      setUserName: (name: string) => set({ userName: name }),
      completeOnboarding: () => set({ hasOnboarded: true }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      toggleDarkMode: () =>
        set((state) => {
          const newMode = !state.darkMode;
          if (typeof document !== "undefined") {
            document.documentElement.classList.toggle("dark", newMode);
          }
          return { darkMode: newMode };
        }),
      setDailyGoal: (xp: number) => set({ dailyGoalXP: xp }),

      addXP: (amount: number) =>
        set((state) => {
          const combo = state.currentCombo;
          const multiplier = combo >= 20 ? 4 : combo >= 10 ? 3 : combo >= 5 ? 2 : 1;
          const boostedAmount = Math.floor(amount * multiplier);
          const newXP = state.xp + boostedAmount;
          const newLevel = Math.floor(newXP / 100) + 1;

          const weekStart = getWeekStartStr();
          let weeklyXP = state.weeklyXP;
          if (state.weekStartDate !== weekStart) {
            weeklyXP = boostedAmount;
          } else {
            weeklyXP += boostedAmount;
          }

          return {
            xp: newXP,
            level: newLevel,
            weeklyXP,
            weekStartDate: weekStart,
          };
        }),

      updateStreak: () =>
        set((state) => {
          const today = getTodayStr();
          if (state.lastActiveDate === today) return state;

          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split("T")[0];

          let newStreak: number;
          if (state.lastActiveDate === yesterdayStr) {
            newStreak = state.currentStreak + 1;
          } else if (!state.lastActiveDate) {
            newStreak = 1;
          } else {
            // Check streak freeze
            const twoDaysAgo = new Date();
            twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
            const twoDaysAgoStr = twoDaysAgo.toISOString().split("T")[0];

            if (state.streakFreezes > 0 && state.lastActiveDate === twoDaysAgoStr) {
              newStreak = state.currentStreak + 1;
              return {
                currentStreak: newStreak,
                longestStreak: Math.max(newStreak, state.longestStreak),
                lastActiveDate: today,
                streakFreezes: state.streakFreezes - 1,
                streakHistory: updateHistory(state.streakHistory, today),
              };
            }
            newStreak = 1;
          }

          const newLongest = Math.max(newStreak, state.longestStreak);

          return {
            currentStreak: newStreak,
            longestStreak: newLongest,
            lastActiveDate: today,
            streakHistory: updateHistory(state.streakHistory, today),
          };
        }),

      updateWordProgress: (wordId: string, packId: string, correct: boolean) =>
        set((state) => {
          const existing = state.wordProgress[wordId] || {
            wordId,
            packId,
            bucket: 0 as const,
            correctCount: 0,
            incorrectCount: 0,
            lastReviewed: null,
            speechAttempts: 0,
            speechSuccesses: 0,
          };

          const newBucket = getNextBucket(existing.bucket, correct);
          const updated: WordProgress = {
            ...existing,
            bucket: newBucket,
            correctCount: correct ? existing.correctCount + 1 : existing.correctCount,
            incorrectCount: correct ? existing.incorrectCount : existing.incorrectCount + 1,
            lastReviewed: new Date().toISOString(),
          };

          const today = getTodayStr();
          const history = [...state.streakHistory];
          const todayEntry = history.find((d) => d.date === today);
          if (todayEntry && correct) {
            todayEntry.xpEarned += 5;
          }

          return {
            wordProgress: { ...state.wordProgress, [wordId]: updated },
            streakHistory: history,
          };
        }),

      unlockBadge: (badgeId: string) =>
        set((state) => {
          const badges = state.badges.map((b: Badge) =>
            b.id === badgeId && !b.unlockedAt
              ? { ...b, unlockedAt: new Date().toISOString() }
              : b
          );
          return { badges };
        }),

      addCustomPack: (pack: VocabPack) =>
        set((state) => ({
          customPacks: [...state.customPacks, pack],
        })),

      updateCustomPack: (packId: string, updates: Partial<VocabPack>) =>
        set((state) => ({
          customPacks: state.customPacks.map((p: VocabPack) =>
            p.id === packId ? { ...p, ...updates } : p
          ),
        })),

      deleteCustomPack: (packId: string) =>
        set((state) => ({
          customPacks: state.customPacks.filter((p: VocabPack) => p.id !== packId),
        })),

      recordSpeechAttempt: (wordId: string, packId: string, success: boolean) =>
        set((state) => {
          const existing = state.wordProgress[wordId] || {
            wordId,
            packId,
            bucket: 0 as const,
            correctCount: 0,
            incorrectCount: 0,
            lastReviewed: null,
            speechAttempts: 0,
            speechSuccesses: 0,
          };

          const updated: WordProgress = {
            ...existing,
            speechAttempts: existing.speechAttempts + 1,
            speechSuccesses: success
              ? existing.speechSuccesses + 1
              : existing.speechSuccesses,
          };

          return {
            wordProgress: { ...state.wordProgress, [wordId]: updated },
          };
        }),

      resetProgress: () =>
        set((state) => ({
          xp: 0,
          level: 1,
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: null,
          streakHistory: [],
          streakFreezes: 1,
          wordProgress: {},
          packProgress: {},
          lastPackId: null,
          crownLevels: {},
          badges: createInitialBadges(),
          customPacks: [],
          dailyChallenges: [],
          dailyChallengeDate: null,
          dailyChallengeStreak: 0,
          currentCombo: 0,
          bestCombo: 0,
          mistakes: [],
          leaderboardTier: 0,
          weeklyXP: 0,
          weekStartDate: null,
          scriptProgress: {},
          dialogueProgress: {},
          lives: 5,
          maxLives: 5,
          lastLifeLostAt: null,
          isPremium: state.isPremium,
          userName: state.userName,
          hasOnboarded: state.hasOnboarded,
          soundEnabled: state.soundEnabled,
          dailyGoalXP: state.dailyGoalXP,
          darkMode: state.darkMode,
        })),

      setLastPack: (packId: string) => set({ lastPackId: packId }),

      markPackStarted: (packId: string) =>
        set((state) => ({
          packProgress: {
            ...state.packProgress,
            [packId]: { ...state.packProgress[packId], started: true },
          },
        })),

      markPackCompleted: (packId: string) =>
        set((state) => ({
          packProgress: {
            ...state.packProgress,
            [packId]: { started: true, completed: true },
          },
        })),

      // Crown Levels
      setCrownLevel: (packId: string, level: number) =>
        set((state) => ({
          crownLevels: {
            ...state.crownLevels,
            [packId]: Math.min(5, Math.max(1, level)),
          },
        })),

      // Combo
      incrementCombo: () =>
        set((state) => {
          const newCombo = state.currentCombo + 1;
          return {
            currentCombo: newCombo,
            bestCombo: Math.max(newCombo, state.bestCombo),
          };
        }),

      resetCombo: () => set({ currentCombo: 0 }),

      // Mistakes
      addMistake: (mistake) =>
        set((state) => {
          const entry: MistakeEntry = {
            ...mistake,
            timestamp: new Date().toISOString(),
            reviewed: false,
          };
          const mistakes = [entry, ...state.mistakes].slice(0, 200);
          return { mistakes };
        }),

      markMistakeReviewed: (timestamp: string) =>
        set((state) => ({
          mistakes: state.mistakes.map((m) =>
            m.timestamp === timestamp ? { ...m, reviewed: true } : m
          ),
        })),

      clearReviewedMistakes: () =>
        set((state) => ({
          mistakes: state.mistakes.filter((m) => !m.reviewed),
        })),

      // Daily Challenges
      refreshDailyChallenges: () =>
        set((state) => {
          const today = getTodayStr();
          if (state.dailyChallengeDate === today) return state;

          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split("T")[0];

          let challengeStreak = state.dailyChallengeStreak;
          if (state.dailyChallengeDate === yesterdayStr) {
            const allCompleted = state.dailyChallenges.every((c) => c.completed);
            if (allCompleted) {
              challengeStreak += 1;
            } else {
              challengeStreak = 0;
            }
          } else if (state.dailyChallengeDate !== null) {
            challengeStreak = 0;
          }

          return {
            dailyChallenges: generateDailyChallenges(today),
            dailyChallengeDate: today,
            dailyChallengeStreak: challengeStreak,
          };
        }),

      updateChallengeProgress: (challengeType, amount) =>
        set((state) => {
          const challenges = state.dailyChallenges.map((c: DailyChallenge) => {
            if (c.type === challengeType && !c.completed) {
              const newCurrent = c.current + amount;
              const completed = newCurrent >= c.target;
              return { ...c, current: newCurrent, completed };
            }
            return c;
          });
          return { dailyChallenges: challenges };
        }),

      useStreakFreeze: () =>
        set((state) => ({
          streakFreezes: Math.max(0, state.streakFreezes - 1),
        })),

      // Script & Dialogue
      completeScriptLesson: (lessonId: string) =>
        set((state) => ({
          scriptProgress: { ...state.scriptProgress, [lessonId]: true },
        })),

      completeDialogue: (dialogueId: string) =>
        set((state) => ({
          dialogueProgress: { ...state.dialogueProgress, [dialogueId]: true },
        })),

      updateWeeklyXP: (amount: number) =>
        set((state) => {
          const weekStart = getWeekStartStr();
          if (state.weekStartDate !== weekStart) {
            return { weeklyXP: amount, weekStartDate: weekStart };
          }
          return { weeklyXP: state.weeklyXP + amount };
        }),

      // Lives System
      loseLife: () =>
        set((state) => {
          if (state.isPremium) return state;
          if (state.lives <= 0) return state;
          return {
            lives: state.lives - 1,
            lastLifeLostAt: new Date().toISOString(),
          };
        }),

      checkLifeRefill: () =>
        set((state) => {
          if (state.lives >= state.maxLives) return state;
          if (!state.lastLifeLostAt) return state;
          const elapsed = Date.now() - new Date(state.lastLifeLostAt).getTime();
          const refills = Math.floor(elapsed / (30 * 60 * 1000));
          if (refills <= 0) return state;
          const newLives = Math.min(state.maxLives, state.lives + refills);
          return {
            lives: newLives,
            lastLifeLostAt: newLives >= state.maxLives ? null : new Date().toISOString(),
          };
        }),

      setPremium: (value: boolean) =>
        set((state) => ({
          isPremium: value,
          lives: value ? state.maxLives : state.lives,
          lastLifeLostAt: value ? null : state.lastLifeLostAt,
        })),
    }),
    {
      name: "viet-app-state",
      storage: safeStorage,
    }
  )
);

// Helper
function updateHistory(
  history: { date: string; xpEarned: number }[],
  today: string
) {
  const h = [...history];
  const existing = h.find((d) => d.date === today);
  if (!existing) {
    h.push({ date: today, xpEarned: 0 });
  }
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 90);
  const cutoffStr = cutoff.toISOString().split("T")[0];
  return h.filter((d) => d.date >= cutoffStr);
}
