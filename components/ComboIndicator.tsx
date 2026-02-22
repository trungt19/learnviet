"use client";

import { motion, AnimatePresence } from "framer-motion";

interface Props {
  combo: number;
}

export function ComboIndicator({ combo }: Props) {
  if (combo < 2) return null;

  const multiplier = combo >= 20 ? 4 : combo >= 10 ? 3 : combo >= 5 ? 2 : 1;
  const color =
    multiplier >= 4
      ? "text-aodai-500 bg-aodai-50 border-aodai-200"
      : multiplier >= 3
        ? "text-gold-500 bg-gold-50 border-gold-200"
        : multiplier >= 2
          ? "text-gold-500 bg-gold-50 border-gold-200"
          : "text-jade-500 bg-jade-50 border-jade-200";

  const flames = multiplier >= 4 ? "🔥🔥🔥" : multiplier >= 3 ? "🔥🔥" : multiplier >= 2 ? "🔥" : "";

  return (
    <AnimatePresence>
      <motion.div
        key={combo}
        initial={{ scale: 0.5, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-sm font-heading font-bold ${color}`}
      >
        <span>{flames}</span>
        <span>{combo}x</span>
        {multiplier > 1 && (
          <span className="text-xs opacity-75">({multiplier}x XP)</span>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
