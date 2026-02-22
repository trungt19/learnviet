"use client";

import { useState } from "react";
import { VocabWord } from "@/types";
import { motion } from "framer-motion";
import { AudioButton } from "@/components/AudioButton";
import { unlockAudio } from "@/lib/audio";

interface FlashCardProps {
  word: VocabWord;
  onResult: (correct: boolean) => void;
}

const toneColors: Record<string, string> = {
  "ngang": "bg-gray-100 text-gray-600",
  "sắc": "bg-aodai-100 text-aodai-700",
  "huyền": "bg-sky-100 text-sky-700",
  "hỏi": "bg-jade-100 text-jade-700",
  "ngã": "bg-gold-100 text-gold-700",
  "nặng": "bg-lotus-100 text-lotus-700",
};

export function FlashCard({ word, onResult }: FlashCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      unlockAudio();
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto perspective-1000">
      <div
        role="button"
        tabIndex={0}
        onClick={handleFlip}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); handleFlip(); } }}
        aria-label={isFlipped ? `${word.vietnamese}, ${word.english}` : `${word.english}. Tap to reveal Vietnamese`}
        className="relative w-full cursor-pointer"
        style={{ minHeight: 320 }}
      >
        {/* Card container with 3D flip */}
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full"
        >
          {/* Front side */}
          <div
            className="absolute inset-0 rounded-3xl bg-white shadow-lg border border-gold-100 p-8 flex flex-col items-center justify-center"
            style={{ backfaceVisibility: "hidden", minHeight: 320 }}
          >
            <span className="text-6xl mb-4">{word.emoji}</span>
            <h2 className="font-heading text-2xl font-bold text-gray-800 text-center">
              {word.english}
            </h2>
            <p className="text-sm text-gray-400 mt-4">Tap to reveal</p>
          </div>

          {/* Back side */}
          <div
            className="rounded-3xl bg-gradient-to-br from-jade-50 to-gold-50 shadow-lg border border-jade-100 p-8 flex flex-col items-center justify-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              minHeight: 320,
            }}
          >
            <span className="text-4xl mb-2">{word.emoji}</span>
            <h2 className="font-heading text-2xl font-bold text-aodai-700 text-center mb-1" lang="vi">
              {word.vietnamese}
            </h2>
            {word.pronunciation && (
              <p className="text-sm text-jade-600 italic mb-1">
                {word.pronunciation}
              </p>
            )}
            {word.tone && (
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium mb-2 ${toneColors[word.tone] || "bg-gray-100 text-gray-600"}`}>
                {word.tone}
              </span>
            )}
            <p className="text-gray-500 text-sm mb-2">{word.english}</p>
            <AudioButton text={word.vietnamese} wordId={word.id} size="lg" />
            {word.culturalNote && (
              <div className="mt-4 p-3 bg-white/60 rounded-xl">
                <p className="text-xs text-gray-600 leading-relaxed">
                  💡 {word.culturalNote}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Action buttons - show after flip */}
      {isFlipped && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex gap-4 mt-6 justify-center"
        >
          <button
            onClick={() => onResult(false)}
            className="flex-1 py-3 px-6 rounded-xl bg-aodai-100 hover:bg-aodai-200 text-aodai-700 font-heading font-bold transition-colors"
          >
            Again 🔄
          </button>
          <button
            onClick={() => onResult(true)}
            className="flex-1 py-3 px-6 rounded-xl bg-jade-100 hover:bg-jade-200 text-jade-700 font-heading font-bold transition-colors"
          >
            Got it ✓
          </button>
        </motion.div>
      )}
    </div>
  );
}
