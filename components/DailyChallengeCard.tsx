"use client";

import { DailyChallenge } from "@/types";
import { motion } from "framer-motion";

export function DailyChallengeCard({ challenge }: { challenge: DailyChallenge }) {
  const progress = Math.min(1, challenge.current / challenge.target);
  const isComplete = challenge.completed;

  return (
    <div
      className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
        isComplete
          ? "bg-jade-50 border-jade-200"
          : "bg-white border-gold-100"
      }`}
    >
      <span className="text-2xl">{challenge.emoji}</span>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-heading font-bold ${
            isComplete ? "text-jade-600" : "text-gray-800"
          }`}>
            {challenge.title}
          </p>
          {isComplete && <span className="text-xs">✅</span>}
        </div>
        <p className="text-xs text-gray-500">{challenge.description}</p>

        <div className="mt-1.5 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            className={`h-full rounded-full ${
              isComplete ? "bg-jade-500" : "bg-gold-500"
            }`}
          />
        </div>

        <div className="flex justify-between mt-1">
          <span className="text-[10px] text-gray-400">
            {Math.min(challenge.current, challenge.target)}/{challenge.target}
          </span>
          <span className="text-[10px] font-bold text-gold-600">
            +{challenge.xpReward} XP
          </span>
        </div>
      </div>
    </div>
  );
}
