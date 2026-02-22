"use client";

import { useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { DailyChallengeCard } from "@/components/DailyChallengeCard";

export default function ChallengesPage() {
  const {
    dailyChallenges,
    dailyChallengeStreak,
    refreshDailyChallenges,
    streakFreezes,
    addXP,
  } = useAppStore();

  const prevAllCompleteRef = useRef(false);

  useEffect(() => {
    refreshDailyChallenges();
  }, [refreshDailyChallenges]);

  const allComplete = useMemo(
    () => dailyChallenges.length > 0 && dailyChallenges.every((c) => c.completed),
    [dailyChallenges]
  );

  const completedCount = useMemo(
    () => dailyChallenges.filter((c) => c.completed).length,
    [dailyChallenges]
  );

  const totalXPEarned = useMemo(
    () =>
      dailyChallenges
        .filter((c) => c.completed)
        .reduce((sum, c) => sum + c.xpReward, 0),
    [dailyChallenges]
  );

  useEffect(() => {
    if (allComplete && !prevAllCompleteRef.current && dailyChallenges.length > 0) {
      addXP(50);
    }
    prevAllCompleteRef.current = allComplete;
  }, [allComplete, addXP, dailyChallenges.length]);

  if (dailyChallenges.length === 0) {
    return (
      <div className="py-6 text-center">
        <p className="text-gray-500">Loading challenges...</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="mb-4">
        <Link href="/" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
          &larr; Home
        </Link>
      </div>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-gray-800">
          🎯 Daily Challenges
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gold-50 border border-gold-200 rounded-2xl p-4 mb-6 flex items-center justify-between"
      >
        <div>
          <p className="text-lg font-heading font-bold text-gold-700">
            🔥 {dailyChallengeStreak} day challenge streak
          </p>
          <p className="text-xs text-gold-600 mt-0.5">
            Complete all 3 daily challenges to keep it going
          </p>
        </div>
        <div className="text-3xl">{dailyChallengeStreak >= 7 ? "💪" : "🔥"}</div>
      </motion.div>

      <div className="space-y-3 mb-6">
        {dailyChallenges.map((challenge, i) => (
          <motion.div
            key={challenge.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + i * 0.1 }}
          >
            <DailyChallengeCard challenge={challenge} />
          </motion.div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {allComplete ? (
          <motion.div
            key="complete"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="bg-jade-50 border border-jade-200 rounded-2xl p-5 text-center mb-6"
          >
            <span className="text-4xl block mb-2">🎉</span>
            <p className="font-heading font-bold text-lg text-jade-700">
              All challenges complete!
            </p>
            <p className="text-sm text-jade-600 mt-1">
              +50 XP bonus earned for finishing all three
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="bonus-hint"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-gold-50 border border-gold-200 rounded-2xl p-4 text-center mb-6"
          >
            <p className="text-sm font-bold text-gold-700">
              ⭐ Bonus: Complete all 3 for extra 50 XP!
            </p>
            <p className="text-xs text-gold-600 mt-1">
              {completedCount}/3 challenges done
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white border border-gold-100 rounded-2xl p-4 mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">XP earned from challenges today</p>
            <p className="text-xl font-heading font-bold text-jade-600">
              {totalXPEarned + (allComplete ? 50 : 0)} XP
            </p>
          </div>
          <div className="text-3xl">💰</div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gold-50 border border-gold-100 rounded-2xl p-4"
      >
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧊</span>
          <div>
            <p className="text-sm font-heading font-bold text-gray-700">
              You have {streakFreezes} streak freeze{streakFreezes !== 1 ? "s" : ""}
            </p>
            <p className="text-xs text-gray-500">
              A streak freeze protects your streak if you miss a day
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
