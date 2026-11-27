import React, { useState } from 'react';
import { GRAMMAR_TOPICS } from '../data/grammarRules';
import { Globe, BookOpen, ChevronRight } from 'lucide-react';

export const GrammarView: React.FC = () => {
  const [selectedTopic, setSelectedTopic] = useState(GRAMMAR_TOPICS[0]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 pb-24 lg:pb-12">
      
      {/* Header */}
      <div className="space-y-1">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white">Справочник грамматики</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm">Правила, конструкции и примеры с переводом</p>
      </div>

      {/* Grid: Topics Sidebar + Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Topics List */}
        <div className="space-y-3">
          {GRAMMAR_TOPICS.map((topic) => {
            const isSelected = selectedTopic.id === topic.id;
            return (
              <button
                key={topic.id}
                onClick={() => setSelectedTopic(topic)}
                className={`w-full p-4 rounded-2xl border text-left transition flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 shadow-sm'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">{topic.level}</div>
                  <h4 className="font-bold text-sm">{topic.title}</h4>
                </div>
                <ChevronRight className="w-5 h-5 opacity-60 shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Selected Topic Detailed Card */}
        <div className="md:col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="space-y-2 border-b border-slate-100 dark:border-slate-800 pb-4">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 inline-block">
              {selectedTopic.level}
            </span>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">{selectedTopic.title}</h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{selectedTopic.summary}</p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Правило и объяснение</h4>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
              {selectedTopic.content}
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-slate-900 dark:text-white text-base">Примеры использования</h4>
            <div className="space-y-3">
              {selectedTopic.examples.map((ex, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 space-y-1">
                  <div className="font-bold text-slate-900 dark:text-white text-sm">{ex.foreign}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{ex.translation}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
