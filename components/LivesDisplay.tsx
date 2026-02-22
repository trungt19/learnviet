"use client";

import { useEffect } from "react";
import { useAppStore } from "@/lib/store";

export function LivesDisplay() {
  const { lives, maxLives, isPremium, checkLifeRefill } = useAppStore();

  useEffect(() => {
    checkLifeRefill();
    const interval = setInterval(checkLifeRefill, 30_000);
    return () => clearInterval(interval);
  }, [checkLifeRefill]);

  if (isPremium) {
    return (
      <div role="status" aria-label="Unlimited lives (Premium)" className="flex items-center gap-1">
        <span className="text-sm" aria-hidden="true">♾️</span>
        <span className="text-xs font-bold text-gold-600">PRO</span>
      </div>
    );
  }

  return (
    <div role="status" aria-label={`${lives} of ${maxLives} lives`} className="flex items-center gap-0.5">
      {Array.from({ length: maxLives }).map((_, i) => (
        <span key={i} className="text-sm" aria-hidden="true">
          {i < lives ? "❤️" : "🤍"}
        </span>
      ))}
    </div>
  );
}
