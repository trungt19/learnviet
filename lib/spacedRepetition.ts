import { VocabWord, WordProgress } from "@/types";

const LEARNING_INTERVAL_DAYS = 2;
const MASTERED_INTERVAL_DAYS = 7;

function daysSince(dateStr: string | null): number {
  if (!dateStr) return Infinity;
  const then = new Date(dateStr).getTime();
  const now = Date.now();
  return (now - then) / (1000 * 60 * 60 * 24);
}

function isDue(progress: WordProgress): boolean {
  if (progress.bucket === 0) return true; // New words are always due
  if (progress.bucket === 1) return daysSince(progress.lastReviewed) >= LEARNING_INTERVAL_DAYS;
  if (progress.bucket === 2) return daysSince(progress.lastReviewed) >= MASTERED_INTERVAL_DAYS;
  return true;
}

function shuffle<T>(arr: T[]): T[] {
  const shuffled = [...arr];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getWordsForSession(
  words: VocabWord[],
  progressMap: Record<string, WordProgress>,
  max: number = 10
): VocabWord[] {
  const dueWords: VocabWord[] = [];
  const newWords: VocabWord[] = [];

  for (const word of words) {
    const progress = progressMap[word.id];
    if (!progress) {
      newWords.push(word);
    } else if (isDue(progress)) {
      dueWords.push(word);
    }
  }

  // Prioritize due words, then new words
  const session = [...shuffle(dueWords), ...shuffle(newWords)];
  return session.slice(0, max);
}

export function getNextBucket(
  currentBucket: 0 | 1 | 2,
  correct: boolean
): 0 | 1 | 2 {
  if (!correct) return 0;
  if (currentBucket === 0) return 1;
  if (currentBucket === 1) return 2;
  return 2; // Already mastered, stays mastered
}

export function getPackMastery(
  words: VocabWord[],
  progressMap: Record<string, WordProgress>
): number {
  if (words.length === 0) return 0;
  const mastered = words.filter((w) => progressMap[w.id]?.bucket === 2).length;
  return mastered / words.length;
}

export function getPackProgress(
  words: VocabWord[],
  progressMap: Record<string, WordProgress>
): number {
  if (words.length === 0) return 0;
  const started = words.filter((w) => progressMap[w.id]?.correctCount > 0).length;
  return started / words.length;
}
