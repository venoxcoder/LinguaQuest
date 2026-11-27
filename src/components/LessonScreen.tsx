import React, { useState, useEffect } from 'react';
import { Lesson, Question, UserProfile } from '../types';
import { Volume2, X, CheckCircle, AlertCircle, ArrowRight, Award, Coins } from 'lucide-react';

interface LessonScreenProps {
  lesson: Lesson;
  profile: UserProfile;
  onFinishLesson: (earnedXp: number, earnedCoins: number, lessonId: string) => void;
  onExit: () => void;
  onLoseHeart: () => void;
}

export const LessonScreen: React.FC<LessonScreenProps> = ({
  lesson,
  profile,
  onFinishLesson,
  onExit,
  onLoseHeart
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState<{ word: string; translation: string }[]>([]);
  const [selectedMatchWord, setSelectedMatchWord] = useState<string | null>(null);
  const [isAnswerChecked, setIsAnswerChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [lessonCompleted, setLessonCompleted] = useState(false);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);

  const currentQ: Question = lesson.questions[currentIdx] || lesson.questions[0];

  useEffect(() => {
    // Reset question state when index changes
    setSelectedOption(null);
    setIsAnswerChecked(false);
    setIsCorrect(false);
    setSelectedMatchWord(null);

    if (currentQ.type === 'sentence_builder' && Array.isArray(currentQ.options)) {
      setAvailableWords([...currentQ.options].sort(() => Math.random() - 0.5));
      setSelectedWords([]);
    } else if (currentQ.options) {
      setShuffledOptions([...currentQ.options].sort(() => Math.random() - 0.5));
    }
  }, [currentIdx, currentQ]);

  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleCheckAnswer = () => {
    if (isAnswerChecked) {
      // Next question or finish
      if (currentIdx < lesson.questions.length - 1) {
        setCurrentIdx(currentIdx + 1);
      } else {
        setLessonCompleted(true);
      }
      return;
    }

    let correct = false;

    if (currentQ.type === 'sentence_builder') {
      const joined = selectedWords.join(' ');
      const expected = Array.isArray(currentQ.correctAnswer) ? currentQ.correctAnswer.join(' ') : currentQ.correctAnswer;
      correct = joined.toLowerCase() === expected.toLowerCase();
    } else if (currentQ.type === 'word_match') {
      correct = matchedPairs.length === (currentQ.pairs?.length || 0);
    } else {
      correct = selectedOption === currentQ.correctAnswer;
    }

    setIsCorrect(correct);
    setIsAnswerChecked(true);

    if (!correct) {
      onLoseHeart();
    }
  };

  if (lessonCompleted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-24 h-24 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center animate-bounce shadow-xl">
          <Award className="w-14 h-14" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Урок успешно пройден!</h2>
          <p className="text-slate-600 dark:text-slate-400">Вы блестяще справились со всеми заданиями.</p>
        </div>

        <div className="flex justify-center gap-6 py-4">
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-center gap-3">
            <Coins className="w-8 h-8 text-amber-500 fill-amber-400" />
            <div className="text-left">
              <div className="text-xs text-slate-500 dark:text-slate-400">Награда</div>
              <div className="text-lg font-bold text-amber-600 dark:text-amber-400">+{lesson.coinReward} монет</div>
            </div>
          </div>
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-emerald-500" />
            <div className="text-left">
              <div className="text-xs text-slate-500 dark:text-slate-400">Опыт</div>
              <div className="text-lg font-bold text-emerald-600 dark:text-emerald-400">+{lesson.xpReward} XP</div>
            </div>
          </div>
        </div>

        <button
          onClick={() => onFinishLesson(lesson.xpReward, lesson.coinReward, lesson.id)}
          className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/30 transition text-lg"
        >
          Забрать награду и продолжить
        </button>
      </div>
    );
  }

  const progressPercent = ((currentIdx + 1) / lesson.questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Header & Progress */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onExit}
          className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          title="Выйти из урока"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress bar */}
        <div className="flex-1 bg-slate-200 dark:bg-slate-800 h-3 rounded-full overflow-hidden">
          <div
            className="bg-emerald-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Hearts */}
        <div className="flex items-center gap-1 text-rose-500 font-bold text-sm">
          <span className="text-lg">❤️</span>
          <span>{profile.hearts}</span>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="space-y-4">
        <div className="inline-block px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
          Задание {currentIdx + 1} из {lesson.questions.length}
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          {currentQ.prompt}
        </h2>

        {/* Audio button if audioText exists */}
        {currentQ.audioText && (
          <button
            onClick={() => speakText(currentQ.audioText || '')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold hover:bg-blue-100 transition"
          >
            <Volume2 className="w-5 h-5 animate-pulse" />
            <span>Прослушать произношение</span>
          </button>
        )}
      </div>

      {/* Answer Area based on Question Type */}
      <div className="py-4">
        
        {/* Translate Choice / Multiple Choice / Listening */}
        {(currentQ.type === 'translate_choice' || currentQ.type === 'multiple_choice' || currentQ.type === 'listening') && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {shuffledOptions.map((opt, i) => {
              const isSelected = selectedOption === opt;
              return (
                <button
                  key={i}
                  disabled={isAnswerChecked}
                  onClick={() => setSelectedOption(opt)}
                  className={`p-4 rounded-2xl border-2 text-left font-semibold transition-all ${
                    isSelected
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {/* Fill Blank */}
        {currentQ.type === 'fill_blank' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {currentQ.options?.map((opt, i) => {
                const isSelected = selectedOption === opt;
                return (
                  <button
                    key={i}
                    disabled={isAnswerChecked}
                    onClick={() => setSelectedOption(opt)}
                    className={`p-4 rounded-2xl border-2 text-center font-semibold transition-all ${
                      isSelected
                        ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Sentence Builder */}
        {currentQ.type === 'sentence_builder' && (
          <div className="space-y-6">
            <div className="min-h-[70px] p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 flex flex-wrap gap-2 items-center bg-slate-50 dark:bg-slate-900/50">
              {selectedWords.length === 0 && (
                <span className="text-slate-400 text-sm">Нажмите на слова ниже, чтобы составить предложение</span>
              )}
              {selectedWords.map((word, idx) => (
                <button
                  key={idx}
                  disabled={isAnswerChecked}
                  onClick={() => {
                    setSelectedWords(selectedWords.filter((_, i) => i !== idx));
                    setAvailableWords([...availableWords, word]);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-emerald-500 text-white font-bold shadow-sm hover:bg-emerald-600 transition"
                >
                  {word}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              {availableWords.map((word, idx) => (
                <button
                  key={idx}
                  disabled={isAnswerChecked}
                  onClick={() => {
                    setAvailableWords(availableWords.filter((_, i) => i !== idx));
                    setSelectedWords([...selectedWords, word]);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 font-semibold shadow-sm hover:border-emerald-500 transition"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Word Match */}
        {currentQ.type === 'word_match' && currentQ.pairs && (
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase">Иностранные слова</div>
              {currentQ.pairs.map((pair, idx) => {
                const isMatched = matchedPairs.some(p => p.word === pair.word);
                const isSelected = selectedMatchWord === pair.word;
                if (isMatched) return null;
                return (
                  <button
                    key={idx}
                    disabled={isAnswerChecked}
                    onClick={() => setSelectedMatchWord(pair.word)}
                    className={`w-full p-3 rounded-2xl border-2 font-semibold text-left transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/40 text-blue-600'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {pair.word}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-400 uppercase">Перевод</div>
              {currentQ.pairs.map((pair, idx) => {
                const isMatched = matchedPairs.some(p => p.translation === pair.translation);
                if (isMatched) return null;
                return (
                  <button
                    key={idx}
                    disabled={isAnswerChecked || !selectedMatchWord}
                    onClick={() => {
                      if (selectedMatchWord) {
                        const targetPair = currentQ.pairs?.find(p => p.word === selectedMatchWord);
                        if (targetPair && targetPair.translation === pair.translation) {
                          setMatchedPairs([...matchedPairs, targetPair]);
                        }
                        setSelectedMatchWord(null);
                        if (matchedPairs.length + 1 === currentQ.pairs?.length) {
                          setIsCorrect(true);
                          setIsAnswerChecked(true);
                        }
                      }
                    }}
                    className={`w-full p-3 rounded-2xl border-2 font-semibold text-left transition ${
                      selectedMatchWord
                        ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 cursor-pointer'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {pair.translation}
                  </button>
                );
              })}
            </div>
          </div>
        )}

      </div>

      {/* Answer Feedback Footer */}
      {isAnswerChecked && (
        <div className={`p-4 rounded-3xl flex items-center justify-between gap-4 animate-fade-in ${
          isCorrect
            ? 'bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
            : 'bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200'
        }`}>
          <div className="flex items-center gap-3">
            {isCorrect ? (
              <CheckCircle className="w-8 h-8 text-emerald-500 shrink-0" />
            ) : (
              <AlertCircle className="w-8 h-8 text-rose-500 shrink-0" />
            )}
            <div>
              <h4 className="font-black text-base">{isCorrect ? 'Отлично! Верно!' : 'Ошибка!'}</h4>
              <p className="text-xs opacity-90">{currentQ.explanation}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Check / Continue Button */}
      <div className="pt-4">
        <button
          disabled={currentQ.type !== 'word_match' && !selectedOption && selectedWords.length === 0 && !isAnswerChecked}
          onClick={handleCheckAnswer}
          className={`w-full py-4 rounded-2xl font-bold text-white shadow-lg transition flex items-center justify-center gap-2 text-lg ${
            isAnswerChecked
              ? 'bg-blue-600 hover:bg-blue-700 shadow-blue-600/30'
              : (selectedOption || selectedWords.length > 0 || currentQ.type === 'word_match')
              ? 'bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/30 cursor-pointer'
              : 'bg-slate-300 dark:bg-slate-800 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span>{isAnswerChecked ? 'Продолжить' : 'Проверить'}</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

    </div>
  );
};
