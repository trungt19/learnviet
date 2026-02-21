import { Badge } from "@/types";

export interface BadgeDefinition {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export const badgeDefinitions: BadgeDefinition[] = [
  // Word learning
  { id: "first_word", name: "First Word", emoji: "🌱", description: "Learn your first Vietnamese word" },
  { id: "ten_words", name: "Word Collector", emoji: "📚", description: "Learn 10 words" },
  { id: "fifty_words", name: "Vocabulary Star", emoji: "⭐", description: "Learn 50 words" },
  { id: "hundred_words", name: "Word Master", emoji: "👑", description: "Learn 100 words" },
  { id: "two_hundred_words", name: "Lexicon Legend", emoji: "🏅", description: "Learn 200 words" },

  // Quizzes
  { id: "first_quiz", name: "Quiz Taker", emoji: "📝", description: "Complete your first quiz" },
  { id: "perfect_quiz", name: "Perfect Score", emoji: "💯", description: "Get 100% on a quiz" },
  { id: "ten_perfect", name: "Perfectionist", emoji: "🎯", description: "Get 100% on 10 quizzes" },

  // Streaks
  { id: "streak_3", name: "On a Roll", emoji: "🔥", description: "3-day learning streak" },
  { id: "streak_7", name: "Week Warrior", emoji: "⚡", description: "7-day learning streak" },
  { id: "streak_30", name: "Monthly Master", emoji: "🏆", description: "30-day learning streak" },
  { id: "streak_100", name: "Century Streak", emoji: "💎", description: "100-day learning streak" },

  // Packs
  { id: "first_pack", name: "Pack Complete", emoji: "🎒", description: "Complete a full vocabulary pack" },
  { id: "five_packs", name: "Pack Collector", emoji: "📦", description: "Complete 5 vocabulary packs" },
  { id: "all_basic", name: "Basics Done", emoji: "✅", description: "Complete all basic packs" },

  // Speaking
  { id: "first_speech", name: "Finding Your Voice", emoji: "🎙️", description: "Try your first speaking practice" },
  { id: "speech_10", name: "Chatterbox", emoji: "🗣️", description: "Practice pronunciation 10 times" },
  { id: "speech_50", name: "Silver Tongue", emoji: "🎤", description: "Practice pronunciation 50 times" },

  // Cultural
  { id: "cultural_pack", name: "Culture Bearer", emoji: "🇻🇳", description: "Complete a cultural vocabulary pack" },
  { id: "all_cultural", name: "Heritage Keeper", emoji: "🏛️", description: "Complete all cultural packs" },

  // Tone mastery (Vietnamese-specific)
  { id: "first_tone", name: "Tone Student", emoji: "✍️", description: "Practice your first tone" },
  { id: "all_tones", name: "Tone Expert", emoji: "🔤", description: "Practice all 6 Vietnamese tones" },
  { id: "tone_master", name: "Tone Master", emoji: "📜", description: "Master all tone exercises" },

  // Combos
  { id: "combo_5", name: "Combo Starter", emoji: "🔗", description: "Get a 5x combo streak" },
  { id: "combo_10", name: "Combo King", emoji: "⛓️", description: "Get a 10x combo streak" },
  { id: "combo_20", name: "Unstoppable", emoji: "🌟", description: "Get a 20x combo streak" },

  // Timed
  { id: "speed_demon", name: "Speed Demon", emoji: "⏱️", description: "Score 15+ in a timed challenge" },
  { id: "lightning", name: "Lightning Fast", emoji: "⚡", description: "Score 25+ in a timed challenge" },

  // Dialogue
  { id: "first_dialogue", name: "Storyteller", emoji: "📖", description: "Complete your first dialogue" },
  { id: "all_dialogues", name: "Conversationalist", emoji: "💬", description: "Complete all dialogues" },

  // Crown
  { id: "first_crown", name: "First Crown", emoji: "👑", description: "Reach Crown Level 5 on any pack" },

  // Daily challenges
  { id: "daily_3", name: "Daily Warrior", emoji: "🗓️", description: "Complete daily challenges 3 days in a row" },
  { id: "daily_7", name: "Weekly Champion", emoji: "📅", description: "Complete daily challenges 7 days in a row" },

  // Special
  { id: "night_owl", name: "Night Owl", emoji: "🦉", description: "Study after 10 PM" },
  { id: "early_bird", name: "Early Bird", emoji: "🐤", description: "Study before 7 AM" },
  { id: "mistake_master", name: "Mistake Master", emoji: "🔄", description: "Review 20 mistakes" },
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
