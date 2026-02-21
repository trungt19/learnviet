"use client";

import { useAppStore } from "@/lib/store";
import { BadgeCard } from "@/components/BadgeCard";

export default function BadgesPage() {
  const { badges } = useAppStore();

  const earned = badges.filter((b) => b.unlockedAt);

  return (
    <div className="py-6">
      <h1 className="font-heading text-2xl font-bold text-gray-800 mb-2">
        🏅 Badges
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        {earned.length} of {badges.length} earned
      </p>

      <div className="grid grid-cols-3 gap-3">
        {badges.map((badge, i) => (
          <BadgeCard key={badge.id} badge={badge} index={i} />
        ))}
      </div>
    </div>
  );
}
