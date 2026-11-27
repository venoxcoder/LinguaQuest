import { ShopItem, Quest, Achievement, LeaderboardUser } from '../types';

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'item_hearts',
    title: 'Восстановление сердец',
    description: 'Мгновенно восполнить все 5 сердец энергии для прохождения уроков',
    price: 100,
    currency: 'coins',
    icon: 'Heart',
    category: 'item',
    effectValue: 'refill_hearts'
  },
  {
    id: 'item_freeze',
    title: 'Заморозка серии',
    description: 'Защищает вашу ежедневную серию (Streak) при пропуске одного дня',
    price: 200,
    currency: 'coins',
    icon: 'Shield',
    category: 'boost',
    effectValue: 'streak_freeze'
  },
  {
    id: 'item_double_xp',
    title: 'Двойной опыт (24ч)',
    description: 'Удваивает весь получаемый опыт (XP) за уроки и тесты на 24 часа',
    price: 350,
    currency: 'coins',
    icon: 'Zap',
    category: 'boost',
    effectValue: 'double_xp'
  },
  {
    id: 'theme_emerald',
    title: 'Тема: Изумрудный Лес',
    description: 'Стильное зелёное оформление интерфейса в духе природы',
    price: 500,
    currency: 'coins',
    icon: 'Palette',
    category: 'theme',
    effectValue: 'emerald'
  },
  {
    id: 'theme_violet',
    title: 'Тема: Неоновый Фиолет',
    description: 'Яркая фиолетово-розовая космическая тема интерфейса',
    price: 500,
    currency: 'coins',
    icon: 'Palette',
    category: 'theme',
    effectValue: 'violet'
  },
  {
    id: 'avatar_king',
    title: 'Аватар: Король Знаний',
    description: 'Эксклюзивная корона победителя для вашего профиля',
    price: 600,
    currency: 'coins',
    icon: 'Crown',
    category: 'avatar',
    effectValue: '👑'
  },
  {
    id: 'avatar_astronaut',
    title: 'Аватар: Космонавт',
    description: 'Покоряйте новые языковые галактики',
    price: 600,
    currency: 'coins',
    icon: 'Rocket',
    category: 'avatar',
    effectValue: '🚀'
  }
];

export const INITIAL_QUESTS: Quest[] = [
  {
    id: 'q_1',
    title: 'Прилежный ученик',
    description: 'Пройдите 2 любых урока',
    target: 2,
    current: 0,
    rewardCoins: 50,
    rewardXp: 30,
    completed: false,
    icon: 'BookOpen'
  },
  {
    id: 'q_2',
    title: 'Охотник за опытом',
    description: 'Заработайте 50 XP за сегодня',
    target: 50,
    current: 0,
    rewardCoins: 80,
    rewardXp: 50,
    completed: false,
    icon: 'Zap'
  },
  {
    id: 'q_3',
    title: 'Знаток слов',
    description: 'Повторите 5 слов в словаре',
    target: 5,
    current: 0,
    rewardCoins: 40,
    rewardXp: 20,
    completed: false,
    icon: 'CheckCircle'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach_1',
    title: 'Первые шаги',
    description: 'Завершите свой самый первый урок в LinguaQuest',
    progress: 0,
    maxProgress: 1,
    rewardCoins: 100,
    unlocked: false,
    icon: 'Footprints'
  },
  {
    id: 'ach_2',
    title: 'На волне серии',
    description: 'Поддерживайте ежедневную серию 3 дня подряд',
    progress: 1,
    maxProgress: 3,
    rewardCoins: 250,
    unlocked: false,
    icon: 'Flame'
  },
  {
    id: 'ach_3',
    title: 'Полиглот',
    description: 'Наберите суммарно 500 XP',
    progress: 120,
    maxProgress: 500,
    rewardCoins: 500,
    unlocked: false,
    icon: 'Award'
  },
  {
    id: 'ach_4',
    title: 'Коллекционер монет',
    description: 'Накопите 1000 внутриигровых монет',
    progress: 250,
    maxProgress: 1000,
    rewardCoins: 300,
    unlocked: false,
    icon: 'Coins'
  }
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { id: 'u_1', name: 'София Мельникова', avatar: '🌟', xp: 1420, rank: 1 },
  { id: 'u_2', name: 'Максим Петров', avatar: '🚀', xp: 1280, rank: 2 },
  { id: 'u_3', name: 'Алексей Егорик', avatar: '🦊', xp: 480, rank: 3, isCurrentUser: true },
  { id: 'u_4', name: 'Елена Смирнова', avatar: '🎨', xp: 410, rank: 4 },
  { id: 'u_5', name: 'Дмитрий Иванов', avatar: '⚡', xp: 350, rank: 5 },
  { id: 'u_6', name: 'Анна Васильева', avatar: '🍀', xp: 290, rank: 6 },
  { id: 'u_7', name: 'Иван Сергеев', avatar: '🎯', xp: 210, rank: 7 }
];
