import { LeaderboardEntry } from "@/types";

const BOT_NAMES = [
  "Linh", "Minh", "Hoa", "Thao", "Duc", "Lan",
  "Tuan", "Mai", "Phong", "Huong", "Bao", "Ngoc",
  "Khoa", "Thanh", "Vinh", "Trang", "Hieu", "Phuong",
  "An", "Quyen", "Dung", "Vy", "Nam", "Khanh",
  "Trung", "Thu", "Long", "Nhi", "Dat",
];

const AVATARS = [
  "🧑", "👩", "👨", "👧", "👦", "🧒", "👩‍🦰", "👨‍🦱",
  "👩‍🦳", "👨‍🦳", "🧑‍🦰", "🧑‍🦱",
];

const TIER_NAMES = [
  "Bronze", "Silver", "Gold", "Sapphire", "Ruby",
  "Emerald", "Amethyst", "Pearl", "Obsidian", "Diamond",
];

const TIER_EMOJIS = [
  "🥉", "🥈", "🥇", "💎", "❤️‍🔥",
  "💚", "💜", "🤍", "🖤", "💎",
];

export function getTierName(tier: number): string {
  return TIER_NAMES[Math.min(tier, TIER_NAMES.length - 1)];
}

export function getTierEmoji(tier: number): string {
  return TIER_EMOJIS[Math.min(tier, TIER_EMOJIS.length - 1)];
}

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateLeaderboard(
  userName: string,
  userWeeklyXP: number,
  tier: number,
  weekStart: string
): LeaderboardEntry[] {
  const seed = weekStart.split("-").reduce((acc, v) => acc * 31 + parseInt(v, 10), 0) + tier;
  const rng = seededRandom(seed);

  const baseMin = 50 + tier * 30;
  const baseMax = 200 + tier * 80;

  const bots: LeaderboardEntry[] = [];
  const shuffledNames = [...BOT_NAMES].sort(() => rng() - 0.5).slice(0, 29);

  for (const name of shuffledNames) {
    const botXP = Math.floor(baseMin + rng() * (baseMax - baseMin));
    bots.push({
      name,
      xp: botXP,
      avatar: AVATARS[Math.floor(rng() * AVATARS.length)],
      isUser: false,
    });
  }

  bots.push({
    name: userName || "You",
    xp: userWeeklyXP,
    avatar: "🇻🇳",
    isUser: true,
  });

  return bots.sort((a, b) => b.xp - a.xp);
}

export function getPromotionCount(): number {
  return 10;
}

export function getDemotionCount(): number {
  return 5;
}
