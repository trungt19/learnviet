"use client";

import { useParams, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import { getPackById } from "@/data/packs";
import { celebrationBurst, smallBurst } from "@/lib/confetti";
import { playCorrectChime, playIncorrectBuzz } from "@/lib/sounds";
import { motion } from "framer-motion";
import { OutOfLivesModal } from "@/components/OutOfLivesModal";
import Link from "next/link";
import { VocabWord } from "@/types";

interface MatchTile {
  id: string;
  text: string;
  wordId: string;
  type: "english" | "vietnamese";
  matched: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const s = [...arr];
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return s;
}

export default function MatchPage() {
  const params = useParams();
  const router = useRouter();
  const packId = params.packId as string;

  const {
    customPacks,
    addXP,
    updateStreak,
    updateWordProgress,
    setLastPack,
    lives,
    isPremium,
  } = useAppStore();

  const pack = getPackById(packId, customPacks);

  const [tiles, setTiles] = useState<MatchTile[]>([]);
  const [selected, setSelected] = useState<MatchTile | null>(null);
  const [wrongPair, setWrongPair] = useState<Set<string>>(new Set());
  const [matchCount, setMatchCount] = useState(0);
  const [totalPairs, setTotalPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (pack) {
      const words = shuffle(pack.words).slice(0, 6);
      setTotalPairs(words.length);

      const englishTiles: MatchTile[] = words.map((w) => ({
        id: `en-${w.id}`,
        text: w.english,
        wordId: w.id,
        type: "english",
        matched: false,
      }));
      const vietnameseTiles: MatchTile[] = words.map((w) => ({
        id: `vi-${w.id}`,
        text: w.vietnamese,
        wordId: w.id,
        type: "vietnamese",
        matched: false,
      }));

      setTiles(shuffle([...englishTiles, ...vietnameseTiles]));
      setStartTime(Date.now());
      setLastPack(packId);
      updateStreak();
    }
  }, [pack, packId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Timer
  useEffect(() => {
    if (isComplete || !startTime) return;
    const interval = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [startTime, isComplete]);

  const handleTap = useCallback(
    (tile: MatchTile) => {
      if (tile.matched) return;
      if (wrongPair.size > 0) return;

      if (!selected) {
        setSelected(tile);
        return;
      }

      if (selected.id === tile.id) {
        setSelected(null);
        return;
      }

      setMoves((m) => m + 1);

      if (selected.wordId === tile.wordId && selected.type !== tile.type) {
        const newTiles = tiles.map((t) =>
          t.wordId === tile.wordId ? { ...t, matched: true } : t
        );
        setTiles(newTiles);
        setSelected(null);
        setMatchCount((c) => c + 1);
        smallBurst();
        playCorrectChime();

        updateWordProgress(tile.wordId, packId, true);
        addXP(5);

        if (matchCount + 1 === totalPairs) {
          addXP(15);
          celebrationBurst();
          setIsComplete(true);
        }
      } else {
        playIncorrectBuzz();
        setWrongPair(new Set([selected.id, tile.id]));
        setTimeout(() => {
          setWrongPair(new Set());
          setSelected(null);
        }, 600);
      }
    },
    [selected, tiles, matchCount, totalPairs, wrongPair, packId, addXP, updateWordProgress]
  );

  if (!pack) {
    return (
      <div className="py-20 text-center">
        <p className="text-gray-500">Pack not found</p>
        <Link href="/" className="text-jade-600 mt-4 inline-block">Go home</Link>
      </div>
    );
  }

  if (lives <= 0 && !isPremium) {
    return <OutOfLivesModal />;
  }

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="py-12 text-center"
      >
        <span className="text-6xl block mb-4">🃏</span>
        <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
          All Matched!
        </h2>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gold-100 mb-6 max-w-xs mx-auto">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-500">Time</span>
            <span className="font-bold">{elapsed}s</span>
          </div>
          <div className="flex justify-between mb-2">
            <span className="text-sm text-gray-500">Moves</span>
            <span className="font-bold">{moves}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-gray-500">XP earned</span>
            <span className="font-bold text-gold-600">+{totalPairs * 5 + 15}</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 max-w-xs mx-auto">
          <button
            onClick={() => window.location.reload()}
            className="py-3 px-6 rounded-xl bg-purple-500 hover:bg-purple-600 text-white font-heading font-bold transition-colors"
          >
            Play Again 🔄
          </button>
          <Link href="/" className="py-3 px-6 text-gray-500 text-sm text-center">
            Back to Home
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="py-6">
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => router.back()} className="text-gray-400 hover:text-gray-600 text-sm">
          ← Back
        </button>
        <h1 className="font-heading font-bold text-lg">{pack.emoji} Match</h1>
        <span className="text-sm text-gray-500 font-mono">{elapsed}s</span>
      </div>

      <div className="text-center text-xs text-gray-500 mb-4">
        {matchCount}/{totalPairs} pairs &middot; {moves} moves
      </div>

      <div className="grid grid-cols-3 gap-2">
        {tiles.map((tile) => {
          const isSelected = selected?.id === tile.id;
          const isWrong = wrongPair.has(tile.id);

          return (
            <motion.button
              key={tile.id}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleTap(tile)}
              disabled={tile.matched}
              className={`p-3 rounded-xl border-2 min-h-[64px] text-sm font-heading font-bold transition-all ${
                tile.matched
                  ? "bg-jade-50 border-jade-300 text-jade-600 opacity-60"
                  : isWrong
                    ? "bg-aodai-100 border-aodai-400 text-aodai-700 animate-shake"
                    : isSelected
                      ? "bg-purple-100 border-purple-400 text-purple-700"
                      : tile.type === "english"
                        ? "bg-white border-gold-200 text-gray-800 hover:border-purple-300"
                        : "bg-gold-50 border-gold-200 text-gray-800 hover:border-purple-300"
              }`}
            >
              {tile.text}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
