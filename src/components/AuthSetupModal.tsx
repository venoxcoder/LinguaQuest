import React, { useState } from 'react';
import { ProficiencyLevel, UserProfile } from '../types';
import { SUPPORTED_LANGUAGES, NATIVE_LANGUAGES } from '../data/languages';
import { Sparkles, ArrowRight } from 'lucide-react';

interface AuthSetupModalProps {
  onCompleteSetup: (setupData: { name: string; nativeLanguage: string; learningLanguage: string; level: ProficiencyLevel }) => void;
}

export const AuthSetupModal: React.FC<AuthSetupModalProps> = ({ onCompleteSetup }) => {
  const [name, setName] = useState('Алексей');
  const [nativeLanguage, setNativeLanguage] = useState('ru');
  const [learningLanguage, setLearningLanguage] = useState('en');
  const [level, setLevel] = useState<ProficiencyLevel>('Beginner');

  const levels: { level: ProficiencyLevel; title: string; desc: string }[] = [
    { level: 'Beginner', title: 'Новичок', desc: 'Начинаю с нуля или знаю самые базовые слова' },
    { level: 'Elementary', title: 'Элементарный', desc: 'Могу поддержать простой разговор и знаю основы' },
    { level: 'Intermediate', title: 'Средний', desc: 'Уверенно понимаю речь и общаюсь на общие темы' },
    { level: 'Advanced', title: 'Продвинутый', desc: 'Свободно владею языком и хочу совершенствовать лексику' },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-8 space-y-8 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-white font-black text-2xl mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/30">
            LQ
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Добро пожаловать в LinguaQuest!</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-md mx-auto">
            Настройте свое языковое путешествие за несколько секунд.
          </p>
        </div>

        {/* Form fields */}
        <div className="space-y-6">
          
          {/* Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Ваше имя</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              placeholder="Введите имя..."
            />
          </div>

          {/* Languages */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Родной язык</label>
              <select
                value={nativeLanguage}
                onChange={(e) => setNativeLanguage(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {NATIVE_LANGUAGES.map(l => (
                  <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Язык для изучения</label>
              <select
                value={learningLanguage}
                onChange={(e) => setLearningLanguage(e.target.value)}
                className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {SUPPORTED_LANGUAGES.map(l => (
                  <option key={l.code} value={l.code}>{l.flag} {l.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Proficiency Level */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Уровень владения языком</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {levels.map((item) => {
                const isSelected = level === item.level;
                return (
                  <button
                    key={item.level}
                    type="button"
                    onClick={() => setLevel(item.level)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200 shadow-sm'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="font-black text-sm mb-1">{item.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        <button
          onClick={() => onCompleteSetup({ name: name || 'Ученик', nativeLanguage, learningLanguage, level })}
          className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/30 transition flex items-center justify-center gap-2 text-lg"
        >
          <span>Начать обучение</span>
          <ArrowRight className="w-5 h-5" />
        </button>

      </div>
    </div>
  );
};
