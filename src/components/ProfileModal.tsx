import React from 'react';
import { UserProfile } from '../types';
import { X, Globe, Moon, Sun, Volume2, VolumeX, Shield, Award, Sparkles } from 'lucide-react';
import { SUPPORTED_LANGUAGES, NATIVE_LANGUAGES } from '../data/languages';

interface ProfileModalProps {
  profile: UserProfile;
  onUpdateProfile: (updated: Partial<UserProfile>) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onClose: () => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  profile,
  onUpdateProfile,
  isDarkMode,
  onToggleDarkMode,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/60 border-2 border-emerald-500 flex items-center justify-center text-2xl">
              {profile.avatar}
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">{profile.name}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">Ученик LinguaQuest · {profile.level}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Settings options */}
        <div className="space-y-4">
          
          {/* Learning Language */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Изучаемый язык</label>
            <select
              value={profile.learningLanguage}
              onChange={(e) => onUpdateProfile({ learningLanguage: e.target.value })}
              className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {SUPPORTED_LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name} ({lang.nativeName})
                </option>
              ))}
            </select>
          </div>

          {/* Native Language */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Родной язык</label>
            <select
              value={profile.nativeLanguage}
              onChange={(e) => onUpdateProfile({ nativeLanguage: e.target.value })}
              className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              {NATIVE_LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Toggles */}
          <div className="pt-2 space-y-3">
            
            {/* Dark Mode Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                {isDarkMode ? <Moon className="w-5 h-5 text-indigo-400" /> : <Sun className="w-5 h-5 text-amber-500" />}
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">Тёмная тема</span>
              </div>
              <button
                onClick={onToggleDarkMode}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${isDarkMode ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Sound Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-3">
                {profile.soundEnabled ? <Volume2 className="w-5 h-5 text-emerald-500" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
                <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">Звуковые эффекты</span>
              </div>
              <button
                onClick={() => onUpdateProfile({ soundEnabled: !profile.soundEnabled })}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${profile.soundEnabled ? 'bg-emerald-500' : 'bg-slate-300'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${profile.soundEnabled ? 'translate-x-6' : 'translate-x-0'}`} />
              </button>
            </div>

          </div>

        </div>

        <button
          onClick={onClose}
          className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-md transition text-base"
        >
          Сохранить и закрыть
        </button>

      </div>
    </div>
  );
};
