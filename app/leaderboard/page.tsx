"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import {
  generateLeaderboard,
  getTierName,
  getTierEmoji,
  getPromotionCount,
  getDemotionCount,
} from "@/lib/leaderboard";
import { LeaderboardEntry } from "@/types";

export default function LeaderboardPage() {
  const { userName, weeklyXP, leaderboardTier, weekStartDate } = useAppStore();

  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [userRank, setUserRank] = useState(0);

  const tierName = getTierName(leaderboardTier);
  const tierEmoji = getTierEmoji(leaderboardTier);
  const promotionCount = getPromotionCount();
  const demotionCount = getDemotionCount();

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const weekStart = weekStartDate || today;
    const entries = generateLeaderboard(userName, weeklyXP, leaderboardTier, weekStart);
    setLeaderboard(entries);
    setUserRank(entries.findIndex((e) => e.isUser) + 1);
  }, [userName, weeklyXP, leaderboardTier, weekStartDate]);

  const totalEntries = leaderboard.length;

  function getRankDisplay(rank: number): string {
    if (rank === 1) return "🥇";
    if (rank === 2) return "🥈";
    if (rank === 3) return "🥉";
    return `${rank}`;
  }

  function getRowZone(rank: number): "promotion" | "demotion" | "safe" {
    if (rank <= promotionCount) return "promotion";
    if (rank > totalEntries - demotionCount) return "demotion";
    return "safe";
  }

  if (leaderboard.length === 0) {
    return (
      <div className="py-6 text-center">
        <p className="text-gray-500">Loading leaderboard...</p>
      </div>
    );
  }

  return (
    <div className="py-6">
      <div className="mb-4">
        <Link href="/dashboard" className="text-sm text-gray-400 hover:text-gray-600 transition-colors">
          &larr; Dashboard
        </Link>
      </div>

      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-6">
        <span className="text-4xl block mb-2">{tierEmoji}</span>
        <h1 className="font-heading text-2xl font-bold text-gray-800">
          {tierName} League
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Week of {weekStartDate || "this week"}
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gold-50 border border-gold-200 rounded-2xl p-4 mb-6 text-center"
      >
        <p className="text-xs text-gold-600 font-medium mb-1">Your Rank</p>
        <p className="text-3xl font-heading font-bold text-gold-700">#{userRank}</p>
        <p className="text-sm text-gray-600 mt-1">{weeklyXP} XP this week</p>
      </motion.div>

      <div className="bg-white rounded-2xl border border-gold-100 overflow-hidden shadow-sm mb-6">
        <AnimatePresence>
          {leaderboard.map((entry, index) => {
            const rank = index + 1;
            const zone = getRowZone(rank);
            const isUser = entry.isUser;

            return (
              <motion.div
                key={`${entry.name}-${rank}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                className={`flex items-center gap-3 px-4 py-3 border-b border-gold-50 last:border-b-0 transition-colors ${
                  isUser ? "bg-gold-50" : "hover:bg-gold-50/50"
                } ${
                  zone === "promotion"
                    ? "border-l-4 border-l-jade-400"
                    : zone === "demotion"
                      ? "border-l-4 border-l-aodai-400"
                      : "border-l-4 border-l-transparent"
                }`}
              >
                <div className="w-8 text-center flex-shrink-0">
                  {rank <= 3 ? (
                    <span className="text-lg">{getRankDisplay(rank)}</span>
                  ) : (
                    <span className="text-sm font-bold text-gray-400">{rank}</span>
                  )}
                </div>

                <span className="text-xl flex-shrink-0">{entry.avatar}</span>

                <span className={`flex-1 text-sm truncate ${
                  isUser ? "font-bold text-gold-700" : "text-gray-700"
                }`}>
                  {entry.name}
                  {isUser && " (You)"}
                </span>

                <span className={`text-sm font-bold flex-shrink-0 ${
                  isUser ? "text-gold-600" : "text-gray-600"
                }`}>
                  {entry.xp.toLocaleString()} XP
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gold-50 border border-gold-100 rounded-2xl p-4 space-y-3"
      >
        <h3 className="font-heading font-bold text-sm text-gray-700">
          How Leagues Work
        </h3>
        <div className="flex items-start gap-2">
          <div className="w-3 h-3 rounded-sm bg-jade-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-gray-600">
            <span className="font-bold">Top {promotionCount}</span> advance to the next tier
          </p>
        </div>
        <div className="flex items-start gap-2">
          <div className="w-3 h-3 rounded-sm bg-aodai-400 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-gray-600">
            <span className="font-bold">Bottom {demotionCount}</span> drop down a tier
          </p>
        </div>
        <p className="text-xs text-gray-500">
          Earn XP through lessons, quizzes, and daily challenges to climb the leaderboard.
          Rankings reset every Monday.
        </p>
      </motion.div>
    </div>
  );
}
