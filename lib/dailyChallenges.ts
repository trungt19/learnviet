import { DailyChallenge } from "@/types";

interface ChallengeTemplate {
  title: string;
  description: string;
  emoji: string;
  type: DailyChallenge["type"];
  target: number;
  xpReward: number;
}

const challengePool: ChallengeTemplate[] = [
  { title: "Lesson Learner", description: "Complete 2 lessons", emoji: "📖", type: "lessons", target: 2, xpReward: 30 },
  { title: "Lesson Marathon", description: "Complete 4 lessons", emoji: "📚", type: "lessons", target: 4, xpReward: 50 },
  { title: "Hot Streak", description: "Get 5 correct in a row", emoji: "🔥", type: "correct_streak", target: 5, xpReward: 25 },
  { title: "On Fire", description: "Get 10 correct in a row", emoji: "💥", type: "correct_streak", target: 10, xpReward: 50 },
  { title: "Word Explorer", description: "Practice 15 words", emoji: "🗺️", type: "words", target: 15, xpReward: 20 },
  { title: "Word Warrior", description: "Practice 30 words", emoji: "⚔️", type: "words", target: 30, xpReward: 40 },
  { title: "Quiz Star", description: "Complete 1 quiz", emoji: "⭐", type: "quiz", target: 1, xpReward: 20 },
  { title: "Quiz Master", description: "Complete 3 quizzes", emoji: "🏆", type: "quiz", target: 3, xpReward: 50 },
  { title: "Voice Practice", description: "Practice speaking 5 words", emoji: "🎙️", type: "speak", target: 5, xpReward: 30 },
  { title: "Speed Round", description: "Score 10+ in timed challenge", emoji: "⏱️", type: "timed", target: 10, xpReward: 40 },
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function generateDailyChallenges(dateStr: string): DailyChallenge[] {
  const seed = dateStr.split("-").reduce((acc, v) => acc * 31 + parseInt(v, 10), 0);
  const rng = seededRandom(seed);

  const shuffled = [...challengePool].sort(() => rng() - 0.5);
  const selected: ChallengeTemplate[] = [];
  const usedTypes = new Set<string>();

  for (const c of shuffled) {
    if (!usedTypes.has(c.type) && selected.length < 3) {
      selected.push(c);
      usedTypes.add(c.type);
    }
  }

  return selected.map((c, i) => ({
    id: `${dateStr}-${i}`,
    title: c.title,
    description: c.description,
    emoji: c.emoji,
    type: c.type,
    target: c.target,
    current: 0,
    xpReward: c.xpReward,
    completed: false,
  }));
}
