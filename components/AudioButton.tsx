"use client";

import { useState } from "react";
import { speakWord, speakVietnamese, unlockAudio } from "@/lib/audio";
import { motion } from "framer-motion";

interface AudioButtonProps {
  text: string;
  wordId?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AudioButton({ text, wordId, size = "md", className = "" }: AudioButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = async (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    if (isSpeaking) return;
    unlockAudio();
    setIsSpeaking(true);
    try {
      if (wordId) {
        await speakWord(wordId, text);
      } else {
        await speakVietnamese(text);
      }
    } finally {
      setIsSpeaking(false);
    }
  };

  const sizeClasses = {
    sm: "w-8 h-8 text-sm",
    md: "w-10 h-10 text-base",
    lg: "w-14 h-14 text-xl",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.9 }}
      onClick={handleSpeak}
      className={`rounded-full bg-jade-100 hover:bg-jade-200 active:bg-jade-300 flex items-center justify-center transition-colors ${sizeClasses[size]} ${className}`}
      aria-label="Play pronunciation"
    >
      {isSpeaking ? (
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
        >
          🔊
        </motion.span>
      ) : (
        <span>🔈</span>
      )}
    </motion.button>
  );
}
