"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import { getPackById } from "@/data/packs";
import { speakWord } from "@/lib/audio";
import { smallBurst, celebrationBurst } from "@/lib/confetti";
import { playCorrectChime, playIncorrectBuzz } from "@/lib/sounds";
import { ProgressBar } from "@/components/ProgressBar";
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

interface ListenQuestion {
  word: VocabWord;
  options: VocabWord[];
}

export default function ListenPage() {
  const params = useParams();
  const router = useRouter();
  const packId = params.packId as string;

  const {
    customPacks,
    addXP,
    updateStreak,
    updateWordProgress,
    setLastPack,
    lives,
    isPremium,
    loseLife,
  } = useAppStore();

  const pack = getPackById(packId, customPacks);

  const [questions, setQuestions] = useState<ListenQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (pack && pack.words.length >= 4) {
      const words = shuffle(pack.words).slice(0, 10);
      const qs: ListenQuestion[] = words.map((word) => {
        const distractors = shuffle(
          pack.words.filter((w) => w.id !== word.id)
        ).slice(0, 3);
        return {
          word,
          options: shuffle([word, ...distractors]),
        };
      });
      setQuestions(qs);
      setLastPack(packId);
      updateStreak();
    }
  }, [pack, packId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Auto-play audio when question changes
  useEffect(() => {
    if (questions[currentIndex] && !showResult) {
      const q = questions[currentIndex];
      playAudio(q.word);
    }
  }, [currentIndex, questions]); // eslint-disable-line react-hooks/exhaustive-deps

  const playAudio = async (word: VocabWord) => {
    setIsPlaying(true);
    await speakWord(word.id, word.vietnamese);
    setIsPlaying(false);
  };

  const handleSelect = useCallback(
    (option: VocabWord) => {
      if (showResult) return;
      const q = questions[currentIndex];
      if (!q) return;

      setSelectedId(option.id);
      const correct = option.id === q.word.id;
      setIsCorrect(correct);
      setShowResult(true);

      updateWordProgress(q.word.id, packId, correct);

      if (correct) {
        setCorrectCount((c) => c + 1);
        addXP(10);
        smallBurst();
        playCorrectChime();
      } else {
        playIncorrectBuzz();
      }

      setTimeout(() => {
        if (currentIndex + 1 >= questions.length) {
          const finalCorrect = correct ? correctCount + 1 : correctCount;
          const score = Math.round((finalCorrect / questions.length) * 100);
          if (score < 50) loseLife();
          celebrationBurst();
          setIsComplete(true);
        } else {
          setCurrentIndex((i) => i + 1);
          setSelectedId(null);
          setShowResult(false);
          setIsCorrect(false);
        }
      }, 1500);
    },
    [showResult, questions, currentIndex, correctCount, packId, addXP, updateWordProgress, loseLife]
  );

  if (!pack) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Pack not found</p>
        <Link href="/" className="text-jade-600 mt-4 inline-block">Go home</Link>
      </div>
    );
  }

  if (lives <= 0 && !isPremium) {
    return <OutOfLivesModal />;
  }

  if (pack.words.length < 4) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Need at least 4 words for listening quiz</p>
        <Link href="/" className="text-jade-600 mt-4 inline-block">Go home</Link>
      </div>
    );
  }

  if (isComplete) {
    const score = Math.round((correctCount / questions.length) * 100);
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-12 text-center"
      >
        <span className="text-6xl block mb-4">👂</span>
        <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
          Listening Complete!
        </h2>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6 max-w-xs mx-auto">
          <div className="text-4xl font-heading font-bold text-jade-600 mb-2">
            {score}%
          </div>
          <p className="text-sm text-gray-500">
            {correctCount} / {questions.length} correct
          </p>
          <p className="text-sm text-gold-600 font-bold mt-2">
            +{correctCount * 10} XP
          </p>
        </div>

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <button
            onClick={() => window.location.reload()}
            className="py-3 px-6 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-heading font-bold transition-colors"
          >
            Play Again 🔄
          </button>
          <Link href="/" className="py-3 px-6 text-gray-500 text-sm text-center">
            Back to Home
          </Link>
        </div>
      </motion.div>
    );
  }

  const currentQ = questions[currentIndex];

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => router.back()} className="text-gray-400 hover:text-gray-600 text-sm">
          ← Back
        </button>
        <h1 className="font-heading font-bold text-lg">{pack.emoji} Listen</h1>
        <div className="w-12" />
      </div>

      <ProgressBar current={currentIndex + 1} total={questions.length} color="#0288D1" />

      <div className="mt-8">
        <AnimatePresence mode="wait">
          {currentQ && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="text-center"
            >
              <p className="text-sm text-gray-500 mb-4">
                Listen and choose the correct word
              </p>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => playAudio(currentQ.word)}
                disabled={isPlaying}
                className="w-24 h-24 mx-auto mb-8 rounded-full bg-sky-100 hover:bg-sky-200 flex items-center justify-center text-4xl transition-colors"
              >
                {isPlaying ? (
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 0.8 }}
                  >
                    🔊
                  </motion.span>
                ) : (
                  "🔈"
                )}
              </motion.button>

              <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
                {currentQ.options.map((option) => {
                  const isThis = selectedId === option.id;
                  const isAnswer = option.id === currentQ.word.id;

                  let bg = "bg-white border-gold-200 hover:border-sky-300";
                  if (showResult && isAnswer) bg = "bg-jade-100 border-jade-500";
                  if (showResult && isThis && !isAnswer) bg = "bg-aodai-100 border-aodai-500";

                  return (
                    <motion.button
                      key={option.id}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleSelect(option)}
                      disabled={showResult}
                      className={`p-4 rounded-xl border-2 transition-colors ${bg}`}
                    >
                      <div className="text-xl mb-1">{option.emoji}</div>
                      <div className="font-heading font-bold text-sm">
                        {option.english}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
