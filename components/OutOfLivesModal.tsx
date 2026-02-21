"use client";

import { useState, useEffect } from "react";
import { useAppStore } from "@/lib/store";
import { motion } from "framer-motion";
import Link from "next/link";

export function OutOfLivesModal() {
  const { lastLifeLostAt, checkLifeRefill } = useAppStore();
  const [countdown, setCountdown] = useState("");

  useEffect(() => {
    function updateCountdown() {
      if (!lastLifeLostAt) {
        setCountdown("--:--");
        return;
      }
      const elapsed = Date.now() - new Date(lastLifeLostAt).getTime();
      const remaining = 30 * 60 * 1000 - elapsed;
      if (remaining <= 0) {
        checkLifeRefill();
        setCountdown("0:00");
        return;
      }
      const mins = Math.floor(remaining / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      setCountdown(`${mins}:${secs.toString().padStart(2, "0")}`);
    }

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [lastLifeLostAt, checkLifeRefill]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="py-12 text-center"
    >
      <span className="text-6xl block mb-4">💔</span>
      <h2 className="font-heading text-2xl font-bold text-gray-800 mb-2">
        Out of Lives!
      </h2>
      <p className="text-gray-500 mb-2">
        Next life refills in
      </p>
      <p className="font-heading text-3xl font-bold text-aodai-600 mb-6">
        {countdown}
      </p>

      <div className="flex flex-col gap-3 max-w-xs mx-auto">
        <Link
          href="/settings"
          className="py-3 px-6 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-500 hover:to-gold-600 text-white font-heading font-bold transition-colors text-center"
        >
          ⭐ Upgrade to Premium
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
