"use client";

import { VocabPack } from "@/types";
import { useAppStore } from "@/lib/store";
import { getPackProgress } from "@/lib/spacedRepetition";
import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

interface PackCardProps {
  pack: VocabPack;
  index: number;
}

export function PackCard({ pack, index }: PackCardProps) {
  const { wordProgress } = useAppStore();
  const progress = getPackProgress(pack.words, wordProgress);
  const [showActions, setShowActions] = useState(false);

  // SVG progress ring
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  return (
    <>
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05, duration: 0.3 }}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setShowActions(true)}
        aria-label={`${pack.name} — ${Math.round(progress * 100)}% complete, ${pack.words.length} words`}
        className="relative flex flex-col items-center p-4 rounded-2xl shadow-sm border border-gold-100 bg-white hover:shadow-md transition-shadow"
      >
        {/* Progress ring */}
        <div className="relative mb-2">
          <svg width="52" height="52" className="-rotate-90">
            <circle
              cx="26"
              cy="26"
              r={radius}
              fill="none"
              stroke="#f0e6d6"
              strokeWidth="4"
            />
            <circle
              cx="26"
              cy="26"
              r={radius}
              fill="none"
              stroke={pack.color}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500"
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-2xl">
            {pack.emoji}
          </span>
        </div>

        <span className="font-heading font-bold text-sm text-gray-800 text-center leading-tight">
          {pack.name}
        </span>
        <span className="text-[10px] text-gray-500 mt-0.5">
          {pack.words.length} words
        </span>
      </motion.button>

      {/* Action modal */}
      {showActions && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/30 backdrop-blur-sm"
          role="presentation"
          onClick={() => setShowActions(false)}
          onKeyDown={(e) => { if (e.key === "Escape") setShowActions(false); }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${pack.name} activities`}
            initial={{ y: 300 }}
            animate={{ y: 0 }}
            exit={{ y: 300 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white rounded-t-3xl p-6 pb-10 safe-bottom"
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">{pack.emoji}</span>
              <div>
                <h3 className="font-heading font-bold text-lg">{pack.name}</h3>
                <p className="text-sm text-gray-500">
                  {pack.words.length} words &middot;{" "}
                  {Math.round(progress * 100)}% complete
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <Link
                href={`/lesson/${pack.id}`}
                onClick={() => setShowActions(false)}
                className="flex items-center gap-3 p-4 rounded-xl bg-jade-50 hover:bg-jade-100 transition-colors"
              >
                <span className="text-2xl">📖</span>
                <div>
                  <div className="font-heading font-bold text-jade-700">
                    Learn
                  </div>
                  <div className="text-xs text-jade-600">
                    Flashcards with audio
                  </div>
                </div>
              </Link>

              <Link
                href={`/quiz/${pack.id}`}
                onClick={() => setShowActions(false)}
                className="flex items-center gap-3 p-4 rounded-xl bg-gold-50 hover:bg-gold-100 transition-colors"
              >
                <span className="text-2xl">📝</span>
                <div>
                  <div className="font-heading font-bold text-gold-700">
                    Quiz
                  </div>
                  <div className="text-xs text-gold-600">
                    Test your knowledge
                  </div>
                </div>
              </Link>

              <Link
                href={`/practice/${pack.id}`}
                onClick={() => setShowActions(false)}
                className="flex items-center gap-3 p-4 rounded-xl bg-aodai-50 hover:bg-aodai-100 transition-colors"
              >
                <span className="text-2xl">🎤</span>
                <div>
                  <div className="font-heading font-bold text-aodai-700">
                    Speak
                  </div>
                  <div className="text-xs text-aodai-600">
                    Practice pronunciation
                  </div>
                </div>
              </Link>

              <div className="flex gap-3">
                <Link
                  href={`/match/${pack.id}`}
                  onClick={() => setShowActions(false)}
                  className="flex-1 flex items-center gap-2 p-3 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors"
                >
                  <span className="text-xl">🃏</span>
                  <div>
                    <div className="font-heading font-bold text-purple-700 text-sm">
                      Match
                    </div>
                  </div>
                </Link>

                <Link
                  href={`/listen/${pack.id}`}
                  onClick={() => setShowActions(false)}
                  className="flex-1 flex items-center gap-2 p-3 rounded-xl bg-sky-50 hover:bg-sky-100 transition-colors"
                >
                  <span className="text-xl">👂</span>
                  <div>
                    <div className="font-heading font-bold text-sky-700 text-sm">
                      Listen
                    </div>
                  </div>
                </Link>
              </div>

              <div className="flex gap-3">
                <Link
                  href={`/cloze/${pack.id}`}
                  onClick={() => setShowActions(false)}
                  className="flex-1 flex items-center gap-2 p-3 rounded-xl bg-orange-50 hover:bg-orange-100 transition-colors"
                >
                  <span className="text-xl">✏️</span>
                  <div>
                    <div className="font-heading font-bold text-orange-700 text-sm">
                      Fill-in
                    </div>
                  </div>
                </Link>

                <Link
                  href={`/timed/${pack.id}`}
                  onClick={() => setShowActions(false)}
                  className="flex-1 flex items-center gap-2 p-3 rounded-xl bg-rose-50 hover:bg-rose-100 transition-colors"
                >
                  <span className="text-xl">⏱️</span>
                  <div>
                    <div className="font-heading font-bold text-rose-700 text-sm">
                      Timed
                    </div>
                  </div>
                </Link>
              </div>
            </div>

            <button
              onClick={() => setShowActions(false)}
              className="mt-4 w-full py-3 text-gray-500 text-sm font-medium"
            >
              Cancel
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}
