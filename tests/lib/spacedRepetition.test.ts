import { describe, it, expect } from "vitest";
import {
  getNextBucket,
  getPackMastery,
  getPackProgress,
  getWordsForSession,
} from "@/lib/spacedRepetition";
import { VocabWord, WordProgress } from "@/types";

const makeWord = (id: string): VocabWord => ({
  id,
  english: id,
  vietnamese: id,
  emoji: "",
});

const makeProgress = (
  wordId: string,
  bucket: 0 | 1 | 2,
  correctCount = 1,
  lastReviewed: string | null = new Date().toISOString()
): WordProgress => ({
  wordId,
  packId: "test",
  bucket,
  correctCount,
  incorrectCount: 0,
  lastReviewed,
  speechAttempts: 0,
  speechSuccesses: 0,
});

describe("getNextBucket", () => {
  it("promotes bucket 0 to 1 on correct", () => {
    expect(getNextBucket(0, true)).toBe(1);
  });

  it("promotes bucket 1 to 2 on correct", () => {
    expect(getNextBucket(1, true)).toBe(2);
  });

  it("keeps bucket 2 at 2 on correct", () => {
    expect(getNextBucket(2, true)).toBe(2);
  });

  it("resets to 0 on incorrect from bucket 1", () => {
    expect(getNextBucket(1, false)).toBe(0);
  });

  it("resets to 0 on incorrect from bucket 2", () => {
    expect(getNextBucket(2, false)).toBe(0);
  });

  it("stays at 0 on incorrect from bucket 0", () => {
    expect(getNextBucket(0, false)).toBe(0);
  });
});

describe("getPackMastery", () => {
  it("returns 0 for empty word list", () => {
    expect(getPackMastery([], {})).toBe(0);
  });

  it("returns 0 when no words are mastered", () => {
    const words = [makeWord("a"), makeWord("b")];
    const progress = { a: makeProgress("a", 1) };
    expect(getPackMastery(words, progress)).toBe(0);
  });

  it("returns 1 when all words are mastered", () => {
    const words = [makeWord("a"), makeWord("b")];
    const progress = {
      a: makeProgress("a", 2),
      b: makeProgress("b", 2),
    };
    expect(getPackMastery(words, progress)).toBe(1);
  });

  it("returns correct ratio for partial mastery", () => {
    const words = [makeWord("a"), makeWord("b"), makeWord("c"), makeWord("d")];
    const progress = {
      a: makeProgress("a", 2),
      b: makeProgress("b", 1),
    };
    expect(getPackMastery(words, progress)).toBe(0.25);
  });
});

describe("getPackProgress", () => {
  it("returns 0 for empty word list", () => {
    expect(getPackProgress([], {})).toBe(0);
  });

  it("returns 0 when no words have been practiced", () => {
    const words = [makeWord("a"), makeWord("b")];
    expect(getPackProgress(words, {})).toBe(0);
  });

  it("returns correct ratio for partial progress", () => {
    const words = [makeWord("a"), makeWord("b")];
    const progress = {
      a: makeProgress("a", 0, 3),
    };
    expect(getPackProgress(words, progress)).toBe(0.5);
  });

  it("does not count words with 0 correctCount", () => {
    const words = [makeWord("a")];
    const progress = {
      a: makeProgress("a", 0, 0),
    };
    expect(getPackProgress(words, progress)).toBe(0);
  });
});

describe("getWordsForSession", () => {
  it("returns new words when no progress exists", () => {
    const words = [makeWord("a"), makeWord("b"), makeWord("c")];
    const result = getWordsForSession(words, {}, 10);
    expect(result).toHaveLength(3);
  });

  it("respects max parameter", () => {
    const words = Array.from({ length: 20 }, (_, i) => makeWord(`w${i}`));
    const result = getWordsForSession(words, {}, 5);
    expect(result).toHaveLength(5);
  });

  it("prioritizes due words over new words", () => {
    const words = [makeWord("due"), makeWord("new1"), makeWord("new2")];
    // "due" is in bucket 0 (always due), so it's a due word
    const progress = {
      due: makeProgress("due", 0, 1),
    };
    const result = getWordsForSession(words, progress, 1);
    // Due word should come first, so with max=1, we get the due word
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe("due");
  });
});
