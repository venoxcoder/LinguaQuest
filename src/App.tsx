import React, { useState, useEffect } from 'react';
import { UserProfile, Lesson, ShopItem, ProficiencyLevel } from './types';
import { UNITS_DATA } from './data/units';
import { SHOP_ITEMS, MOCK_LEADERBOARD } from './data/shopItems';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { LearningMap } from './components/LearningMap';
import { LessonScreen } from './components/LessonScreen';
import { ShopModal } from './components/ShopModal';
import { LeaderboardView } from './components/LeaderboardView';
import { StatsView } from './components/StatsView';
import { DictionaryView } from './components/DictionaryView';
import { GrammarView } from './components/GrammarView';
import { ProfileModal } from './components/ProfileModal';
import { AuthSetupModal } from './components/AuthSetupModal';

const STORAGE_KEY = 'linguaquest_user_profile_v2';

const DEFAULT_PROFILE: UserProfile = {
  name: 'Алексей',
  avatar: '🦊',
  nativeLanguage: 'ru',
  learningLanguage: 'en',
  level: 'Beginner',
  xp: 480,
  streak: 5,
  hearts: 5,
  maxHearts: 5,
  coins: 340,
  league: 'Emerald',
  completedLessons: ['l_1_1'],
  unlockedLessons: ['l_1_1', 'l_1_2'],
  inventory: [],
  activeTheme: 'emerald',
  dailyGoalXp: 50,
  todayXp: 25,
  lastActiveDate: new Date().toISOString(),
  soundEnabled: true
};

export default function App() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEFAULT_PROFILE;
      }
    }
    return DEFAULT_PROFILE;
  });

  const [setupComplete, setSetupComplete] = useState<boolean>(() => {
    return !!localStorage.getItem(STORAGE_KEY);
  });

  const [activeTab, setActiveTab] = useState<string>('map');
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [showShop, setShowShop] = useState<boolean>(false);
  const [showProfile, setShowProfile] = useState<boolean>(false);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  const handleCompleteSetup = (data: { name: string; nativeLanguage: string; learningLanguage: string; level: ProficiencyLevel }) => {
    setProfile(prev => ({
      ...prev,
      name: data.name,
      nativeLanguage: data.nativeLanguage,
      learningLanguage: data.learningLanguage,
      level: data.level
    }));
    setSetupComplete(true);
  };

  const handleFinishLesson = (earnedXp: number, earnedCoins: number, lessonId: string) => {
    setProfile(prev => ({
      ...prev,
      xp: prev.xp + earnedXp,
      todayXp: prev.todayXp + earnedXp,
      coins: prev.coins + earnedCoins,
      completedLessons: prev.completedLessons.includes(lessonId) 
        ? prev.completedLessons 
        : [...prev.completedLessons, lessonId]
    }));
    setActiveLesson(null);
  };

  const handleLoseHeart = () => {
    setProfile(prev => ({
      ...prev,
      hearts: Math.max(0, prev.hearts - 1)
    }));
  };

  const handleBuyItem = (item: ShopItem) => {
    if (profile.coins < item.price) return;

    setProfile(prev => {
      let newHearts = prev.hearts;
      if (item.effectValue === 'refill_hearts') {
        newHearts = prev.maxHearts;
      }

      return {
        ...prev,
        coins: prev.coins - item.price,
        hearts: newHearts,
        inventory: [...prev.inventory, item.id]
      };
    });
  };

  if (!setupComplete) {
    return <AuthSetupModal onCompleteSetup={handleCompleteSetup} />;
  }

  if (activeLesson) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <LessonScreen
          lesson={activeLesson}
          profile={profile}
          onFinishLesson={handleFinishLesson}
          onExit={() => setActiveLesson(null)}
          onLoseHeart={handleLoseHeart}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors flex flex-col justify-between">
      
      <div>
        <Navbar
          profile={profile}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenShop={() => setShowShop(true)}
          onOpenProfile={() => setShowProfile(true)}
        />

        <main className="transition-all">
          {activeTab === 'map' && (
            <LearningMap
              units={UNITS_DATA}
              profile={profile}
              onStartLesson={(lesson) => {
                if (profile.hearts <= 0) {
                  alert('У вас закончились сердца! Восполните их в магазине.');
                  setShowShop(true);
                  return;
                }
                setActiveLesson(lesson);
              }}
              onOpenShop={() => setShowShop(true)}
            />
          )}

          {activeTab === 'dictionary' && <DictionaryView />}
          {activeTab === 'grammar' && <GrammarView />}
          {activeTab === 'leaderboard' && <LeaderboardView users={MOCK_LEADERBOARD} profile={profile} />}
          {activeTab === 'stats' && <StatsView profile={profile} />}
        </main>
      </div>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {showShop && (
        <ShopModal
          items={SHOP_ITEMS}
          profile={profile}
          onBuyItem={handleBuyItem}
          onClose={() => setShowShop(false)}
        />
      )}

      {showProfile && (
        <ProfileModal
          profile={profile}
          onUpdateProfile={(updated) => setProfile(prev => ({ ...prev, ...updated }))}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
          onClose={() => setShowProfile(false)}
        />
      )}

    </div>
  );
}
