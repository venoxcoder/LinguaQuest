import React from 'react';
import { UserProfile } from '../types';
import { Flame, Award, BookOpen, Clock, Target, CheckCircle2, TrendingUp } from 'lucide-react';

interface StatsViewProps {
  profile: UserProfile;
}

export const StatsView: React.FC<StatsViewProps> = ({ profile }) => {
  const completedCount = profile.completedLessons.length;
  const learnedWordsCount = completedCount * 12 + 24; // estimated vocabulary

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-8 pb-24 lg:pb-12">
      
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Статистика обучения</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Ваши достижения и прогресс в изучении языка</p>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-500 flex items-center justify-center">
            <Flame className="w-6 h-6 fill-orange-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{profile.streak} дней</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Ежедневная серия</div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-500 flex items-center justify-center">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{profile.xp} XP</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Всего опыта</div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-blue-100 dark:bg-blue-950/60 text-blue-500 flex items-center justify-center">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{learnedWordsCount}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Изученных слов</div>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
          <div className="w-10 h-10 rounded-2xl bg-purple-100 dark:bg-purple-950/60 text-purple-500 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">{completedCount}</div>
          <div className="text-xs text-slate-500 dark:text-slate-400">Пройденных уроков</div>
        </div>
      </div>

      {/* Daily Goal Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 dark:text-white text-base">Ежедневная цель</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Норма опыта на сегодня</p>
            </div>
          </div>
          <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {profile.todayXp} / {profile.dailyGoalXp} XP
          </div>
        </div>

        <div className="bg-slate-100 dark:bg-slate-800 h-3.5 rounded-full overflow-hidden">
          <div
            className="bg-emerald-500 h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (profile.todayXp / profile.dailyGoalXp) * 100)}%` }}
          />
        </div>
      </div>

    </div>
  );
};
