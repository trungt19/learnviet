"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const TONES = [
  {
    name: "Ngang (Level)",
    mark: "—",
    example: "ma",
    meaning: "ghost",
    description: "Flat, mid-level pitch. No diacritical mark.",
    color: "bg-jade-100 border-jade-300 text-jade-700",
    visual: 50,
  },
  {
    name: "Huyền (Falling)",
    mark: "`",
    example: "mà",
    meaning: "but",
    description: "Starts mid, drops low. Grave accent (`).",
    color: "bg-gold-100 border-gold-300 text-gold-700",
    visual: 30,
  },
  {
    name: "Sắc (Rising)",
    mark: "´",
    example: "má",
    meaning: "mom/cheek",
    description: "Starts mid, rises sharply. Acute accent (´).",
    color: "bg-aodai-100 border-aodai-300 text-aodai-700",
    visual: 80,
  },
  {
    name: "Hỏi (Dipping)",
    mark: "?",
    example: "mả",
    meaning: "tomb",
    description: "Drops then rises (like a question). Hook above (̉).",
    color: "bg-sky-100 border-sky-300 text-sky-700",
    visual: 25,
  },
  {
    name: "Ngã (Broken)",
    mark: "~",
    example: "mã",
    meaning: "horse/code",
    description: "Rises, breaks with a glottal stop, rises again. Tilde (~).",
    color: "bg-purple-100 border-purple-300 text-purple-700",
    visual: 70,
  },
  {
    name: "Nặng (Heavy)",
    mark: ".",
    example: "mạ",
    meaning: "rice seedling",
    description: "Short, drops sharply and cuts off. Dot below (.).",
    color: "bg-rose-100 border-rose-300 text-rose-700",
    visual: 10,
  },
];

export function TonesGuide() {
  const [activeTone, setActiveTone] = useState(0);
  const tone = TONES[activeTone];

  return (
    <div>
      <p className="text-sm text-gray-600 mb-4">
        Vietnamese has 6 tones. The same syllable with different tones means completely
        different things. Tap each tone to explore:
      </p>

      {/* Tone selector */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {TONES.map((t, i) => (
          <button
            key={t.name}
            onClick={() => setActiveTone(i)}
            className={`p-2 rounded-xl border-2 text-center transition-all ${
              activeTone === i
                ? t.color + " border-current font-bold"
                : "bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100"
            }`}
          >
            <div className="text-lg font-heading font-bold">{t.example}</div>
            <div className="text-[10px]">{t.name.split(" ")[0]}</div>
          </button>
        ))}
      </div>

      {/* Active tone detail */}
      <motion.div
        key={activeTone}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`rounded-xl p-4 border-2 ${tone.color}`}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-heading font-bold text-lg">{tone.name}</h3>
          <span className="text-3xl font-heading font-bold">{tone.example}</span>
        </div>
        <p className="text-sm mb-2">{tone.description}</p>
        <p className="text-xs opacity-80">
          Meaning: <span className="font-bold">{tone.meaning}</span>
        </p>

        {/* Visual pitch contour */}
        <div className="mt-3 h-12 relative bg-white/50 rounded-lg overflow-hidden">
          <svg viewBox="0 0 100 40" className="w-full h-full" preserveAspectRatio="none">
            {activeTone === 0 && (
              <path d="M 10 20 L 90 20" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            )}
            {activeTone === 1 && (
              <path d="M 10 15 Q 50 20 90 32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            )}
            {activeTone === 2 && (
              <path d="M 10 28 Q 50 20 90 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            )}
            {activeTone === 3 && (
              <path d="M 10 18 Q 35 32 60 28 Q 80 18 90 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            )}
            {activeTone === 4 && (
              <path d="M 10 22 Q 30 10 45 18 L 50 22 Q 65 10 90 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            )}
            {activeTone === 5 && (
              <path d="M 10 15 Q 40 18 60 30 L 65 35" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            )}
          </svg>
          <div className="absolute bottom-0.5 left-2 text-[8px] opacity-50">Low</div>
          <div className="absolute top-0.5 left-2 text-[8px] opacity-50">High</div>
        </div>
      </motion.div>

      {/* Quick reference */}
      <div className="mt-4 bg-gold-50 rounded-xl p-3 border border-gold-200">
        <p className="text-xs font-bold text-gold-700 mb-1">Quick Tip</p>
        <p className="text-xs text-gold-600">
          Northern Vietnamese distinguishes all 6 tones clearly. In Southern Vietnamese,
          hỏi and ngã tones often merge. Don&apos;t worry about perfection — context helps
          listeners understand you!
        </p>
      </div>
    </div>
  );
}
