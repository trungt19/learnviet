"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { useAppStore } from "@/lib/store";
import { TonesGuide } from "@/components/TonesGuide";

const DIALOGUE_SCENARIOS = [
  {
    id: "calling-ba",
    title: "Calling Bà",
    emoji: "📞",
    description: "Practice a phone call home to grandma",
  },
  {
    id: "tet-gathering",
    title: "Tết Family Gathering",
    emoji: "🧧",
    description: "Navigate a Lunar New Year celebration",
  },
  {
    id: "meeting-elders",
    title: "Meeting the Elders",
    emoji: "🙏",
    description: "Respectful introductions at family gatherings",
  },
];

const PRONOUN_CHART = [
  { english: "I (general)", vietnamese: "Tôi", pronunciation: "toy" },
  { english: "I (to elders)", vietnamese: "Con", pronunciation: "kon" },
  { english: "You (older male)", vietnamese: "Anh", pronunciation: "ahn" },
  { english: "You (older female)", vietnamese: "Chị", pronunciation: "chee" },
  { english: "You (younger)", vietnamese: "Em", pronunciation: "em" },
  { english: "Grandmother", vietnamese: "Bà", pronunciation: "bah" },
  { english: "Grandfather", vietnamese: "Ông", pronunciation: "ohm" },
];

const CULTURAL_PACKS = [
  { id: "celebration", name: "Celebrations", emoji: "🎉", wordCount: 10, href: "/lesson/celebration" },
  { id: "nha", name: "Home Life", emoji: "🏠", wordCount: 10, href: "/lesson/nha" },
  { id: "int-tet", name: "Tết", emoji: "🧧", wordCount: 10, href: "/lesson/int-tet" },
  { id: "int-family-dinner", name: "Family Dinner", emoji: "🍚", wordCount: 10, href: "/lesson/int-family-dinner" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0 },
};

export default function HeritagePage() {
  const { dialogueProgress } = useAppStore();

  const dialoguesCompleted = useMemo(
    () => Object.values(dialogueProgress).filter(Boolean).length,
    [dialogueProgress]
  );

  return (
    <div className="py-6">
      <div className="mb-4">
        <Link
          href="/dashboard"
          className="text-sm text-gray-400 hover:text-gray-600 transition-colors"
        >
          &larr; Dashboard
        </Link>
      </div>

      {/* Hero header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <span className="text-5xl block mb-3">🇻🇳</span>
        <h1 className="font-heading text-3xl font-bold text-gray-800">
          Heritage Learner
        </h1>
        <p className="text-sm text-aodai-600 font-medium mt-1">
          For Vietnamese-Americans reconnecting with their roots
        </p>
        <p className="text-xs text-gray-500 mt-3 max-w-sm mx-auto leading-relaxed">
          You grew up hearing Vietnamese at home, catching words at family dinners, and
          understanding more than you can say. This path bridges the gap
          — helping you speak the language your family carried across oceans.
          Preserving heritage starts with you.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-6"
      >
        {/* Section 1: Vietnamese Tones */}
        <motion.section
          variants={itemVariants}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gold-100"
        >
          <div className="flex items-center gap-3 mb-4">
            <span className="text-2xl">🎵</span>
            <div>
              <h2 className="font-heading font-bold text-lg text-gray-800">
                The 6 Vietnamese Tones
              </h2>
              <p className="text-xs text-gray-500">
                Master the tonal system that makes Vietnamese unique
              </p>
            </div>
          </div>

          <TonesGuide />
        </motion.section>

        {/* Section 2: Cultural Conversations */}
        <motion.section
          variants={itemVariants}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gold-100"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">💬</span>
            <div>
              <h2 className="font-heading font-bold text-lg text-gray-800">
                Cultural Conversations
              </h2>
              <p className="text-xs text-gray-500">
                Practice real-world scenarios
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Dialogues built around situations you actually encounter as a
            Vietnamese-American. Practice what to say and how to say it respectfully.
          </p>

          <div className="space-y-2">
            {DIALOGUE_SCENARIOS.map((scenario) => {
              const isCompleted = dialogueProgress[scenario.id] === true;
              return (
                <Link
                  key={scenario.id}
                  href={`/dialogue/${scenario.id}`}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${
                    isCompleted
                      ? "bg-jade-50 border-jade-200"
                      : "bg-gold-50 border-gold-100 hover:bg-gold-100"
                  }`}
                >
                  <span className="text-xl">{scenario.emoji}</span>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-800">
                      {scenario.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      {scenario.description}
                    </p>
                  </div>
                  {isCompleted ? (
                    <span className="text-jade-500 text-sm">✅</span>
                  ) : (
                    <span className="text-gray-300 text-sm">&rarr;</span>
                  )}
                </Link>
              );
            })}
          </div>

          <p className="text-xs text-gray-400 mt-3 text-center">
            {dialoguesCompleted} of {DIALOGUE_SCENARIOS.length} dialogues completed
          </p>

          <Link
            href="/dialogue"
            className="block w-full py-3 mt-3 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold text-sm text-center transition-colors"
          >
            See All Dialogues
          </Link>
        </motion.section>

        {/* Section 3: Formal Speech & Pronouns */}
        <motion.section
          variants={itemVariants}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gold-100"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">🗣️</span>
            <div>
              <h2 className="font-heading font-bold text-lg text-gray-800">
                Pronouns & Respect
              </h2>
              <p className="text-xs text-gray-500">
                Learn to address people correctly
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Vietnamese pronouns change based on who you&apos;re talking to. Using the wrong
            one can seem disrespectful. Learn the system so you always sound polite.
          </p>

          {/* Pronoun chart */}
          <div className="bg-gold-50 rounded-xl overflow-hidden border border-gold-100 mb-4">
            <div className="grid grid-cols-3 gap-px bg-gold-100">
              <div className="bg-gold-200 px-3 py-2 text-xs font-bold text-gray-700">
                English
              </div>
              <div className="bg-gold-200 px-3 py-2 text-xs font-bold text-gray-700">
                Vietnamese
              </div>
              <div className="bg-gold-200 px-3 py-2 text-xs font-bold text-gray-700">
                Pronunciation
              </div>
              {PRONOUN_CHART.map((row) => (
                <div key={row.english} className="contents">
                  <div className="bg-white px-3 py-2 text-xs text-gray-600">
                    {row.english}
                  </div>
                  <div className="bg-white px-3 py-2 text-xs font-bold text-gray-800">
                    {row.vietnamese}
                  </div>
                  <div className="bg-white px-3 py-2 text-xs text-gold-600 italic">
                    {row.pronunciation}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>

        {/* Section 4: Diacritics Guide */}
        <motion.section
          variants={itemVariants}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gold-100"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">✍️</span>
            <div>
              <h2 className="font-heading font-bold text-lg text-gray-800">
                Vietnamese Diacritics
              </h2>
              <p className="text-xs text-gray-500">
                Special characters in the Vietnamese alphabet
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Vietnamese uses the Latin alphabet with extra letters and diacritics.
            These marks change both the vowel sound and the tone.
          </p>

          <div className="space-y-3">
            <div className="bg-gold-50 rounded-xl p-3 border border-gold-100">
              <p className="text-xs font-bold text-gray-700 mb-2">Extra Vowels</p>
              <div className="flex flex-wrap gap-2">
                {["ă", "â", "ê", "ô", "ơ", "ư"].map((char) => (
                  <span
                    key={char}
                    className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gold-200 font-heading font-bold text-lg text-aodai-600"
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-gold-50 rounded-xl p-3 border border-gold-100">
              <p className="text-xs font-bold text-gray-700 mb-2">Extra Consonant</p>
              <div className="flex gap-2">
                <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gold-200 font-heading font-bold text-lg text-aodai-600">
                  đ
                </span>
                <span className="text-xs text-gray-500 self-center">
                  Pronounced like &quot;d&quot; in English (crossed d)
                </span>
              </div>
            </div>

            <div className="bg-gold-50 rounded-xl p-3 border border-gold-100">
              <p className="text-xs font-bold text-gray-700 mb-2">6 Tone Marks</p>
              <div className="flex flex-wrap gap-2">
                {[
                  { mark: "a", label: "ngang" },
                  { mark: "à", label: "huyền" },
                  { mark: "á", label: "sắc" },
                  { mark: "ả", label: "hỏi" },
                  { mark: "ã", label: "ngã" },
                  { mark: "ạ", label: "nặng" },
                ].map((t) => (
                  <div
                    key={t.label}
                    className="flex flex-col items-center gap-0.5"
                  >
                    <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-white border border-gold-200 font-heading font-bold text-lg text-jade-600">
                      {t.mark}
                    </span>
                    <span className="text-[9px] text-gray-400">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* Section 5: Cultural Vocabulary */}
        <motion.section
          variants={itemVariants}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gold-100"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-2xl">🇻🇳</span>
            <div>
              <h2 className="font-heading font-bold text-lg text-gray-800">
                Cultural Vocabulary
              </h2>
              <p className="text-xs text-gray-500">
                Words for traditions, celebrations, and family life
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {CULTURAL_PACKS.map((pack) => (
              <Link
                key={pack.id}
                href={pack.href}
                className="flex flex-col items-center gap-1.5 p-4 rounded-xl bg-gold-50 border border-gold-100 hover:bg-gold-100 transition-colors text-center"
              >
                <span className="text-3xl">{pack.emoji}</span>
                <span className="text-sm font-heading font-bold text-gray-800">
                  {pack.name}
                </span>
                <span className="text-xs text-gray-500">
                  {pack.wordCount} words
                </span>
              </Link>
            ))}
          </div>
        </motion.section>

        {/* Grammar tips link */}
        <motion.section variants={itemVariants}>
          <Link
            href="/grammar"
            className="block w-full py-4 px-5 rounded-2xl bg-gold-50 hover:bg-gold-100 border border-gold-200 text-center transition-colors"
          >
            <span className="text-2xl block mb-1">📚</span>
            <span className="font-heading font-bold text-sm text-gold-700">
              Vietnamese Grammar Tips
            </span>
            <span className="block text-xs text-gold-600 mt-0.5">
              Pack-by-pack grammar explanations
            </span>
          </Link>
        </motion.section>
      </motion.div>
    </div>
  );
}
