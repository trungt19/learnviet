"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { AppState, Badge, VocabPack, WordProgress } from "@/types";
import { createInitialBadges } from "@/lib/badges";
import { getNextBucket } from "@/lib/spacedRepetition";

function getTodayStr(): string {
  return new Date().toISOString().split("T")[0];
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
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      streakHistory: [],
      wordProgress: {},
      packProgress: {},
      lastPackId: null,
      badges: createInitialBadges(),
      customPacks: [],

      // Actions
      setUserName: (name: string) => set({ userName: name }),
      completeOnboarding: () => set({ hasOnboarded: true }),
      toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
      setDailyGoal: (xp: number) => set({ dailyGoalXP: xp }),

      addXP: (amount: number) =>
        set((state) => {
          const newXP = state.xp + amount;
          const newLevel = Math.floor(newXP / 100) + 1;
          return { xp: newXP, level: newLevel };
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
            newStreak = 1; // Reset streak
          }

          const newLongest = Math.max(newStreak, state.longestStreak);

          // Update streak history
          const history = [...state.streakHistory];
          const existingDay = history.find((d) => d.date === today);
          if (!existingDay) {
            history.push({ date: today, xpEarned: 0 });
          }
          // Keep only last 90 days
          const cutoff = new Date();
          cutoff.setDate(cutoff.getDate() - 90);
          const cutoffStr = cutoff.toISOString().split("T")[0];
          const trimmedHistory = history.filter((d) => d.date >= cutoffStr);

          return {
            currentStreak: newStreak,
            longestStreak: newLongest,
            lastActiveDate: today,
            streakHistory: trimmedHistory,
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

          // Update today's XP in streak history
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
          wordProgress: {},
          packProgress: {},
          lastPackId: null,
          badges: createInitialBadges(),
          customPacks: [],
          // Keep user settings
          userName: state.userName,
          hasOnboarded: state.hasOnboarded,
          soundEnabled: state.soundEnabled,
          dailyGoalXP: state.dailyGoalXP,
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
    }),
    {
      name: "viet-app-state",
      storage: safeStorage,
    }
  )
);
