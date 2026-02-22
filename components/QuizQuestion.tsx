"use client";

import { useState } from "react";
import { VocabWord } from "@/types";
import { normalizeForQuiz } from "@/lib/speechRecognition";
import { motion } from "framer-motion";

interface MultipleChoiceProps {
  type: "multiple-choice";
  word: VocabWord;
  options: string[];
  onAnswer: (correct: boolean) => void;
}

interface FillInBlankProps {
  type: "fill-in-blank";
  word: VocabWord;
  onAnswer: (correct: boolean) => void;
}

type QuizQuestionProps = MultipleChoiceProps | FillInBlankProps;

export function QuizQuestion(props: QuizQuestionProps) {
  const { word, onAnswer } = props;
  const [selected, setSelected] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const handleMultipleChoice = (option: string) => {
    if (showResult) return;
    setSelected(option);
    const correct = normalizeForQuiz(option) === normalizeForQuiz(word.vietnamese);
    setIsCorrect(correct);
    setShowResult(true);
    setTimeout(() => onAnswer(correct), 1200);
  };

  const handleFillInBlank = () => {
    if (showResult || !inputValue.trim()) return;
    // Lenient: accept with or without diacritics
    const correct =
      normalizeForQuiz(inputValue) === normalizeForQuiz(word.vietnamese);
    setIsCorrect(correct);
    setShowResult(true);
    setTimeout(() => onAnswer(correct), 1200);
  };

  if (props.type === "fill-in-blank") {
    return (
      <div className="w-full max-w-sm mx-auto">
        <div className="text-center mb-8">
          <span className="text-4xl block mb-3">{word.emoji}</span>
          <h3 className="font-heading text-xl font-bold text-gray-800">
            How do you say &quot;{word.english}&quot; in Vietnamese?
          </h3>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleFillInBlank()}
            placeholder="Type the Vietnamese word..."
            aria-label={`Type Vietnamese for "${word.english}"`}
            disabled={showResult}
            autoFocus
            className={`w-full px-4 py-3 rounded-xl border-2 text-center font-heading text-lg outline-none transition-colors ${
              showResult
                ? isCorrect
                  ? "border-jade-500 bg-jade-50"
                  : "border-aodai-500 bg-aodai-50"
                : "border-gold-200 focus:border-jade-400 bg-white"
            }`}
          />

          {!showResult && (
            <button
              onClick={handleFillInBlank}
              disabled={!inputValue.trim()}
              className="w-full py-3 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Check
            </button>
          )}

          {showResult && !isCorrect && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              aria-live="polite"
              className="text-center text-sm text-aodai-600"
            >
              The correct answer is:{" "}
              <span className="font-bold" lang="vi">{word.vietnamese}</span>
            </motion.p>
          )}

          {showResult && isCorrect && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              aria-live="polite"
              className="text-center text-sm text-jade-600 font-bold"
            >
              Correct! ✓
            </motion.p>
          )}
        </div>
      </div>
    );
  }

  // Multiple choice
  const { options } = props;

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="text-center mb-8">
        <span className="text-4xl block mb-3">{word.emoji}</span>
        <h3 className="font-heading text-xl font-bold text-gray-800">
          What is &quot;{word.english}&quot; in Vietnamese?
        </h3>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {options.map((option) => {
          const isThis = selected === option;
          const isAnswer =
            normalizeForQuiz(option) ===
            normalizeForQuiz(word.vietnamese);

          let bg = "bg-white border-gold-200 hover:border-jade-300";
          if (showResult && isAnswer) bg = "bg-jade-100 border-jade-500";
          if (showResult && isThis && !isAnswer) bg = "bg-aodai-100 border-aodai-500";

          return (
            <motion.button
              key={option}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleMultipleChoice(option)}
              disabled={showResult}
              className={`p-4 rounded-xl border-2 font-heading font-bold text-sm transition-colors ${bg}`}
            >
              <span lang="vi">{option}</span>
            </motion.button>
          );
        })}
      </div>

      {showResult && !isCorrect && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          aria-live="polite"
          className="text-center text-sm text-aodai-600 mt-4"
        >
          The correct answer is:{" "}
          <span className="font-bold" lang="vi">{word.vietnamese}</span>
        </motion.p>
      )}
    </div>
  );
}
