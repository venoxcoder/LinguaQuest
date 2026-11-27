import React from 'react';
import { Unit, Lesson, UserProfile } from '../types';
import { Sparkles, Hand, MessageSquare, Globe, Users, Heart, Coffee, Utensils, Compass, Briefcase, BookOpen, Smile, Music, Sliders, Star, Award, Check, Lock, Play } from 'lucide-react';

interface LearningMapProps {
  units: Unit[];
  profile: UserProfile;
  onStartLesson: (lesson: Lesson) => void;
  onOpenShop: () => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Sparkles,
  Hand,
  MessageSquare,
  Globe,
  Users,
  Heart,
  Coffee,
  Utensils,
  Compass,
  Briefcase,
  BookOpen,
  Smile,
  Music,
  Sliders,
  Star,
  Award
};

export const LearningMap: React.FC<LearningMapProps> = ({
  units,
  profile,
  onStartLesson,
  onOpenShop
}) => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8 pb-24 lg:pb-12 space-y-12">
      
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-500/20 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold">
            <span>Уровень: {profile.level}</span>
            <span>·</span>
            <span>Серия: {profile.streak} дней 🔥</span>
          </div>
          <h2 className="text-2xl font-black">Продолжайте языковое приключение!</h2>
          <p className="text-emerald-100 text-sm max-w-md">
            Пройдите следующий урок, чтобы укрепить знания и заработать новый опыт.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => {
              // Find first uncompleted or first lesson
              for (const unit of units) {
                for (const lesson of unit.lessons) {
                  if (!profile.completedLessons.includes(lesson.id)) {
                    onStartLesson(lesson);
                    return;
                  }
                }
              }
              // If all completed, replay first
              onStartLesson(units[0].lessons[0]);
            }}
            className="px-6 py-3 bg-white text-emerald-600 font-bold rounded-2xl shadow-md hover:bg-emerald-50 transition transform hover:scale-105 flex items-center gap-2 whitespace-nowrap"
          >
            <Play className="w-5 h-5 fill-emerald-600" />
            Продолжить урок
          </button>
        </div>
      </div>

      {/* Units & Lessons Winding Path */}
      <div className="space-y-16">
        {units.map((unit, unitIndex) => {
          return (
            <div key={unit.id} className="space-y-6">
              
              {/* Unit Header Card */}
              <div className={`${unit.color} text-white rounded-3xl p-6 shadow-md flex items-center justify-between gap-4`}>
                <div className="space-y-1">
                  <div className="text-xs uppercase tracking-wider font-bold opacity-80">
                    Раздел {unitIndex + 1}
                  </div>
                  <h3 className="text-xl font-black">{unit.title}</h3>
                  <p className="text-sm opacity-90">{unit.description}</p>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0">
                  <Star className="w-8 h-8 fill-white text-white" />
                </div>
              </div>

              {/* Lessons Nodes Path */}
              <div className="flex flex-col items-center gap-6 relative">
                {unit.lessons.map((lesson, lessonIndex) => {
                  const isCompleted = profile.completedLessons.includes(lesson.id);
                  // A lesson is unlocked if it's the first one in unit 1, or if previous lesson is completed, or previous unit is finished
                  let isUnlocked = true;
                  if (lessonIndex > 0) {
                    const prevLesson = unit.lessons[lessonIndex - 1];
                    isUnlocked = profile.completedLessons.includes(prevLesson.id) || isCompleted;
                  } else if (unitIndex > 0) {
                    const prevUnit = units[unitIndex - 1];
                    const lastPrevLesson = prevUnit.lessons[prevUnit.lessons.length - 1];
                    isUnlocked = profile.completedLessons.includes(lastPrevLesson.id) || isCompleted;
                  }

                  const IconComp = iconMap[lesson.icon] || Sparkles;

                  // Zigzag offsets: 0, -40px, 40px, 0
                  const offsets = ['translate-x-0', '-translate-x-12 sm:-translate-x-20', 'translate-x-12 sm:translate-x-20', 'translate-x-0'];
                  const offsetClass = offsets[lessonIndex % offsets.length];

                  return (
                    <div key={lesson.id} className={`relative flex flex-col items-center ${offsetClass} transition-transform`}>
                      
                      <button
                        disabled={!isUnlocked}
                        onClick={() => onStartLesson(lesson)}
                        className={`w-20 h-20 rounded-full flex items-center justify-center shadow-lg transition-all transform ${
                          isCompleted
                            ? 'bg-amber-400 text-white shadow-amber-400/30 hover:scale-110 cursor-pointer ring-4 ring-amber-200 dark:ring-amber-900/50'
                            : isUnlocked
                            ? `${unit.color} text-white shadow-lg hover:scale-110 cursor-pointer ring-4 ring-emerald-200 dark:ring-emerald-900/50 animate-bounce`
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-600 cursor-not-allowed'
                        }`}
                        title={lesson.title}
                      >
                        {isCompleted ? (
                          <Check className="w-9 h-9 stroke-[3]" />
                        ) : isUnlocked ? (
                          <IconComp className="w-8 h-8" />
                        ) : (
                          <Lock className="w-7 h-7" />
                        )}
                      </button>

                      {/* Lesson Title Floating Badge */}
                      <div className="mt-2 text-center max-w-[160px]">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full shadow-sm inline-block ${
                          isCompleted
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                            : isUnlocked
                            ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700'
                            : 'bg-slate-100 dark:bg-slate-800/40 text-slate-400 dark:text-slate-500'
                        }`}>
                          {lesson.title}
                        </span>
                      </div>

                    </div>
                  );
                })}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
