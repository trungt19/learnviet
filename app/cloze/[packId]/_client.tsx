"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import { getPackById } from "@/data/packs";
import { sentencesByPack, Sentence } from "@/data/sentences";
import { smallBurst, celebrationBurst } from "@/lib/confetti";
import { playCorrectChime, playIncorrectBuzz } from "@/lib/sounds";
import { ProgressBar } from "@/components/ProgressBar";
import { ComboIndicator } from "@/components/ComboIndicator";
import { LivesDisplay } from "@/components/LivesDisplay";
import { OutOfLivesModal } from "@/components/OutOfLivesModal";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

function shuffle<T>(arr: T[]): T[] {
  const s = [...arr];
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return s;
}

interface ClozeQuestion {
  sentence: Sentence;
  blankIndex: number;
  correctWord: string;
  options: string[];
}

function generateClozeQuestions(
  sentences: Sentence[],
  allSentences: Sentence[]
): ClozeQuestion[] {
  const questions: ClozeQuestion[] = [];

  for (const sentence of sentences) {
    for (const blankIndex of sentence.blanks) {
      if (blankIndex >= sentence.words.length) continue;

      const correctWord = sentence.words[blankIndex];
      const distractorPool = new Set<string>();

      sentence.words.forEach((w, i) => {
        if (i !== blankIndex) distractorPool.add(w);
      });

      for (const other of allSentences) {
        if (other.id === sentence.id) continue;
        for (const w of other.words) {
          distractorPool.add(w);
        }
      }

      distractorPool.delete(correctWord);
      const distractors = shuffle(Array.from(distractorPool)).slice(0, 3);

      while (distractors.length < 3) {
        distractors.push(`${correctWord}?`);
      }

      const options = shuffle([correctWord, ...distractors]);

      questions.push({
        sentence,
        blankIndex,
        correctWord,
        options,
      });
    }
  }

  return shuffle(questions).slice(0, 10);
}

export default function ClozePage() {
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
    addMistake,
    loseLife,
    updateChallengeProgress,
  } = useAppStore();

  const pack = getPackById(packId, customPacks);

  const [questions, setQuestions] = useState<ClozeQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [totalXP, setTotalXP] = useState(0);
  const [shakeWrong, setShakeWrong] = useState(false);

  useEffect(() => {
    if (pack) {
      const packSentences = sentencesByPack[packId];
      if (packSentences && packSentences.length > 0) {
        const clozeQuestions = generateClozeQuestions(packSentences, packSentences);
        setQuestions(clozeQuestions);
      }
      setLastPack(packId);
      updateStreak();
    }
  }, [pack, packId]); // eslint-disable-line react-hooks/exhaustive-deps

  const currentQuestion = questions[currentIndex];

  const handleSelect = useCallback(
    (answer: string) => {
      if (showResult || !currentQuestion) return;

      setSelectedAnswer(answer);
      const correct = answer === currentQuestion.correctWord;
      setIsCorrect(correct);
      setShowResult(true);

      if (correct) {
        setCorrectCount((c) => c + 1);
        incrementCombo();
        addXP(10);
        setTotalXP((prev) => prev + 10);
        smallBurst();
        playCorrectChime();
        updateChallengeProgress("words", 1);
      } else {
        resetCombo();
        playIncorrectBuzz();
        setShakeWrong(true);
        setTimeout(() => setShakeWrong(false), 500);
        addMistake({
          wordId: currentQuestion.sentence.id,
          packId,
          question: currentQuestion.sentence.english,
          userAnswer: answer,
          correctAnswer: currentQuestion.correctWord,
          mode: "cloze",
        });
      }

      setTimeout(() => {
        if (currentIndex + 1 >= questions.length) {
          const finalCorrect = correctCount + (correct ? 1 : 0);
          const score = questions.length > 0 ? Math.round((finalCorrect / questions.length) * 100) : 0;
          if (score < 50 && !isPremium) {
            loseLife();
          }
          celebrationBurst();
          setIsComplete(true);
        } else {
          setCurrentIndex((i) => i + 1);
          setSelectedAnswer(null);
          setShowResult(false);
          setIsCorrect(false);
        }
      }, 1500);
    },
    [
      showResult,
      currentQuestion,
      currentIndex,
      questions.length,
      correctCount,
      packId,
      isPremium,
      incrementCombo,
      resetCombo,
      addXP,
      addMistake,
      loseLife,
      updateChallengeProgress,
    ]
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

  if (questions.length === 0 && pack) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">No sentences available for this pack</p>
        <Link href="/" className="text-jade-600 mt-4 inline-block">
          Go home
        </Link>
      </div>
    );
  }

  if (isComplete) {
    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
    const isPerfect = correctCount === questions.length;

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
            ? "Perfect Fill-ins!"
            : score >= 70
              ? "Great Job!"
              : "Keep Practicing!"}
        </h2>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6 max-w-xs mx-auto">
          <div className="text-4xl font-heading font-bold text-jade-600 mb-2">
            {score}%
          </div>
          <p className="text-sm text-gray-500">
            {correctCount} / {questions.length} correct
          </p>
          <p className="text-sm text-gold-600 font-bold mt-2">
            +{totalXP} XP
          </p>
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

  if (!currentQuestion) return null;

  const sentenceWords = currentQuestion.sentence.words;
  const blankIdx = currentQuestion.blankIndex;

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          &larr; Back
        </button>
        <h1 className="font-heading font-bold text-lg text-gray-800">
          {pack.emoji} Fill in the Blank
        </h1>
        <LivesDisplay />
      </div>

      <ProgressBar
        current={currentIndex + 1}
        total={questions.length}
        color={pack.color}
      />

      <div className="flex justify-center mt-3 mb-6">
        <ComboIndicator combo={currentCombo} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          {/* English prompt */}
          <div className="text-center mb-4">
            <p className="text-sm text-gray-500 mb-1">
              Fill in the missing word:
            </p>
            <p className="text-lg font-heading font-bold text-gray-800">
              &ldquo;{currentQuestion.sentence.english}&rdquo;
            </p>
          </div>

          {/* Vietnamese text */}
          <div className="text-center mb-2">
            <p className="text-xl text-gray-600">
              {currentQuestion.sentence.vietnamese}
            </p>
          </div>

          {/* Sentence with blank (pronunciation) */}
          <motion.div
            animate={shakeWrong ? { x: [0, -8, 8, -8, 8, 0] } : {}}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6"
          >
            <div className="flex flex-wrap gap-1 justify-center items-baseline text-lg">
              {sentenceWords.map((word, index) => {
                const isBlank = index === blankIdx;

                if (isBlank) {
                  return (
                    <span key={index} className="inline-block mx-1">
                      {showResult && selectedAnswer ? (
                        <motion.span
                          initial={{ scale: 0.8 }}
                          animate={{ scale: 1 }}
                          className={`font-heading font-bold px-2 py-1 rounded-lg ${
                            isCorrect
                              ? "text-jade-700 bg-jade-100"
                              : "text-red-700 bg-red-100"
                          }`}
                        >
                          {isCorrect ? selectedAnswer : currentQuestion.correctWord}
                        </motion.span>
                      ) : (
                        <span className="border-b-2 border-jade-400 px-4 py-1 text-transparent select-none font-heading">
                          {word}
                        </span>
                      )}
                    </span>
                  );
                }

                return (
                  <span
                    key={index}
                    className="font-heading font-bold text-gray-800 mx-0.5"
                  >
                    {word}
                  </span>
                );
              })}
            </div>

            {showResult && !isCorrect && selectedAnswer && (
              <motion.p
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center text-sm text-red-500 mt-3"
              >
                Your answer: <span className="line-through">{selectedAnswer}</span>
              </motion.p>
            )}
          </motion.div>

          {/* Options */}
          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedAnswer === option;
              const isAnswer = option === currentQuestion.correctWord;

              let buttonStyle =
                "border-gray-200 bg-white text-gray-800 hover:border-jade-300";

              if (showResult) {
                if (isAnswer) {
                  buttonStyle =
                    "border-jade-500 bg-jade-100 text-jade-800";
                } else if (isSelected && !isAnswer) {
                  buttonStyle =
                    "border-red-500 bg-red-100 text-red-800";
                } else {
                  buttonStyle =
                    "border-gray-200 bg-gray-50 text-gray-400";
                }
              }

              return (
                <motion.button
                  key={option}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSelect(option)}
                  disabled={showResult}
                  className={`p-4 rounded-xl border-2 font-heading font-bold text-sm transition-all ${buttonStyle}`}
                >
                  {option}
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
