"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { MistakeEntry } from "@/types";

type FilterMode = "all" | "unreviewed" | "quiz" | "listen";

const MODE_LABELS: Record<MistakeEntry["mode"], string> = {
  quiz: "Quiz",
  listen: "Listen",
  cloze: "Cloze",
  sentence: "Sentence",
  timed: "Timed",
};

const MODE_COLORS: Record<MistakeEntry["mode"], string> = {
  quiz: "bg-jade-100 text-jade-700",
  listen: "bg-gold-100 text-gold-700",
  cloze: "bg-aodai-100 text-aodai-700",
  sentence: "bg-blue-100 text-blue-700",
  timed: "bg-purple-100 text-purple-700",
};

function getRelativeTime(timestamp: string): string {
  const diffMs = Date.now() - new Date(timestamp).getTime();
  const minutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return `${Math.floor(days / 7)}w ago`;
}

export default function MistakesPage() {
  const router = useRouter();
  const { mistakes, markMistakeReviewed, clearReviewedMistakes } = useAppStore();

  const [filter, setFilter] = useState<FilterMode>("all");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const unreviewedCount = mistakes.filter((m) => !m.reviewed).length;

  const filteredMistakes = mistakes.filter((m) => {
    if (filter === "all") return true;
    if (filter === "unreviewed") return !m.reviewed;
    return m.mode === filter;
  });

  const hasReviewed = mistakes.some((m) => m.reviewed);

  const filterTabs: { key: FilterMode; label: string }[] = [
    { key: "all", label: "All" },
    { key: "unreviewed", label: "Unreviewed" },
    { key: "quiz", label: "Quiz" },
    { key: "listen", label: "Listen" },
  ];

  if (!mounted) {
    return (
      <div className="py-6">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gold-100 rounded w-48" />
          <div className="h-4 bg-gold-100 rounded w-40" />
          <div className="space-y-3 mt-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-gold-100 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-2">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          &larr; Back
        </button>
        <div className="w-12" />
      </div>

      <h1 className="font-heading text-2xl font-bold text-gray-800 mb-1">
        Mistake Review
      </h1>

      <p className="text-sm text-gray-500 mb-4">
        {unreviewedCount > 0
          ? `${unreviewedCount} unreviewed mistake${unreviewedCount === 1 ? "" : "s"}`
          : "All mistakes reviewed"}
      </p>

      {mistakes.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-16"
        >
          <span className="text-5xl block mb-4">🎉</span>
          <h2 className="font-heading text-xl font-bold text-gray-700 mb-2">
            No mistakes yet!
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Keep learning! Mistakes will appear here for review.
          </p>
          <Link
            href="/"
            className="inline-block py-3 px-6 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors"
          >
            Start Learning
          </Link>
        </motion.div>
      ) : (
        <>
          <div className="flex gap-1 overflow-x-auto pb-2 mb-4">
            {filterTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-3 py-1.5 text-xs font-bold rounded-full whitespace-nowrap transition-colors ${
                  filter === tab.key
                    ? "bg-jade-500 text-white"
                    : "bg-gold-50 text-gray-600 hover:bg-gold-100"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            <AnimatePresence>
              {filteredMistakes.length === 0 ? (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-gray-400 py-8"
                >
                  No mistakes in this category
                </motion.p>
              ) : (
                filteredMistakes.map((mistake, index) => (
                  <motion.div
                    key={mistake.timestamp}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ delay: index * 0.03 }}
                    className={`bg-white rounded-2xl p-4 shadow-sm border transition-colors ${
                      mistake.reviewed
                        ? "border-gray-200 opacity-60"
                        : "border-gold-100"
                    }`}
                  >
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      {mistake.question}
                    </p>

                    <div className="flex flex-col gap-1 mb-3">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-aodai-100 text-aodai-600 text-xs font-bold">
                          ✗
                        </span>
                        <span className="text-sm text-aodai-600 line-through">
                          {mistake.userAnswer}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 flex items-center justify-center rounded-full bg-jade-100 text-jade-600 text-xs font-bold">
                          ✓
                        </span>
                        <span className="text-sm text-jade-600 font-medium">
                          {mistake.correctAnswer}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${MODE_COLORS[mistake.mode]}`}>
                          {MODE_LABELS[mistake.mode]}
                        </span>
                        <span className="text-[10px] text-gray-400">
                          {getRelativeTime(mistake.timestamp)}
                        </span>
                      </div>

                      {!mistake.reviewed ? (
                        <button
                          onClick={() => markMistakeReviewed(mistake.timestamp)}
                          className="text-xs font-bold text-jade-600 hover:text-jade-700 transition-colors"
                        >
                          Mark Reviewed
                        </button>
                      ) : (
                        <span className="text-[10px] text-gray-400 italic">Reviewed</span>
                      )}
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <div className="mt-6 space-y-3">
            <Link
              href="/"
              className="block w-full py-3 px-4 rounded-xl bg-jade-50 hover:bg-jade-100 text-jade-700 font-heading font-bold text-sm text-center transition-colors"
            >
              Practice Hard Words
            </Link>

            {hasReviewed && (
              <button
                onClick={clearReviewedMistakes}
                className="block w-full py-3 px-4 rounded-xl bg-aodai-50 hover:bg-aodai-100 text-aodai-600 font-medium text-sm text-center transition-colors"
              >
                Clear Reviewed Mistakes
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
