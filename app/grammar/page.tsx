"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { GrammarTip } from "@/components/GrammarTip";
import { grammarTips } from "@/data/grammar";

const GRAMMAR_ORDER = [
  { key: "greetings", emoji: "👋", pack: "Greetings" },
  { key: "numbers", emoji: "🔢", pack: "Numbers" },
  { key: "colors", emoji: "🎨", pack: "Colors" },
  { key: "family", emoji: "👨‍👩‍👧‍👦", pack: "Family" },
  { key: "food", emoji: "🍜", pack: "Food & Drink" },
  { key: "animals", emoji: "🐕", pack: "Animals" },
  { key: "body", emoji: "🫁", pack: "Body Parts" },
  { key: "bas-house", emoji: "🏠", pack: "At Home" },
  { key: "celebration", emoji: "🎉", pack: "Celebrations" },
  { key: "phrases", emoji: "💬", pack: "Common Phrases" },
  { key: "feelings", emoji: "😊", pack: "Feelings" },
  { key: "nha", emoji: "👵", pack: "Grandma's House" },
];

export default function GrammarPage() {
  return (
    <div className="py-6">
      <div className="mb-4">
        <Link
          href="/heritage"
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          &larr; Heritage Hub
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="font-heading text-2xl font-bold text-gray-800">
          📚 Grammar Tips
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Essential Vietnamese grammar, organized by vocabulary pack
        </p>
      </motion.div>

      <div>
        {GRAMMAR_ORDER.map(({ key, emoji, pack }, i) => {
          const tip = grammarTips[key];
          if (!tip) return null;

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="flex items-center gap-2 mb-1 mt-2">
                <span className="text-sm">{emoji}</span>
                <span className="text-xs text-gray-400 font-medium">{pack}</span>
              </div>
              <GrammarTip tip={tip} />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
