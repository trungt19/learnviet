"use client";

import { useAppStore } from "@/lib/store";
import { LivesDisplay } from "@/components/LivesDisplay";
import { motion } from "framer-motion";

export function XPBar() {
  const { xp, level, currentStreak } = useAppStore();
  const xpInLevel = xp % 100;
  const progress = xpInLevel / 100;

  return (
    <div className="flex items-center gap-3 px-4 py-2 max-w-lg mx-auto">
      {/* Level circle */}
      <div className="relative flex-shrink-0">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold-400 to-aodai-500 flex items-center justify-center">
          <span className="text-white font-heading font-bold text-sm">
            {level}
          </span>
        </div>
      </div>

      {/* XP progress bar */}
      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium text-gray-600">
            Level {level}
          </span>
          <span className="text-xs text-gray-500">{xpInLevel}/100 XP</span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={xpInLevel}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Level ${level} progress: ${xpInLevel} of 100 XP`}
          className="h-2 bg-gold-100 rounded-full overflow-hidden"
        >
          <motion.div
            className="h-full bg-gradient-to-r from-gold-400 to-aodai-500 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Lives */}
      <div className="flex-shrink-0">
        <LivesDisplay />
      </div>

      {/* Streak */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <span className="text-lg">🔥</span>
        <span className="font-heading font-bold text-aodai-600 text-sm">
          {currentStreak}
        </span>
      </div>
    </div>
  );
}
