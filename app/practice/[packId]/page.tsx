"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import { getPackById } from "@/data/packs";
import { getWordsForSession } from "@/lib/spacedRepetition";
import { isSpeechRecognitionSupported } from "@/lib/speechRecognition";
import { SpeechPractice } from "@/components/SpeechPractice";
import { AudioButton } from "@/components/AudioButton";
import { ProgressBar } from "@/components/ProgressBar";
import { OutOfLivesModal } from "@/components/OutOfLivesModal";
import { celebrationBurst } from "@/lib/confetti";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { VocabWord } from "@/types";

export default function PracticePage() {
  const params = useParams();
  const router = useRouter();
  const packId = params.packId as string;

  const {
    wordProgress,
    customPacks,
    addXP,
    updateStreak,
    recordSpeechAttempt,
    unlockBadge,
    badges,
    setLastPack,
    lives,
    isPremium,
    loseLife,
  } = useAppStore();

  const pack = getPackById(packId, customPacks);

  const [sessionWords, setSessionWords] = useState<VocabWord[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [successCount, setSuccessCount] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    setSpeechSupported(isSpeechRecognitionSupported());
  }, []);

  useEffect(() => {
    if (pack) {
      const words = getWordsForSession(pack.words, wordProgress, 10);
      setSessionWords(words.length > 0 ? words : pack.words.slice(0, 10));
      setLastPack(packId);
      updateStreak();
    }
  }, [pack, packId]); // eslint-disable-line react-hooks/exhaustive-deps

  const checkSpeechBadges = useCallback(
    (attempts: number) => {
      const firstSpeech = badges.find((b) => b.id === "first_speech");
      if (firstSpeech && !firstSpeech.unlockedAt) {
        unlockBadge("first_speech");
      }

      if (attempts >= 10) {
        const speech10 = badges.find((b) => b.id === "speech_10");
        if (speech10 && !speech10.unlockedAt) {
          unlockBadge("speech_10");
        }
      }
    },
    [badges, unlockBadge]
  );

  const handleResult = useCallback(
    (success: boolean) => {
      const word = sessionWords[currentIndex];
      if (!word) return;

      recordSpeechAttempt(word.id, packId, success);
      setTotalAttempts((t) => t + 1);

      if (success) {
        setSuccessCount((c) => c + 1);
        addXP(5);
      }

      checkSpeechBadges(totalAttempts + 1);

      if (currentIndex + 1 >= sessionWords.length) {
        const finalSuccess = success ? successCount + 1 : successCount;
        const finalAttempts = totalAttempts + 1;
        const score = finalAttempts > 0 ? Math.round((finalSuccess / finalAttempts) * 100) : 0;
        if (score < 50) loseLife();
        addXP(10);
        celebrationBurst();
        setIsComplete(true);
      } else {
        setCurrentIndex((i) => i + 1);
      }
    },
    [
      currentIndex,
      sessionWords,
      packId,
      totalAttempts,
      successCount,
      addXP,
      recordSpeechAttempt,
      checkSpeechBadges,
      loseLife,
    ]
  );

  if (!pack) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Pack not found</p>
        <Link href="/" className="text-jade-600 mt-4 inline-block">
          Go home
        </Link>
      </div>
    );
  }

  if (lives <= 0 && !isPremium) {
    return <OutOfLivesModal />;
  }

  if (isComplete) {
    const accuracy =
      totalAttempts > 0 ? Math.round((successCount / totalAttempts) * 100) : 0;

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-12 text-center"
      >
        <span className="text-6xl block mb-4">🎙️</span>
        <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
          Practice Complete!
        </h2>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6 max-w-xs mx-auto">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-500">Words practiced</span>
            <span className="font-bold">{sessionWords.length}</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-500">Accuracy</span>
            <span className="font-bold text-jade-600">{accuracy}%</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">XP earned</span>
            <span className="font-bold text-gold-600">
              +{successCount * 5 + 10}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <Link
            href={`/lesson/${packId}`}
            className="py-3 px-6 rounded-xl bg-jade-500 hover:bg-jade-600 text-white font-heading font-bold transition-colors text-center"
          >
            Review Flashcards 📖
          </Link>
          <Link
            href="/"
            className="py-3 px-6 text-gray-500 text-sm text-center"
          >
            Back to Home
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => router.back()}
          className="text-gray-400 hover:text-gray-600 text-sm"
        >
          ← Back
        </button>
        <h1 className="font-heading font-bold text-lg">
          {pack.emoji} Speak
        </h1>
        <div className="w-12" />
      </div>

      <ProgressBar
        current={currentIndex + 1}
        total={sessionWords.length}
        color={pack.color}
      />

      <div className="mt-8">
        <div className="flex justify-center mb-6">
          <AudioButton
            text={sessionWords[currentIndex]?.vietnamese || ""}
            wordId={sessionWords[currentIndex]?.id}
            size="lg"
          />
        </div>

        <AnimatePresence mode="wait">
          {sessionWords[currentIndex] && (
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <SpeechPractice
                word={sessionWords[currentIndex]}
                onResult={handleResult}
                supportsSpeechRecognition={speechSupported}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
