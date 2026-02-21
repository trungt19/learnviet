"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import { getPackById } from "@/data/packs";
import { getWordsForSession } from "@/lib/spacedRepetition";
import { QuizQuestion } from "@/components/QuizQuestion";
import { ProgressBar } from "@/components/ProgressBar";
import { OutOfLivesModal } from "@/components/OutOfLivesModal";
import { smallBurst, celebrationBurst } from "@/lib/confetti";
import { playCorrectChime, playIncorrectBuzz } from "@/lib/sounds";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { VocabWord } from "@/types";

function shuffle<T>(arr: T[]): T[] {
  const s = [...arr];
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return s;
}

function generateOptions(
  correctWord: VocabWord,
  allWords: VocabWord[]
): string[] {
  const distractors = allWords
    .filter((w) => w.id !== correctWord.id)
    .map((w) => w.vietnamese);

  const shuffledDistractors = shuffle(distractors).slice(0, 3);
  const options = [...shuffledDistractors, correctWord.vietnamese];
  return shuffle(options);
}

interface QuizItem {
  word: VocabWord;
  type: "multiple-choice" | "fill-in-blank";
  options?: string[];
}

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const packId = params.packId as string;

  const {
    wordProgress,
    customPacks,
    addXP,
    updateStreak,
    updateWordProgress,
    unlockBadge,
    badges,
    setLastPack,
    lives,
    isPremium,
    loseLife,
  } = useAppStore();

  const pack = getPackById(packId, customPacks);

  const [quizItems, setQuizItems] = useState<QuizItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [newBadges, setNewBadges] = useState<string[]>([]);

  useEffect(() => {
    if (pack) {
      const words = getWordsForSession(pack.words, wordProgress, 10);
      const sessionWords = words.length > 0 ? words : shuffle(pack.words).slice(0, 10);
      const useFillInBlank = pack.words.length >= 4;

      const items: QuizItem[] = sessionWords.map((word, i) => {
        if (useFillInBlank && i % 5 === 4) {
          return { word, type: "fill-in-blank" };
        }

        if (pack.words.length >= 4) {
          return {
            word,
            type: "multiple-choice",
            options: generateOptions(word, pack.words),
          };
        }

        return { word, type: "fill-in-blank" };
      });

      setQuizItems(items);
      setLastPack(packId);
      updateStreak();
    }
  }, [pack, packId]); // eslint-disable-line react-hooks/exhaustive-deps

  const checkBadges = useCallback(
    (finalCorrect: number, totalQuestions: number) => {
      const earned: string[] = [];

      const firstQuiz = badges.find((b) => b.id === "first_quiz");
      if (firstQuiz && !firstQuiz.unlockedAt) {
        unlockBadge("first_quiz");
        earned.push("first_quiz");
      }

      if (finalCorrect === totalQuestions) {
        const perfectQuiz = badges.find((b) => b.id === "perfect_quiz");
        if (perfectQuiz && !perfectQuiz.unlockedAt) {
          unlockBadge("perfect_quiz");
          earned.push("perfect_quiz");
        }
      }

      setNewBadges(earned);
    },
    [badges, unlockBadge]
  );

  const handleAnswer = useCallback(
    (correct: boolean) => {
      const item = quizItems[currentIndex];
      if (!item) return;

      updateWordProgress(item.word.id, packId, correct);

      if (correct) {
        setCorrectCount((c) => c + 1);
        addXP(10);
        smallBurst();
        playCorrectChime();
      } else {
        playIncorrectBuzz();
      }

      if (currentIndex + 1 >= quizItems.length) {
        const finalCorrect = correct ? correctCount + 1 : correctCount;
        const score = Math.round((finalCorrect / quizItems.length) * 100);
        if (score < 50) loseLife();
        if (finalCorrect === quizItems.length) addXP(25);
        celebrationBurst();
        checkBadges(finalCorrect, quizItems.length);
        setIsComplete(true);
        if (correct) setCorrectCount((c) => c + 1);
      } else {
        setCurrentIndex((i) => i + 1);
      }
    },
    [currentIndex, quizItems, correctCount, packId, addXP, updateWordProgress, checkBadges, loseLife]
  );

  if (!pack) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Pack not found</p>
        <Link href="/" className="text-jade-600 mt-4 inline-block">
          Go home
        </Link>
      </div>
    );
  }

  if (lives <= 0 && !isPremium) {
    return <OutOfLivesModal />;
  }

  if (isComplete) {
    const score = Math.round((correctCount / quizItems.length) * 100);
    const isPerfect = correctCount === quizItems.length;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-12 text-center"
      >
        <span className="text-6xl block mb-4">
          {isPerfect ? "🏆" : score >= 70 ? "🎉" : "💪"}
        </span>
        <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
          {isPerfect
            ? "Perfect Score!"
            : score >= 70
              ? "Great Job!"
              : "Keep Practicing!"}
        </h2>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6 max-w-xs mx-auto">
          <div className="text-4xl font-heading font-bold text-jade-600 mb-2">
            {score}%
          </div>
          <p className="text-sm text-gray-500">
            {correctCount} / {quizItems.length} correct
          </p>
          <p className="text-sm text-gold-600 font-bold mt-2">
            +{correctCount * 10 + (isPerfect ? 25 : 0)} XP
          </p>
        </div>

        {newBadges.length > 0 && (
          <div className="mb-6">
            <p className="text-sm text-gray-500 mb-2">Badges earned:</p>
            {newBadges.map((id) => {
              const badge = badges.find((b) => b.id === id);
              return badge ? (
                <span key={id} className="text-2xl mx-1">
                  {badge.emoji}
                </span>
              ) : null;
            })}
          </div>
        )}

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <Link
            href={`/practice/${packId}`}
            className="py-3 px-6 rounded-xl bg-aodai-500 hover:bg-aodai-600 text-white font-heading font-bold transition-colors text-center"
          >
            Practice Speaking 🎤
          </Link>
          <Link
            href={`/lesson/${packId}`}
            className="py-3 px-6 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors text-center"
          >
            Review Flashcards 📖
          </Link>
          <Link
            href="/"
            className="py-3 px-6 text-gray-500 text-sm text-center"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          ← Back
        </button>
        <h1 className="font-heading font-bold text-lg">
          {pack.emoji} Quiz
        </h1>
        <div className="w-12" />
      </div>

      <ProgressBar
        current={currentIndex + 1}
        total={quizItems.length}
        color={pack.color}
      />

      <div className="mt-8">
        <AnimatePresence mode="wait">
          {quizItems[currentIndex] && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {quizItems[currentIndex].type === "multiple-choice" ? (
                <QuizQuestion
                  type="multiple-choice"
                  word={quizItems[currentIndex].word}
                  options={quizItems[currentIndex].options!}
                  onAnswer={handleAnswer}
                />
              ) : (
                <QuizQuestion
                  type="fill-in-blank"
                  word={quizItems[currentIndex].word}
                  onAnswer={handleAnswer}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
