"use client";

import { useState, useCallback } from "react";
import { Dialogue } from "@/types";
import { useAppStore } from "@/lib/store";
import { speakVietnamese } from "@/lib/audio";
import { smallBurst, celebrationBurst } from "@/lib/confetti";
import { playCorrectChime, playIncorrectBuzz } from "@/lib/sounds";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

type Phase = "dialogue" | "questions" | "complete";

export function DialoguePlayer({ dialogue }: { dialogue: Dialogue }) {
  const { addXP, updateStreak, completeDialogue } = useAppStore();

  const [phase, setPhase] = useState<Phase>("dialogue");
  const [revealedCount, setRevealedCount] = useState(1);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = useCallback(async (text: string) => {
    setIsSpeaking(true);
    await speakVietnamese(text);
    setIsSpeaking(false);
  }, []);

  const handleRevealNext = useCallback(() => {
    if (revealedCount < dialogue.lines.length) {
      setRevealedCount((c) => c + 1);
    } else {
      setPhase("questions");
      updateStreak();
    }
  }, [revealedCount, dialogue.lines.length, updateStreak]);

  const handleAnswer = useCallback(
    (index: number) => {
      if (showAnswer) return;
      setSelectedAnswer(index);
      setShowAnswer(true);

      const q = dialogue.questions[questionIndex];
      const correct = index === q.correctIndex;

      if (correct) {
        setCorrectAnswers((c) => c + 1);
        addXP(10);
        smallBurst();
        playCorrectChime();
      } else {
        playIncorrectBuzz();
      }

      setTimeout(() => {
        if (questionIndex + 1 >= dialogue.questions.length) {
          const finalCorrect = correct ? correctAnswers + 1 : correctAnswers;
          const completionXP = 15;
          addXP(completionXP);
          celebrationBurst();
          completeDialogue(dialogue.id);
          setPhase("complete");
          if (correct) setCorrectAnswers((c) => c + 1);
        } else {
          setQuestionIndex((i) => i + 1);
          setSelectedAnswer(null);
          setShowAnswer(false);
        }
      }, 1500);
    },
    [showAnswer, questionIndex, dialogue, correctAnswers, addXP, completeDialogue]
  );

  // Dialogue phase
  if (phase === "dialogue") {
    return (
      <div>
        <div className="space-y-3 mb-6">
          <AnimatePresence>
            {dialogue.lines.slice(0, revealedCount).map((line, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${isLeft ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl p-3 ${
                      isLeft
                        ? "bg-white border border-gold-100 rounded-tl-sm"
                        : "bg-jade-50 border border-jade-100 rounded-tr-sm"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-gray-500">
                        {line.speaker}
                      </span>
                      <button
                        onClick={() => handleSpeak(line.vietnamese)}
                        disabled={isSpeaking}
                        className="text-xs text-jade-500 hover:text-jade-600"
                      >
                        🔊
                      </button>
                    </div>
                    <p className="font-heading font-bold text-gray-800 text-sm">
                      {line.vietnamese}
                    </p>
                    <p className="text-xs text-gray-500 italic mt-0.5">
                      {line.pronunciation}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {line.english}
                    </p>
                    {line.culturalNote && (
                      <p className="text-xs text-gold-600 mt-1.5 bg-gold-50 rounded-lg px-2 py-1">
                        💡 {line.culturalNote}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <button
          onClick={handleRevealNext}
          className="w-full py-3 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors"
        >
          {revealedCount < dialogue.lines.length
            ? `Next Line (${revealedCount}/${dialogue.lines.length})`
            : "Start Questions →"}
        </button>
      </div>
    );
  }

  // Questions phase
  if (phase === "questions") {
    const q = dialogue.questions[questionIndex];
    return (
      <motion.div
        key={questionIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-center"
      >
        <div className="text-xs text-gray-500 mb-2">
          Question {questionIndex + 1} of {dialogue.questions.length}
        </div>
        <h3 className="font-heading font-bold text-lg text-gray-800 mb-6">
          {q.question}
        </h3>

        <div className="space-y-3 max-w-sm mx-auto">
          {q.options.map((option, i) => {
            let bg = "bg-white border-gold-200 hover:border-jade-300";
            if (showAnswer && i === q.correctIndex)
              bg = "bg-jade-100 border-jade-500 text-jade-800";
            if (showAnswer && i === selectedAnswer && i !== q.correctIndex)
              bg = "bg-aodai-100 border-aodai-500 text-aodai-800";

            return (
              <motion.button
                key={i}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleAnswer(i)}
                disabled={showAnswer}
                className={`w-full p-4 rounded-xl border-2 text-left font-medium transition-colors ${bg}`}
              >
                {option}
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // Complete phase
  const totalXP = correctAnswers * 10 + 15;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="py-8 text-center"
    >
      <span className="text-6xl block mb-4">🎉</span>
      <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
        Dialogue Complete!
      </h2>
      <p className="text-gray-500 mb-6">{dialogue.title}</p>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6 max-w-xs mx-auto">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-gray-500">Questions correct</span>
          <span className="font-bold text-jade-600">
            {correctAnswers}/{dialogue.questions.length}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-sm text-gray-500">XP earned</span>
          <span className="font-bold text-gold-600">+{totalXP}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 max-w-xs mx-auto">
        <Link
          href="/dialogue"
          className="py-3 px-6 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors text-center"
        >
          More Dialogues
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
