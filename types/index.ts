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
  category: "basic" | "cultural" | "custom" | "intermediate";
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

// === Dialogue ===

export interface DialogueLine {
  speaker: string;
  vietnamese: string;
  english: string;
  pronunciation: string;
  culturalNote?: string;
}

export interface DialogueQuestion {
  question: string;
  options: string[];
  correctIndex: number;
}

export interface Dialogue {
  id: string;
  title: string;
  emoji: string;
  description: string;
  lines: DialogueLine[];
  questions: DialogueQuestion[];
}

// === Advanced Features ===

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  emoji: string;
  type: "lessons" | "correct_streak" | "words" | "quiz" | "speak" | "timed";
  target: number;
  current: number;
  xpReward: number;
  completed: boolean;
}

export interface LeaderboardEntry {
  name: string;
  xp: number;
  avatar: string;
  isUser: boolean;
}

export interface CrownLevel {
  packId: string;
  level: number; // 1-5
}

export interface MistakeEntry {
  wordId: string;
  packId: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  timestamp: string;
  mode: "quiz" | "listen" | "cloze" | "sentence" | "timed";
  reviewed: boolean;
}

export interface AppState {
  // User
  userName: string;
  hasOnboarded: boolean;
  soundEnabled: boolean;
  dailyGoalXP: number;
  darkMode: boolean;

  // XP & Level
  xp: number;
  level: number;

  // Streak
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  streakHistory: StreakDay[];
  streakFreezes: number;

  // Progress
  wordProgress: Record<string, WordProgress>;
  packProgress: Record<string, { started: boolean; completed: boolean }>;
  lastPackId: string | null;

  // Crown Levels
  crownLevels: Record<string, number>;

  // Badges
  badges: Badge[];

  // Custom packs
  customPacks: VocabPack[];

  // Daily Challenges
  dailyChallenges: DailyChallenge[];
  dailyChallengeDate: string | null;
  dailyChallengeStreak: number;

  // Combo
  currentCombo: number;
  bestCombo: number;

  // Mistakes
  mistakes: MistakeEntry[];

  // Leaderboard
  leaderboardTier: number;
  weeklyXP: number;
  weekStartDate: string | null;

  // Script progress
  scriptProgress: Record<string, boolean>;

  // Dialogue progress
  dialogueProgress: Record<string, boolean>;

  // Lives / Premium
  lives: number;
  maxLives: number;
  lastLifeLostAt: string | null;
  isPremium: boolean;

  // Actions
  setUserName: (name: string) => void;
  completeOnboarding: () => void;
  toggleSound: () => void;
  toggleDarkMode: () => void;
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

  // Advanced actions
  setCrownLevel: (packId: string, level: number) => void;
  incrementCombo: () => void;
  resetCombo: () => void;
  addMistake: (mistake: Omit<MistakeEntry, "timestamp" | "reviewed">) => void;
  markMistakeReviewed: (timestamp: string) => void;
  clearReviewedMistakes: () => void;
  refreshDailyChallenges: () => void;
  updateChallengeProgress: (challengeType: DailyChallenge["type"], amount: number) => void;
  useStreakFreeze: () => void;
  completeScriptLesson: (lessonId: string) => void;
  completeDialogue: (dialogueId: string) => void;
  updateWeeklyXP: (amount: number) => void;
  loseLife: () => void;
  checkLifeRefill: () => void;
  setPremium: (value: boolean) => void;
}
