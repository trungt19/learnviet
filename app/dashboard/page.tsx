"use client";

import { useAppStore } from "@/lib/store";
import { vocabularyPacks } from "@/data/packs";
import { getPackProgress, getPackMastery } from "@/lib/spacedRepetition";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { VocabPack } from "@/types";

function StreakCalendar({ streakHistory }: { streakHistory: { date: string; xpEarned: number }[] }) {
  const days: { date: string; xp: number }[] = [];
  const today = new Date();

  for (let i = 48; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split("T")[0];
    const entry = streakHistory.find((h) => h.date === dateStr);
    days.push({ date: dateStr, xp: entry?.xpEarned || 0 });
  }

  return (
    <div className="grid grid-cols-7 gap-1">
      {days.map((day) => (
        <div
          key={day.date}
          title={`${day.date}: ${day.xp} XP`}
          className={`w-5 h-5 rounded-sm transition-colors ${
            day.xp > 50
              ? "bg-jade-500"
              : day.xp > 20
                ? "bg-jade-400"
                : day.xp > 0
                  ? "bg-jade-200"
                  : "bg-gold-100"
          }`}
        />
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const {
    xp,
    level,
    currentStreak,
    longestStreak,
    streakHistory,
    wordProgress,
    badges,
    customPacks,
    resetProgress,
  } = useAppStore();

  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const allPacks = [...vocabularyPacks, ...customPacks];
  const allWords = allPacks.flatMap((p) => p.words);
  const totalWords = allWords.length;
  const masteredWords = allWords.filter(
    (w) => wordProgress[w.id]?.bucket === 2
  ).length;
  const overallMastery = totalWords > 0 ? Math.round((masteredWords / totalWords) * 100) : 0;

  const allProgress = Object.values(wordProgress);
  const totalSpeechAttempts = allProgress.reduce((sum, p) => sum + p.speechAttempts, 0);
  const totalSpeechSuccesses = allProgress.reduce((sum, p) => sum + p.speechSuccesses, 0);
  const speechAccuracy =
    totalSpeechAttempts > 0
      ? Math.round((totalSpeechSuccesses / totalSpeechAttempts) * 100)
      : 0;

  const earnedBadges = badges.filter((b) => b.unlockedAt);

  return (
    <div className="py-6">
      <h1 className="font-heading text-2xl font-bold text-gray-800 mb-6">
        📊 Your Progress
      </h1>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="text-2xl font-heading font-bold text-jade-600">
            {overallMastery}%
          </div>
          <div className="text-xs text-gray-500">Overall Mastery</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="text-2xl font-heading font-bold text-gold-600">
            {xp}
          </div>
          <div className="text-xs text-gray-500">Total XP (Level {level})</div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="text-2xl font-heading font-bold text-aodai-600">
            🔥 {currentStreak}
          </div>
          <div className="text-xs text-gray-500">
            Current Streak (Best: {longestStreak})
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
          <div className="text-2xl font-heading font-bold text-jade-600">
            🎙️ {speechAccuracy}%
          </div>
          <div className="text-xs text-gray-500">
            Speech ({totalSpeechAttempts} tries)
          </div>
        </div>
      </div>

      <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100 mb-6">
        <h2 className="font-heading font-bold text-sm text-gray-700 mb-3">
          Activity (last 7 weeks)
        </h2>
        <StreakCalendar streakHistory={streakHistory} />
      </section>

      <section className="mb-6">
        <h2 className="font-heading font-bold text-sm text-gray-700 mb-3">
          Pack Progress
        </h2>
        <div className="space-y-2">
          {allPacks.map((pack: VocabPack) => {
            const progress = getPackProgress(pack.words, wordProgress);
            const mastery = getPackMastery(pack.words, wordProgress);
            return (
              <div
                key={pack.id}
                className="bg-white rounded-xl p-3 shadow-sm border border-gold-100"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium">
                    {pack.emoji} {pack.name}
                  </span>
                  <span className="text-xs text-gray-500">
                    {Math.round(mastery * 100)}% mastered
                  </span>
                </div>
                <div className="h-2 bg-gold-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${progress * 100}%`,
                      backgroundColor: pack.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100 mb-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-heading font-bold text-sm text-gray-700">
            Badges ({earnedBadges.length}/{badges.length})
          </h2>
          <Link href="/badges" className="text-xs text-jade-600">
            View all →
          </Link>
        </div>
        <div className="flex gap-2 flex-wrap">
          {badges.slice(0, 8).map((badge) => (
            <span
              key={badge.id}
              className={`text-2xl ${!badge.unlockedAt ? "grayscale opacity-40" : ""}`}
              title={badge.name}
            >
              {badge.emoji}
            </span>
          ))}
        </div>
      </section>

      <div className="space-y-3">
        <Link
          href="/leaderboard"
          className="block w-full py-3 px-4 rounded-xl bg-gold-50 hover:bg-gold-100 text-gold-700 font-heading font-bold text-sm text-center transition-colors"
        >
          🏆 Leaderboard
        </Link>

        <Link
          href="/mistakes"
          className="block w-full py-3 px-4 rounded-xl bg-aodai-50 hover:bg-aodai-100 text-aodai-600 font-heading font-bold text-sm text-center transition-colors"
        >
          📝 Review Mistakes
        </Link>

        <Link
          href="/heritage"
          className="block w-full py-3 px-4 rounded-xl bg-gold-50 hover:bg-gold-100 text-gold-700 font-heading font-bold text-sm text-center transition-colors"
        >
          🇻🇳 Heritage Hub
        </Link>

        <Link
          href="/grammar"
          className="block w-full py-3 px-4 rounded-xl bg-jade-50 hover:bg-jade-100 text-jade-700 font-heading font-bold text-sm text-center transition-colors"
        >
          📚 Grammar Tips
        </Link>

        <Link
          href="/dashboard/packs"
          className="block w-full py-3 px-4 rounded-xl bg-jade-50 hover:bg-jade-100 text-jade-700 font-heading font-bold text-sm text-center transition-colors"
        >
          ✏️ Manage Custom Packs
        </Link>

        <button
          onClick={() => setShowResetConfirm(true)}
          className="block w-full py-3 px-4 rounded-xl bg-aodai-50 hover:bg-aodai-100 text-aodai-600 font-medium text-sm text-center transition-colors"
        >
          Reset All Progress
        </button>
      </div>

      {showResetConfirm && (
        /* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm p-4"
          onClick={() => setShowResetConfirm(false)}
          onKeyDown={(e) => { if (e.key === "Escape") setShowResetConfirm(false); }}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl"
          >
            <h3 className="font-heading font-bold text-lg mb-2">
              Reset Progress?
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              This will erase all your XP, streaks, badges, and word progress.
              This cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 font-medium text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  resetProgress();
                  setShowResetConfirm(false);
                }}
                className="flex-1 py-2 rounded-xl bg-aodai-500 hover:bg-aodai-600 text-white font-medium text-sm transition-colors"
              >
                Reset
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
