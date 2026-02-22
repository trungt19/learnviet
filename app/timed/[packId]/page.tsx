"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback, useRef } from "react";
import { useAppStore } from "@/lib/store";
import { getPackById } from "@/data/packs";
import { smallBurst, celebrationBurst } from "@/lib/confetti";
import { playCorrectChime, playIncorrectBuzz } from "@/lib/sounds";
import { ComboIndicator } from "@/components/ComboIndicator";
import { LivesDisplay } from "@/components/LivesDisplay";
import { OutOfLivesModal } from "@/components/OutOfLivesModal";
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

const TOTAL_TIME = 60;

interface TimedQuestion {
  word: VocabWord;
  options: string[];
  correctAnswer: string;
}

function generateQuestion(word: VocabWord, allWords: VocabWord[]): TimedQuestion {
  const distractors = shuffle(allWords.filter((w) => w.id !== word.id))
    .slice(0, 3)
    .map((w) => w.english);
  const options = shuffle([...distractors, word.english]);
  return { word, options, correctAnswer: word.english };
}

export default function TimedChallengePage() {
  const params = useParams();
  const router = useRouter();
  const packId = params.packId as string;

  const {
    customPacks,
    currentCombo,
    lives,
    isPremium,
    addXP,
    updateStreak,
    setLastPack,
    incrementCombo,
    resetCombo,
    updateChallengeProgress,
  } = useAppStore();

  const pack = getPackById(packId, customPacks);

  const [phase, setPhase] = useState<"countdown" | "playing" | "complete">("countdown");
  const [countdownValue, setCountdownValue] = useState(3);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [score, setScore] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [totalXP, setTotalXP] = useState(0);
  const [question, setQuestion] = useState<TimedQuestion | null>(null);
  const [flashColor, setFlashColor] = useState<"green" | "red" | null>(null);
  const [questionKey, setQuestionKey] = useState(0);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const scoreRef = useRef(0);
  const xpRef = useRef(0);
  const comboRef = useRef(0);
  const bestComboRef = useRef(0);

  // Keep refs in sync
  useEffect(() => {
    comboRef.current = currentCombo;
    if (currentCombo > bestComboRef.current) {
      bestComboRef.current = currentCombo;
      setBestCombo(currentCombo);
    }
  }, [currentCombo]);

  // Countdown phase
  useEffect(() => {
    if (phase !== "countdown") return;

    if (countdownValue === 0) {
      setPhase("playing");
      return;
    }

    const timer = setTimeout(() => {
      setCountdownValue((v) => v - 1);
    }, 800);

    return () => clearTimeout(timer);
  }, [phase, countdownValue]);

  // Start the game
  useEffect(() => {
    if (phase !== "playing" || !pack) return;

    setLastPack(packId);
    updateStreak();
    resetCombo();

    const firstWord = shuffle(pack.words)[0];
    setQuestion(generateQuestion(firstWord, pack.words));

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          setPhase("complete");
          celebrationBurst();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [phase, pack]); // eslint-disable-line react-hooks/exhaustive-deps

  // Update challenge progress on completion
  useEffect(() => {
    if (phase === "complete" && scoreRef.current > 0) {
      updateChallengeProgress("timed", scoreRef.current);
    }
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleAnswer = useCallback(
    (answer: string) => {
      if (!question || !pack || phase !== "playing") return;

      const correct = answer === question.correctAnswer;

      if (correct) {
        scoreRef.current += 1;
        setScore(scoreRef.current);
        incrementCombo();
        addXP(10);
        xpRef.current += 10;
        setTotalXP(xpRef.current);
        smallBurst();
        playCorrectChime();
        setFlashColor("green");
      } else {
        resetCombo();
        playIncorrectBuzz();
        setFlashColor("red");
      }

      setTimeout(() => {
        setFlashColor(null);
        const nextWord = shuffle(pack.words)[0];
        setQuestion(generateQuestion(nextWord, pack.words));
        setQuestionKey((k) => k + 1);
      }, 150);
    },
    [question, pack, phase, incrementCombo, resetCombo, addXP]
  );

  if (lives <= 0 && !isPremium) {
    return <OutOfLivesModal />;
  }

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

  if (pack.words.length < 4) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Need at least 4 words for timed challenge</p>
        <Link href="/" className="text-jade-600 mt-4 inline-block">
          Go home
        </Link>
      </div>
    );
  }

  // Countdown screen
  if (phase === "countdown") {
    return (
      <div className="py-6">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => router.back()}
            className="text-gray-400 hover:text-gray-600 text-sm"
          >
            &larr; Back
          </button>
          <h1 className="font-heading font-bold text-lg text-gray-800">
            {pack.emoji} Timed Challenge
          </h1>
          <LivesDisplay />
        </div>

        <div className="flex flex-col items-center justify-center min-h-[60vh]">
          <AnimatePresence mode="wait">
            <motion.div
              key={countdownValue}
              initial={{ scale: 2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              {countdownValue > 0 ? (
                <span className="text-8xl font-heading font-bold text-jade-500">
                  {countdownValue}
                </span>
              ) : (
                <span className="text-6xl font-heading font-bold text-gold-600">
                  Go!
                </span>
              )}
            </motion.div>
          </AnimatePresence>
          <p className="text-gray-500 mt-4 text-sm">
            Answer as many as you can in 60 seconds!
          </p>
        </div>
      </div>
    );
  }

  // Completion screen
  if (phase === "complete") {
    const medal =
      score >= 25 ? "🥇" : score >= 15 ? "🥈" : score >= 10 ? "🥉" : "💪";
    const message =
      score >= 25
        ? "Incredible Speed!"
        : score >= 15
          ? "Great Performance!"
          : score >= 10
            ? "Nice Job!"
            : "Keep Practicing!";

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-12 text-center"
      >
        <span className="text-7xl block mb-4">{medal}</span>
        <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
          {message}
        </h2>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6 max-w-xs mx-auto">
          <div className="text-5xl font-heading font-bold text-jade-600 mb-3">
            {score}
          </div>
          <p className="text-sm text-gray-500 mb-4">
            correct answers
          </p>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Best Combo</span>
              <span className="font-bold text-gray-800">
                {bestCombo}x
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">XP Earned</span>
              <span className="font-bold text-gold-600">+{totalXP}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <button
            onClick={() => window.location.reload()}
            className="py-3 px-6 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors"
          >
            Play Again
          </button>
          <Link
            href={`/quiz/${packId}`}
            className="py-3 px-6 rounded-xl bg-gold-500 hover:bg-gold-600 text-white font-heading font-bold transition-colors text-center"
          >
            Try Quiz Mode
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

  // Game screen
  const timerPercent = (timeLeft / TOTAL_TIME) * 100;
  const timerColor =
    timeLeft > 30 ? "bg-jade-500" : timeLeft > 10 ? "bg-yellow-500" : "bg-red-500";

  return (
    <div className="py-6">
      {/* Flash overlay */}
      <AnimatePresence>
        {flashColor && (
          <motion.div
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className={`fixed inset-0 z-50 pointer-events-none ${
              flashColor === "green" ? "bg-jade-400" : "bg-red-400"
            }`}
          />
        )}
      </AnimatePresence>

      {/* Timer bar */}
      <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden mb-4">
        <motion.div
          className={`h-full rounded-full ${timerColor}`}
          animate={{ width: `${timerPercent}%` }}
          transition={{ duration: 0.5, ease: "linear" }}
        />
      </div>

      {/* Header with score and timer */}
      <div className="flex items-center justify-between mb-4">
        <div className="text-2xl font-heading font-bold text-gray-800">
          {timeLeft}s
        </div>
        <ComboIndicator combo={currentCombo} />
        <div className="text-right">
          <div className="text-3xl font-heading font-bold text-jade-600">
            {score}
          </div>
          <div className="text-xs text-gray-500">score</div>
        </div>
      </div>

      {/* Question card */}
      <AnimatePresence mode="wait">
        {question && (
          <motion.div
            key={questionKey}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.15 }}
            className="mt-6"
          >
            {/* Word display */}
            <div className="text-center mb-8">
              <div className="text-4xl mb-2">{question.word.emoji}</div>
              <h2 className="text-3xl font-heading font-bold text-gray-800 mb-1">
                {question.word.vietnamese}
              </h2>
              {question.word.pronunciation && (
                <p className="text-sm text-gray-500">
                  {question.word.pronunciation}
                </p>
              )}
            </div>

            {/* Options */}
            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
              {question.options.map((option) => (
                <motion.button
                  key={option}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleAnswer(option)}
                  className="p-4 rounded-xl border-2 border-gray-200 bg-white text-gray-800 font-heading font-bold text-sm hover:border-jade-300 active:scale-95 transition-all"
                >
                  {option}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
