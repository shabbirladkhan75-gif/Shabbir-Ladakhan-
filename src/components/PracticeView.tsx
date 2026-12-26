import React, { useState, useEffect } from 'react';
import { ClassLevel, DifficultyLevel, Question, TopicItem } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { generateQuestion } from '../utils/questionGenerator';
import { soundEffects } from '../utils/soundEffects';
import { InteractiveMathVisualizer } from './InteractiveMathVisualizer';
import {
  Edit3,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Star,
  ChevronRight,
  Lightbulb,
  Award
} from 'lucide-react';

interface PracticeViewProps {
  currentClass: ClassLevel;
  selectedTopic?: TopicItem;
  initialDifficulty?: DifficultyLevel;
  onAddStars: (stars: number) => void;
}

export const PracticeView: React.FC<PracticeViewProps> = ({
  currentClass,
  selectedTopic,
  initialDifficulty = 'BASIC',
  onAddStars
}) => {
  const topics = CURRICULUM_DATA[currentClass] || [];
  const [activeTopic, setActiveTopic] = useState<TopicItem>(selectedTopic || topics[0]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>(initialDifficulty);

  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedOption, setSelectedOption] = useState<string>('');
  const [inputAnswer, setInputAnswer] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [solvedCount, setSolvedCount] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);

  // Load new question when topic or difficulty changes
  useEffect(() => {
    if (activeTopic) {
      loadNextQuestion();
    }
  }, [activeTopic, difficulty]);

  const loadNextQuestion = () => {
    const q = generateQuestion(currentClass, activeTopic.id, difficulty);
    setQuestion(q);
    setSelectedOption('');
    setInputAnswer('');
    setIsSubmitted(false);
    setIsCorrect(false);
    setShowHint(false);
  };

  const handleCheckAnswer = (ansToCheck?: string) => {
    if (!question || isSubmitted) return;

    const answer = (ansToCheck !== undefined ? ansToCheck : selectedOption || inputAnswer).trim();
    if (!answer) return;

    const correct = answer.toLowerCase() === question.correctAnswer.toLowerCase();
    setIsSubmitted(true);
    setIsCorrect(correct);

    if (correct) {
      soundEffects.playCorrectSound();
      const earned = difficulty === 'BASIC' ? 2 : difficulty === 'INTERMEDIATE' ? 3 : 5;
      onAddStars(earned);
      setSolvedCount((prev) => prev + 1);
      setStreak((prev) => prev + 1);
    } else {
      soundEffects.playWrongSound();
      setStreak(0);
    }
  };

  const encouragingMessages = [
    'شاباش! بالکل صحیح جواب! ⭐',
    'بہت خوب! آپ نے بہترین جواب دیا! 👏',
    'زبردست! آپ ریاضی کے ماہر بن رہے ہیں! 🌟',
    'مبارک ہو! صحیح جواب! 🎉'
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Top Topic & Difficulty Bar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Topic Selector */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 scrollbar-none">
          <Edit3 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span className="text-xs font-bold font-urdu shrink-0 text-slate-700">عنوان:</span>
          {topics.map((top) => (
            <button
              key={top.id}
              onClick={() => setActiveTopic(top)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold font-urdu transition shrink-0 border cursor-pointer ${
                activeTopic.id === top.id
                  ? 'bg-emerald-600 text-white border-emerald-700 font-black shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {top.titleUrdu}
            </button>
          ))}
        </div>

        {/* Difficulty Selector & Stats */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl">
            {(['BASIC', 'INTERMEDIATE', 'ADVANCED'] as DifficultyLevel[]).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setDifficulty(lvl)}
                className={`px-2.5 py-1 rounded-xl text-[11px] font-bold font-urdu transition cursor-pointer ${
                  difficulty === lvl
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {lvl === 'BASIC' ? 'ابتدائی' : lvl === 'INTERMEDIATE' ? 'درمیانی' : 'اعلیٰ'}
              </button>
            ))}
          </div>

          <div className="bg-amber-100 px-3 py-1 rounded-xl border border-amber-300 text-xs font-bold font-num text-amber-900 flex items-center gap-1">
            <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>Solved: {solvedCount}</span>
          </div>
        </div>
      </div>

      {/* Main Question Card */}
      {question && (
        <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          {/* Question Header & Hint */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold font-num bg-indigo-100 text-indigo-900 px-3 py-1 rounded-full">
                Question ({difficulty})
              </span>
              <span className="text-xs font-bold font-urdu text-slate-500">
                ایک جواب منتخب کریں
              </span>
            </div>

            {question.hintUrdu && (
              <button
                onClick={() => setShowHint(!showHint)}
                className="text-xs font-bold font-urdu text-amber-600 hover:text-amber-700 flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-xl border border-amber-200 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4 text-amber-500" />
                <span>اشارہ (Hint)</span>
              </button>
            )}
          </div>

          {/* Hint Box */}
          {showHint && question.hintUrdu && (
            <div className="bg-amber-50 border border-amber-200 p-3.5 rounded-2xl text-xs text-amber-900 font-urdu animate-fadeIn flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-amber-500 shrink-0" />
              <span><strong>اشارہ:</strong> {question.hintUrdu}</span>
            </div>
          )}

          {/* Question Text */}
          <div className="space-y-3">
            <h3 className="text-xl sm:text-2xl font-black font-urdu text-slate-900 leading-snug">
              {question.questionTextUrdu}
            </h3>

            {question.questionTextEnglish && (
              <p className="text-xs font-num text-slate-400 font-semibold">
                {question.questionTextEnglish}
              </p>
            )}
          </div>

          {/* Visual Manipulative if available */}
          {question.visualParams && (
            <InteractiveMathVisualizer
              type={question.visualParams.type}
              num1={question.visualParams.num1}
              num2={question.visualParams.num2}
              operator={question.visualParams.operator}
              angleDegrees={question.visualParams.angleDegrees}
              numerator={question.visualParams.numerator}
              denominator={question.visualParams.denominator}
            />
          )}

          {/* Options / Input Field */}
          {question.questionType === 'mcq' || question.optionsUrdu ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {question.optionsUrdu?.map((opt, i) => {
                const isSelected = selectedOption === opt;
                let optStyle = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';

                if (isSubmitted) {
                  if (opt === question.correctAnswer) {
                    optStyle = 'bg-emerald-500 text-white border-emerald-600 font-black shadow-md';
                  } else if (isSelected && !isCorrect) {
                    optStyle = 'bg-rose-500 text-white border-rose-600 font-black';
                  }
                } else if (isSelected) {
                  optStyle = 'bg-indigo-600 text-white border-indigo-700 shadow-md font-bold scale-102';
                }

                return (
                  <button
                    key={i}
                    disabled={isSubmitted}
                    onClick={() => {
                      setSelectedOption(opt);
                      handleCheckAnswer(opt);
                    }}
                    className={`p-4 rounded-2xl border-2 text-right transition cursor-pointer flex items-center justify-between text-base font-bold font-urdu ${optStyle}`}
                  >
                    <span className="font-num font-bold">{opt}</span>
                    <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs font-num shrink-0 ml-2">
                      {i + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={inputAnswer}
                  onChange={(e) => setInputAnswer(e.target.value)}
                  disabled={isSubmitted}
                  placeholder="جواب لکھیں..."
                  className="flex-1 bg-slate-50 border-2 border-slate-300 rounded-2xl px-4 py-3 font-num text-lg font-bold text-slate-900 focus:outline-none focus:border-indigo-600"
                />
                <button
                  onClick={() => handleCheckAnswer()}
                  disabled={isSubmitted || !inputAnswer.trim()}
                  className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold font-urdu px-6 py-3 rounded-2xl transition cursor-pointer shadow-md"
                >
                  جواب چیک کریں
                </button>
              </div>
            </div>
          )}

          {/* Feedback & Solution Box */}
          {isSubmitted && (
            <div className="space-y-4 pt-2 animate-fadeIn">
              {isCorrect ? (
                <div className="bg-emerald-50 border-2 border-emerald-300 p-5 rounded-2xl space-y-2 text-emerald-950">
                  <div className="flex items-center gap-2 text-lg font-black font-urdu text-emerald-700">
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                    <span>{encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)]}</span>
                  </div>
                  <p className="text-xs font-urdu text-emerald-800 leading-relaxed">
                    مبارک ہو! آپ نے <span className="font-num font-bold text-emerald-900">+{difficulty === 'BASIC' ? 2 : difficulty === 'INTERMEDIATE' ? 3 : 5} ⭐</span> ستارے حاصل کر لیے۔
                  </p>
                </div>
              ) : (
                <div className="bg-rose-50 border-2 border-rose-300 p-5 rounded-2xl space-y-2 text-rose-950">
                  <div className="flex items-center gap-2 text-lg font-black font-urdu text-rose-700">
                    <XCircle className="w-6 h-6 text-rose-600 shrink-0" />
                    <span>کوئی بات نہیں! صحیح جواب دیکھ کر دوبارہ کوشش کریں۔</span>
                  </div>
                  <div className="text-xs font-urdu text-rose-900 space-y-1 bg-white/60 p-3 rounded-xl border border-rose-200">
                    <div className="font-bold">صحیح جواب: <span className="font-num text-sm">{question.correctAnswer}</span></div>
                    <div><strong>طریقہ:</strong> {question.explanationUrdu}</div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                {!isCorrect && (
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setSelectedOption('');
                      setInputAnswer('');
                    }}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold font-urdu px-5 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>دوبارہ کوشش کریں</span>
                  </button>
                )}

                <button
                  onClick={loadNextQuestion}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold font-urdu px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 mr-auto cursor-pointer"
                >
                  <span>اگلا سوال ←</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
