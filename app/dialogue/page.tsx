"use client";

import { dialogues } from "@/data/dialogues";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import Link from "next/link";

export default function DialogueHubPage() {
  const { dialogueProgress } = useAppStore();

  const completedCount = dialogues.filter(
    (d) => dialogueProgress[d.id]
  ).length;

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <Link href="/" className="text-gray-400 hover:text-gray-600 text-sm">
          ← Home
        </Link>
        <h1 className="font-heading font-bold text-lg">Dialogues</h1>
        <div className="w-12" />
      </div>

      <div className="bg-gradient-to-br from-jade-50 to-gold-50 rounded-2xl p-4 mb-6 border border-jade-100">
        <p className="text-sm text-gray-600">
          Practice real Vietnamese conversations with cultural context.
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {completedCount}/{dialogues.length} completed
        </p>
      </div>

      <div className="space-y-3">
        {dialogues.map((dialogue, i) => {
          const isCompleted = dialogueProgress[dialogue.id];
          return (
            <motion.div
              key={dialogue.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link
                href={`/dialogue/${dialogue.id}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-gold-100 hover:shadow-md transition-shadow"
              >
                <span className="text-3xl">{dialogue.emoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="font-heading font-bold text-gray-800">
                    {dialogue.title}
                  </div>
                  <div className="text-xs text-gray-500 truncate">
                    {dialogue.description}
                  </div>
                </div>
                {isCompleted ? (
                  <span className="text-jade-500 text-lg">✓</span>
                ) : (
                  <span className="text-gray-300 text-lg">→</span>
                )}
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
