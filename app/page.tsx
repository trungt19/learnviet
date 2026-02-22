"use client";

import { useAppStore } from "@/lib/store";
import { vocabularyPacks } from "@/data/packs";
import { PackCard } from "@/components/PackCard";
import { Onboarding } from "@/components/Onboarding";
import { AudioButton } from "@/components/AudioButton";
import { VocabPack, VocabWord } from "@/types";
import Link from "next/link";
import { useMemo } from "react";
import { motion } from "framer-motion";

function getWordOfTheDay(allWords: VocabWord[]): VocabWord {
  const today = new Date();
  const dayIndex =
    (today.getFullYear() * 366 + today.getMonth() * 31 + today.getDate()) %
    allWords.length;
  return allWords[dayIndex];
}

function DailyGoalCard({ dailyGoalXP, todayXP }: { dailyGoalXP: number; todayXP: number }) {
  const progress = Math.min(todayXP / dailyGoalXP, 1);
  const complete = todayXP >= dailyGoalXP;

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gold-100">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-heading font-bold text-gray-700">
          {complete ? "🎯 Daily Goal Complete!" : "🎯 Daily Goal"}
        </span>
        <span className="text-xs text-gray-500">
          {todayXP}/{dailyGoalXP} XP
        </span>
      </div>
      <div className="h-3 bg-gold-100 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full ${complete ? "bg-jade-500" : "bg-gradient-to-r from-gold-400 to-aodai-500"}`}
          initial={{ width: 0 }}
          animate={{ width: `${progress * 100}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function WordOfTheDayCard({ word }: { word: VocabWord }) {
  return (
    <div className="bg-gradient-to-br from-aodai-50 to-gold-50 rounded-2xl p-5 border border-aodai-100">
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-aodai-600 uppercase tracking-wide">
          Word of the Day
        </span>
        <AudioButton text={word.vietnamese} wordId={word.id} size="sm" />
      </div>
      <div className="flex items-center gap-3 mt-2">
        <span className="text-3xl">{word.emoji}</span>
        <div>
          <div className="font-heading font-bold text-xl text-gray-800">
            {word.vietnamese}
          </div>
          {word.pronunciation && (
            <div className="text-xs text-gray-500 italic">
              {word.pronunciation}
            </div>
          )}
          {word.tone && (
            <div className="text-xs text-gold-600 font-medium">
              tone: {word.tone}
            </div>
          )}
          <div className="text-sm text-gray-600">{word.english}</div>
        </div>
      </div>
      {word.culturalNote && (
        <p className="text-xs text-gray-500 mt-3 leading-relaxed">
          💡 {word.culturalNote}
        </p>
      )}
    </div>
  );
}

export default function HomePage() {
  const {
    userName,
    hasOnboarded,
    lastPackId,
    customPacks,
    streakHistory,
    dailyGoalXP,
  } = useAppStore();

  const allPacks = [...vocabularyPacks, ...customPacks];
  const allWords = allPacks.flatMap((p) => p.words);
  const lastPack = lastPackId
    ? allPacks.find((p) => p.id === lastPackId)
    : null;

  const wordOfDay = useMemo(() => getWordOfTheDay(allWords), [allWords]);

  // Calculate today's XP
  const today = new Date().toISOString().split("T")[0];
  const todayXP =
    streakHistory.find((d) => d.date === today)?.xpEarned || 0;

  const basicPacks = vocabularyPacks.filter((p) => p.category === "basic");
  const intermediatePacks = vocabularyPacks.filter(
    (p) => p.category === "intermediate"
  );
  const culturalPacks = vocabularyPacks.filter(
    (p) => p.category === "cultural"
  );

  if (!hasOnboarded) {
    return <Onboarding />;
  }

  return (
    <div className="py-6">
      {/* Greeting */}
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-bold text-gray-800">
          {userName ? `Xin chào, ${userName}!` : "Xin chào!"}  👋
        </h1>
        <p className="text-gray-500 text-sm mt-1">
          Ready to learn some Vietnamese?
        </p>
      </div>

      {/* Daily Goal */}
      <div className="mb-4">
        <DailyGoalCard dailyGoalXP={dailyGoalXP} todayXP={todayXP} />
      </div>

      {/* Word of the Day */}
      <div className="mb-6">
        <WordOfTheDayCard word={wordOfDay} />
      </div>

      {/* Continue Learning */}
      {lastPack && (
        <section className="mb-6">
          <Link
            href={`/lesson/${lastPack.id}`}
            className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-jade-50 to-gold-50 border border-jade-100 hover:shadow-md transition-shadow"
          >
            <span className="text-3xl">{lastPack.emoji}</span>
            <div className="flex-1">
              <div className="text-xs text-jade-600 font-medium">
                Continue Learning
              </div>
              <div className="font-heading font-bold text-gray-800">
                {lastPack.name}
              </div>
            </div>
            <span className="text-jade-500 text-2xl">→</span>
          </Link>
        </section>
      )}

      {/* Basic Packs */}
      <section className="mb-6">
        <h2 className="font-heading font-bold text-lg text-gray-700 mb-3">
          📚 Basic
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {basicPacks.map((pack, i) => (
            <PackCard key={pack.id} pack={pack} index={i} />
          ))}
        </div>
      </section>

      {/* Intermediate Sentence Packs */}
      <section className="mb-6">
        <h2 className="font-heading font-bold text-lg text-gray-700 mb-3">
          💬 Intermediate Sentences
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {intermediatePacks.map((pack, i) => (
            <PackCard key={pack.id} pack={pack} index={i + basicPacks.length} />
          ))}
        </div>
      </section>

      {/* Cultural Packs */}
      <section className="mb-6">
        <h2 className="font-heading font-bold text-lg text-gray-700 mb-3">
          🇻🇳 Cultural
        </h2>
        <div className="grid grid-cols-3 gap-3">
          {culturalPacks.map((pack, i) => (
            <PackCard key={pack.id} pack={pack} index={i + basicPacks.length + intermediatePacks.length} />
          ))}
        </div>
      </section>

      {/* Dialogues CTA */}
      <section className="mb-6">
        <Link
          href="/dialogue"
          className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-jade-50 to-aodai-50 border border-jade-100 hover:shadow-md transition-shadow"
        >
          <span className="text-3xl">💬</span>
          <div className="flex-1">
            <div className="font-heading font-bold text-gray-800">
              Cultural Dialogues
            </div>
            <div className="text-xs text-gray-500">
              Practice real Vietnamese conversations
            </div>
          </div>
          <span className="text-jade-500 text-2xl">→</span>
        </Link>
      </section>

      {/* Heritage Hub CTA */}
      <section className="mb-6">
        <Link
          href="/heritage"
          className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-gold-50 to-aodai-50 border border-gold-100 hover:shadow-md transition-shadow"
        >
          <span className="text-3xl">🇻🇳</span>
          <div className="flex-1">
            <div className="font-heading font-bold text-gray-800">
              Heritage Learner
            </div>
            <div className="text-xs text-gray-500">
              Tones, diacritics, grammar &amp; cultural guides
            </div>
          </div>
          <span className="text-gold-500 text-2xl">&rarr;</span>
        </Link>
      </section>

      {/* Custom Packs */}
      {customPacks.length > 0 && (
        <section className="mb-6">
          <h2 className="font-heading font-bold text-lg text-gray-700 mb-3">
            ✏️ My Packs
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {customPacks.map((pack: VocabPack, i: number) => (
              <PackCard
                key={pack.id}
                pack={pack}
                index={i + basicPacks.length + intermediatePacks.length + culturalPacks.length}
              />
            ))}
          </div>
        </section>
      )}

      {/* Create custom pack link */}
      <div className="text-center mt-4">
        <Link
          href="/dashboard/packs"
          className="inline-flex items-center gap-2 text-sm text-jade-600 hover:text-jade-700 font-medium"
        >
          <span>✨</span> Create your own vocabulary pack
        </Link>
      </div>
    </div>
  );
}
