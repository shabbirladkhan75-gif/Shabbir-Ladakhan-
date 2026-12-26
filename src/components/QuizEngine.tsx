import React, { useState, useEffect } from 'react';
import { Badge, ClassLevel, Question, QuizRecord, TopicItem } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { generateQuestionBatch } from '../utils/questionGenerator';
import { soundEffects } from '../utils/soundEffects';
import confetti from 'canvas-confetti';
import {
  Target,
  CheckCircle2,
  XCircle,
  Clock,
  Award,
  RotateCcw,
  Star,
  Trophy,
  ChevronRight
} from 'lucide-react';

interface QuizEngineProps {
  currentClass: ClassLevel;
  selectedTopic?: TopicItem;
  onQuizComplete: (record: QuizRecord) => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  currentClass,
  selectedTopic,
  onQuizComplete
}) => {
  const topics = CURRICULUM_DATA[currentClass] || [];
  const [activeTopic, setActiveTopic] = useState<TopicItem>(selectedTopic || topics[0]);

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [isQuizStarted, setIsQuizStarted] = useState<boolean>(false);
  const [isQuizEnded, setIsQuizEnded] = useState<boolean>(false);
  const [timeRemainingSec, setTimeRemainingSec] = useState<number>(300); // 5 mins
  const [score, setScore] = useState<number>(0);

  // Timer logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isQuizStarted && !isQuizEnded && timeRemainingSec > 0) {
      timer = setInterval(() => {
        setTimeRemainingSec((prev) => {
          if (prev <= 1) {
            handleEndQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isQuizStarted, isQuizEnded, timeRemainingSec]);

  const handleStartQuiz = () => {
    const batch = generateQuestionBatch(currentClass, activeTopic.id, 10, 'INTERMEDIATE');
    setQuestions(batch);
    setCurrentIndex(0);
    setUserAnswers({});
    setTimeRemainingSec(300);
    setScore(0);
    setIsQuizStarted(true);
    setIsQuizEnded(false);
  };

  const handleSelectAnswer = (ans: string) => {
    setUserAnswers((prev) => ({ ...prev, [currentIndex]: ans }));
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      handleEndQuiz();
    }
  };

  const handleEndQuiz = () => {
    setIsQuizEnded(true);

    let calculatedScore = 0;
    questions.forEach((q, idx) => {
      const userAns = userAnswers[idx];
      if (userAns && userAns.toLowerCase() === q.correctAnswer.toLowerCase()) {
        calculatedScore += 1;
      }
    });

    setScore(calculatedScore);

    const stars = calculatedScore * 3;
    let awardedBadge: Badge | undefined;

    if (calculatedScore >= 8) {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
      soundEffects.playFanfareSound();
      awardedBadge = {
        id: `badge-quiz-${Date.now()}`,
        titleUrdu: `${activeTopic.titleUrdu} چیمپئن`,
        titleEnglish: `${activeTopic.titleEnglish} Champion`,
        icon: '🏆',
        tier: calculatedScore === 10 ? 'GOLD' : 'SILVER',
        descriptionUrdu: `جماعت ${currentClass} کے کوئز میں ${calculatedScore}/10 حاصل کرنے پر!`
      };
    } else {
      soundEffects.playCorrectSound();
    }

    const record: QuizRecord = {
      id: `qrec-${Date.now()}`,
      topicId: activeTopic.id,
      topicTitleUrdu: activeTopic.titleUrdu,
      classLevel: currentClass,
      date: new Date().toLocaleDateString('ur-PK'),
      score: calculatedScore,
      totalQuestions: questions.length,
      timeSpentSec: 300 - timeRemainingSec,
      starsEarned: stars,
      badgeAwarded: awardedBadge
    };

    onQuizComplete(record);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Quiz Header & Topic Switcher */}
      {!isQuizStarted && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          <div className="bg-gradient-to-r from-rose-600 to-amber-600 text-white p-6 rounded-2xl shadow-sm space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold font-num text-amber-100">
              <Target className="w-4 h-4" />
              <span>CLASS {currentClass} MATHEMATICS QUIZ</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-urdu">
              ریاضی کوئز مہم (Maths Quiz Arena)
            </h2>
            <p className="text-xs sm:text-sm text-rose-100 font-urdu leading-relaxed">
              10 سوالات، 5 منٹ کا وقت، اور ⭐ انعامی ستارے حاصل کریں!
            </p>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold font-urdu text-slate-800">
              کوئز کے لیے عنوان منتخب کریں:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {topics.map((top) => (
                <button
                  key={top.id}
                  onClick={() => setActiveTopic(top)}
                  className={`p-4 rounded-2xl border-2 text-right transition cursor-pointer font-urdu ${
                    activeTopic.id === top.id
                      ? 'bg-rose-50 border-rose-500 text-rose-950 font-bold shadow-xs'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                  }`}
                >
                  <div className="text-sm font-bold">{top.titleUrdu}</div>
                  <div className="text-[10px] text-slate-500 font-num mt-1">{top.titleEnglish}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-center">
            <button
              onClick={handleStartQuiz}
              className="bg-rose-600 hover:bg-rose-700 text-white font-black font-urdu px-8 py-3.5 rounded-2xl transition shadow-lg text-lg flex items-center gap-2 cursor-pointer"
            >
              <Target className="w-6 h-6" />
              <span>کوئز شروع کریں (Start Quiz)</span>
            </button>
          </div>
        </div>
      )}

      {/* Active Quiz View */}
      {isQuizStarted && !isQuizEnded && questions[currentIndex] && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-xs font-bold font-num bg-rose-100 text-rose-800 px-3 py-1 rounded-full">
                Question {currentIndex + 1} / {questions.length}
              </span>
              <span className="text-xs font-bold font-urdu text-slate-600">
                {activeTopic.titleUrdu}
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-900 text-amber-400 font-num font-bold px-3 py-1.5 rounded-xl text-sm">
              <Clock className="w-4 h-4 text-amber-400" />
              <span>{Math.floor(timeRemainingSec / 60)}:{(timeRemainingSec % 60).toString().padStart(2, '0')}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-rose-500 h-full transition-all duration-300 rounded-full"
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>

          {/* Question Text */}
          <div className="space-y-2">
            <h3 className="text-xl sm:text-2xl font-black font-urdu text-slate-900 leading-snug">
              {questions[currentIndex].questionTextUrdu}
            </h3>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {questions[currentIndex].optionsUrdu?.map((opt, i) => {
              const isSelected = userAnswers[currentIndex] === opt;

              return (
                <button
                  key={i}
                  onClick={() => handleSelectAnswer(opt)}
                  className={`p-4 rounded-2xl border-2 text-right transition cursor-pointer flex items-center justify-between text-base font-bold font-urdu ${
                    isSelected
                      ? 'bg-rose-600 text-white border-rose-700 shadow-md font-black scale-102'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-800 border-slate-200'
                  }`}
                >
                  <span className="font-num font-bold">{opt}</span>
                  <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-num shrink-0 ml-2">
                    {i + 1}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bottom Actions */}
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="text-xs font-bold font-urdu text-slate-500 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
            >
              ← پچھلا سوال
            </button>

            <button
              onClick={handleNextQuestion}
              disabled={!userAnswers[currentIndex]}
              className="bg-rose-600 hover:bg-rose-700 disabled:opacity-40 text-white font-bold font-urdu px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              <span>{currentIndex === questions.length - 1 ? 'کوئز مکمل کریں' : 'اگلا سوال'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Quiz Results Screen */}
      {isQuizEnded && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-xl p-6 sm:p-8 space-y-6 text-center animate-fadeIn">
          <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner border-2 border-amber-300">
            {score >= 8 ? '🏆' : score >= 5 ? '⭐' : '📖'}
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black font-urdu text-slate-900">
              کوئز کے نتائج (Quiz Summary)
            </h2>
            <p className="text-sm font-urdu text-slate-600">
              جماعت {currentClass} • {activeTopic.titleUrdu}
            </p>
          </div>

          {/* Score Card */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 inline-block min-w-[280px] space-y-3">
            <div className="text-xs font-bold font-urdu text-slate-500">حاصل کردہ نشانات</div>
            <div className="text-4xl font-black font-num text-indigo-600">
              {score} / {questions.length}
            </div>
            <div className="text-xs font-urdu text-amber-600 font-bold">
              حاصل کردہ ستارے: <span className="font-num text-sm">{score * 3} ⭐</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => {
                setIsQuizStarted(false);
                setIsQuizEnded(false);
              }}
              className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold font-urdu px-6 py-3 rounded-2xl transition flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>نئی کوئز منتخب کریں</span>
            </button>

            <button
              onClick={handleStartQuiz}
              className="bg-rose-600 hover:bg-rose-700 text-white font-bold font-urdu px-6 py-3 rounded-2xl transition shadow-md flex items-center gap-2 cursor-pointer"
            >
              <Target className="w-4 h-4" />
              <span>دوبارہ ٹیسٹ دیں</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
