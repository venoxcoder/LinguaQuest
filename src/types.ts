export type ProficiencyLevel = 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced';

export interface UserProfile {
  name: string;
  avatar: string;
  nativeLanguage: string;
  learningLanguage: string; // 'en', 'es', 'fr', 'de', 'ja', 'it', 'zh'
  level: ProficiencyLevel;
  xp: number;
  streak: number;
  hearts: number;
  maxHearts: number;
  coins: number;
  league: 'Bronze' | 'Silver' | 'Gold' | 'Sapphire' | 'Ruby' | 'Emerald' | 'Amethyst' | 'Pearl' | 'Obsidian' | 'Diamond';
  completedLessons: string[]; // lesson IDs
  unlockedLessons: string[]; // lesson IDs
  inventory: string[]; // shop item IDs
  activeTheme: string; // 'emerald' | 'violet' | 'blue' | 'amber'
  dailyGoalXp: number;
  todayXp: number;
  lastActiveDate: string;
  soundEnabled: boolean;
}

export type QuestionType = 
  | 'translate_choice'
  | 'word_match'
  | 'sentence_builder'
  | 'fill_blank'
  | 'listening'
  | 'multiple_choice';

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string;
  audioText?: string;
  targetWord?: string;
  correctAnswer: string | string[];
  options?: string[]; // For choice or matching
  pairs?: { word: string; translation: string }[]; // For word_match
  explanation: string;
}

export interface Lesson {
  id: string;
  unitId: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  coinReward: number;
  questions: Question[];
  order: number;
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  color: string;
  badgeIcon: string;
  lessons: Lesson[];
}

export interface VocabularyItem {
  id: string;
  word: string;
  translation: string;
  language: string;
  mastery: number; // 0 to 5
  lastReviewed: string;
  nextReview: string;
}

export interface ShopItem {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: 'coins' | 'gems';
  icon: string;
  category: 'boost' | 'item' | 'theme' | 'avatar';
  effectValue?: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  rewardCoins: number;
  rewardXp: number;
  completed: boolean;
  icon: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  maxProgress: number;
  rewardCoins: number;
  unlocked: boolean;
  icon: string;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  xp: number;
  rank: number;
  isCurrentUser?: boolean;
}

export interface GrammarTopic {
  id: string;
  title: string;
  level: string;
  summary: string;
  content: string;
  examples: { foreign: string; translation: string }[];
}
