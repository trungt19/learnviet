export interface VocabWord {
  id: string;
  english: string;
  vietnamese: string;
  emoji: string;
  pronunciation?: string;
  tone?: string;
  culturalNote?: string;
}

export interface VocabPack {
  id: string;
  name: string;
  emoji: string;
  color: string;
  category: "basic" | "cultural" | "custom";
  words: VocabWord[];
}

export interface WordProgress {
  wordId: string;
  packId: string;
  bucket: 0 | 1 | 2; // 0=New, 1=Learning, 2=Mastered
  correctCount: number;
  incorrectCount: number;
  lastReviewed: string | null; // ISO date
  speechAttempts: number;
  speechSuccesses: number;
}

export interface SpeechAttempt {
  wordId: string;
  packId: string;
  recognized: string;
  expected: string;
  score: number;
  timestamp: string;
}

export interface Badge {
  id: string;
  name: string;
  emoji: string;
  description: string;
  unlockedAt: string | null; // ISO date
}

export interface StreakDay {
  date: string; // YYYY-MM-DD
  xpEarned: number;
}

export interface AppState {
  // User
  userName: string;
  hasOnboarded: boolean;
  soundEnabled: boolean;
  dailyGoalXP: number;

  // XP & Level
  xp: number;
  level: number;

  // Streak
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  streakHistory: StreakDay[];

  // Progress
  wordProgress: Record<string, WordProgress>; // keyed by wordId
  packProgress: Record<string, { started: boolean; completed: boolean }>;
  lastPackId: string | null;

  // Badges
  badges: Badge[];

  // Custom packs
  customPacks: VocabPack[];

  // Actions
  setUserName: (name: string) => void;
  completeOnboarding: () => void;
  toggleSound: () => void;
  setDailyGoal: (xp: number) => void;
  addXP: (amount: number) => void;
  updateStreak: () => void;
  updateWordProgress: (wordId: string, packId: string, correct: boolean) => void;
  unlockBadge: (badgeId: string) => void;
  addCustomPack: (pack: VocabPack) => void;
  updateCustomPack: (packId: string, pack: Partial<VocabPack>) => void;
  deleteCustomPack: (packId: string) => void;
  recordSpeechAttempt: (wordId: string, packId: string, success: boolean) => void;
  resetProgress: () => void;
  setLastPack: (packId: string) => void;
  markPackStarted: (packId: string) => void;
  markPackCompleted: (packId: string) => void;
}
