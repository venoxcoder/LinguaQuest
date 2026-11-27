import React, { useState } from 'react';
import { BookOpen, Search, Volume2, Award, RefreshCw } from 'lucide-react';

interface VocabWord {
  id: string;
  word: string;
  translation: string;
  category: string;
  mastery: number;
}

const INITIAL_VOCAB: VocabWord[] = [
  { id: 'v1', word: 'Hello', translation: 'Привет', category: 'Основы', mastery: 5 },
  { id: 'v2', word: 'Thank you', translation: 'Спасибо', category: 'Основы', mastery: 4 },
  { id: 'v3', word: 'Good morning', translation: 'Доброе утро', category: 'Основы', mastery: 3 },
  { id: 'v4', word: 'My name is', translation: 'Меня зовут', category: 'Знакомство', mastery: 4 },
  { id: 'v5', word: 'I am from', translation: 'Я из', category: 'Знакомство', mastery: 2 },
  { id: 'v6', word: 'Family', translation: 'Семья', category: 'Семья', mastery: 3 },
  { id: 'v7', word: 'Coffee', translation: 'Кофе', category: 'Еда и напитки', mastery: 5 },
  { id: 'v8', word: 'Water', translation: 'Вода', category: 'Еда и напитки', mastery: 5 },
  { id: 'v9', word: 'Airport', translation: 'Аэропорт', category: 'Путешествия', mastery: 2 },
  { id: 'v10', word: 'Engineer', translation: 'Инженер', category: 'Работа', mastery: 1 }
];

export const DictionaryView: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [vocabList, setVocabList] = useState<VocabWord[]>(INITIAL_VOCAB);

  const filteredWords = vocabList.filter(
    w => w.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
         w.translation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 space-y-6 pb-24 lg:pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Словарь изученных слов</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm">Ваша персональная база усвоенной лексики</p>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Поиск слова..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full sm:w-64 pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>
      </div>

      {/* Words Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredWords.map((item) => (
          <div
            key={item.id}
            className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-slate-900 dark:text-white text-base">{item.word}</h4>
                <button
                  onClick={() => speakText(item.word)}
                  className="p-1.5 rounded-xl text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition"
                  title="Прослушать"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <div className="text-sm text-slate-600 dark:text-slate-300">{item.translation}</div>
              <div className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-2 py-0.5 rounded-full inline-block font-semibold">
                {item.category}
              </div>
            </div>

            {/* Mastery Stars */}
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={`text-sm ${i < item.mastery ? 'text-amber-400' : 'text-slate-200 dark:text-slate-800'}`}>
                  ★
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
