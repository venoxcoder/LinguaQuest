import React from 'react';
import { UserProfile } from '../types';
import { Flame, Heart, Coins, Globe, Settings, ShoppingBag, Trophy, BarChart2, BookOpen, Compass } from 'lucide-react';
import { SUPPORTED_LANGUAGES } from '../data/languages';

interface NavbarProps {
  profile: UserProfile;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenShop: () => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  profile,
  activeTab,
  setActiveTab,
  onOpenShop,
  onOpenProfile,
}) => {
  const currentLang = SUPPORTED_LANGUAGES.find(l => l.code === profile.learningLanguage) || SUPPORTED_LANGUAGES[0];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('map')}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 font-black text-xl">
            LQ
          </div>
          <div className="hidden sm:block">
            <h1 className="text-lg font-bold bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
              LinguaQuest
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Языковое приключение</p>
          </div>
        </div>

        {/* Navigation Tabs (Desktop) */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('map')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'map'
                ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Compass className="w-4 h-4" />
            Карта
          </button>
          <button
            onClick={() => setActiveTab('dictionary')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'dictionary'
                ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Словарь
          </button>
          <button
            onClick={() => setActiveTab('grammar')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'grammar'
                ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Globe className="w-4 h-4" />
            Грамматика
          </button>
          <button
            onClick={() => setActiveTab('leaderboard')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'leaderboard'
                ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <Trophy className="w-4 h-4" />
            Лига
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'stats'
                ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            <BarChart2 className="w-4 h-4" />
            Статистика
          </button>
        </nav>

        {/* Status Metrics & Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          
          {/* Active Learning Language */}
          <div 
            onClick={onOpenProfile}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            title="Сменить изучаемый язык"
          >
            <span className="text-base">{currentLang.flag}</span>
            <span className="hidden sm:inline">{currentLang.name}</span>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-1 text-orange-500 font-bold text-xs sm:text-sm">
            <Flame className="w-5 h-5 fill-orange-500 animate-pulse" />
            <span>{profile.streak}</span>
          </div>

          {/* Gems / Coins */}
          <div className="flex items-center gap-1 text-amber-500 font-bold text-xs sm:text-sm">
            <Coins className="w-5 h-5 fill-amber-400" />
            <span>{profile.coins}</span>
          </div>

          {/* Hearts */}
          <div className="flex items-center gap-1 text-rose-500 font-bold text-xs sm:text-sm">
            <Heart className="w-5 h-5 fill-rose-500" />
            <span>{profile.hearts}/{profile.maxHearts}</span>
          </div>

          {/* Shop Button */}
          <button
            onClick={onOpenShop}
            className="p-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/50 transition relative"
            title="Магазин"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>

          {/* Profile / Settings */}
          <button
            onClick={onOpenProfile}
            className="w-9 h-9 rounded-full bg-emerald-100 dark:bg-emerald-900/60 border-2 border-emerald-500 flex items-center justify-center text-lg shadow-sm hover:scale-105 transition"
            title="Профиль"
          >
            {profile.avatar}
          </button>

        </div>

      </div>
    </header>
  );
};
