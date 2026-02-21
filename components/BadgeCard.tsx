"use client";

import { Badge } from "@/types";
import { motion } from "framer-motion";

interface BadgeCardProps {
  badge: Badge;
  index: number;
}

export function BadgeCard({ badge, index }: BadgeCardProps) {
  const isEarned = !!badge.unlockedAt;
  const date = badge.unlockedAt
    ? new Date(badge.unlockedAt).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`flex flex-col items-center p-4 rounded-2xl border transition-all ${
        isEarned
          ? "bg-white border-gold-300 shadow-sm"
          : "bg-gray-50 border-gray-100"
      }`}
    >
      <span
        className={`text-4xl mb-2 ${!isEarned ? "grayscale opacity-40" : ""}`}
      >
        {badge.emoji}
      </span>
      <span
        className={`font-heading font-bold text-xs text-center leading-tight ${
          isEarned ? "text-gray-800" : "text-gray-400"
        }`}
      >
        {badge.name}
      </span>
      <span className="text-[10px] text-gray-400 text-center mt-1">
        {badge.description}
      </span>
      {date && (
        <span className="text-[10px] text-jade-600 font-medium mt-1">
          {date}
        </span>
      )}
    </motion.div>
  );
}
