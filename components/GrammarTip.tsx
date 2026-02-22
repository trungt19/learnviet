"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface GrammarTipData {
  title: string;
  points: string[];
  examples?: { vietnamese: string; pronunciation: string; english: string }[];
}

interface Props {
  tip: GrammarTipData;
}

export function GrammarTip({ tip }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-gold-50 border border-gold-200 rounded-xl text-left transition-colors hover:bg-gold-100"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">💡</span>
          <span className="font-heading font-bold text-sm text-gold-700">
            {tip.title}
          </span>
        </div>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          className="text-gold-400"
        >
          ▼
        </motion.span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="px-4 py-3 bg-white border border-t-0 border-gold-200 rounded-b-xl">
              <ul className="space-y-2">
                {tip.points.map((point, i) => (
                  <li key={i} className="text-sm text-gray-600 flex gap-2">
                    <span className="text-gold-400 shrink-0">•</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {tip.examples && tip.examples.length > 0 && (
                <div className="mt-3 pt-3 border-t border-gold-100">
                  <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wide">
                    Examples
                  </p>
                  {tip.examples.map((ex, i) => (
                    <div key={i} className="mb-2 last:mb-0">
                      <p className="text-base font-bold text-gray-800">
                        {ex.vietnamese}
                      </p>
                      <p className="text-sm text-gold-600 italic">
                        {ex.pronunciation}
                      </p>
                      <p className="text-xs text-gray-500">
                        {ex.english}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
