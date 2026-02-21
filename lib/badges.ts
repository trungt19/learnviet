import { Badge } from "@/types";

export interface BadgeDefinition {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export const badgeDefinitions: BadgeDefinition[] = [
  { id: "first_word", name: "First Word", emoji: "\u{1F331}", description: "Learn your first Vietnamese word" },
  { id: "ten_words", name: "Word Collector", emoji: "\u{1F4DA}", description: "Learn 10 words" },
  { id: "fifty_words", name: "Vocabulary Star", emoji: "\u{2B50}", description: "Learn 50 words" },
  { id: "hundred_words", name: "Word Master", emoji: "\u{1F451}", description: "Learn 100 words" },
  { id: "first_quiz", name: "Quiz Taker", emoji: "\u{1F4DD}", description: "Complete your first quiz" },
  { id: "perfect_quiz", name: "Perfect Score", emoji: "\u{1F4AF}", description: "Get 100% on a quiz" },
  { id: "streak_3", name: "On a Roll", emoji: "\u{1F525}", description: "3-day learning streak" },
  { id: "streak_7", name: "Week Warrior", emoji: "\u{26A1}", description: "7-day learning streak" },
  { id: "streak_30", name: "Monthly Master", emoji: "\u{1F3C6}", description: "30-day learning streak" },
  { id: "first_pack", name: "Pack Complete", emoji: "\u{1F392}", description: "Complete a full vocabulary pack" },
  { id: "first_speech", name: "Finding Your Voice", emoji: "\u{1F399}\uFE0F", description: "Try your first speaking practice" },
  { id: "speech_10", name: "Chatterbox", emoji: "\u{1F5E3}\uFE0F", description: "Practice pronunciation 10 times" },
  { id: "cultural_pack", name: "Culture Bearer", emoji: "\u{1F1FB}\u{1F1F3}", description: "Complete a cultural vocabulary pack" },
];

export function createInitialBadges(): Badge[] {
  return badgeDefinitions.map((def) => ({
    id: def.id,
    name: def.name,
    emoji: def.emoji,
    description: def.description,
    unlockedAt: null,
  }));
}
