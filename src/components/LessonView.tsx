import React, { useState } from 'react';
import { ClassLevel, DifficultyLevel, TopicItem } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { InteractiveMathVisualizer } from './InteractiveMathVisualizer';
import {
  BookOpen,
  Sparkles,
  Award,
  ChevronRight,
  HelpCircle,
  CheckCircle2,
  Lightbulb,
  ArrowRight
} from 'lucide-react';
import { soundEffects } from '../utils/soundEffects';

interface LessonViewProps {
  currentClass: ClassLevel;
  selectedTopic?: TopicItem;
  onSelectTopic: (topic: TopicItem) => void;
  onStartPractice: (topic: TopicItem, difficulty: DifficultyLevel) => void;
  onAddStars: (stars: number) => void;
}

export const LessonView: React.FC<LessonViewProps> = ({
  currentClass,
  selectedTopic,
  onSelectTopic,
  onStartPractice,
  onAddStars
}) => {
  const topics = CURRICULUM_DATA[currentClass] || [];
  const activeTopic = selectedTopic || topics[0];

  const [activeTab, setActiveTab] = useState<DifficultyLevel>('BASIC');
  const [showExplanation, setShowExplanation] = useState<boolean>(true);
  const [completedLesson, setCompletedLesson] = useState<boolean>(false);

  const handleCompleteLesson = () => {
    if (!completedLesson) {
      setCompletedLesson(true);
      soundEffects.playStarSound();
      onAddStars(5);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Topic Selector Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3 overflow-x-auto">
        <div className="flex items-center gap-2 shrink-0">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          <span className="font-bold font-urdu text-sm text-slate-800">سبق منتخب کریں:</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {topics.map((top) => (
            <button
              key={top.id}
              onClick={() => {
                onSelectTopic(top);
                setCompletedLesson(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold font-urdu transition shrink-0 border cursor-pointer ${
                activeTopic?.id === top.id
                  ? 'bg-indigo-600 text-white border-indigo-700 shadow-xs font-black'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              {top.titleUrdu}
            </button>
          ))}
        </div>
      </div>

      {activeTopic && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <div className="text-xs font-bold font-num text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full inline-block mb-1">
                Class {activeTopic.classLevel} • {activeTopic.titleEnglish}
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-urdu text-slate-900">
                {activeTopic.titleUrdu}
              </h2>
              <p className="text-sm font-urdu text-slate-600 mt-1">
                {activeTopic.descriptionUrdu}
              </p>
            </div>

            <button
              onClick={() => onStartPractice(activeTopic, activeTab)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold font-urdu px-5 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 shrink-0 cursor-pointer self-start sm:self-auto"
            >
              <span>سیدھا مشق پر جائیں</span>
              <ArrowRight className="w-4 h-4 rotate-180" />
            </button>
          </div>

          {/* Three Level Tabs (Basic, Intermediate, Advanced) */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl">
            <button
              onClick={() => setActiveTab('BASIC')}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-urdu transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'BASIC'
                  ? 'bg-emerald-600 text-white shadow-md font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>🌱 ابتدائی (BASIC)</span>
            </button>

            <button
              onClick={() => setActiveTab('INTERMEDIATE')}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-urdu transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'INTERMEDIATE'
                  ? 'bg-blue-600 text-white shadow-md font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>🌿 درمیانی (INTERMEDIATE)</span>
            </button>

            <button
              onClick={() => setActiveTab('ADVANCED')}
              className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-bold font-urdu transition flex items-center justify-center gap-1.5 cursor-pointer ${
                activeTab === 'ADVANCED'
                  ? 'bg-purple-600 text-white shadow-md font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>🚀 اعلیٰ (ADVANCED)</span>
            </button>
          </div>

          {/* Content Card according to active level */}
          <div className="space-y-6">
            {/* Level Description */}
            <div className="bg-indigo-50/60 border border-indigo-100 p-4 rounded-2xl flex items-start gap-3">
              <Lightbulb className="w-6 h-6 text-indigo-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <div className="font-bold text-indigo-950 font-urdu text-sm">
                  {activeTab === 'BASIC' && '🌱 ابتدائی سطح: بنیادی سمجھ اور آسان تصاویر سے شروعات'}
                  {activeTab === 'INTERMEDIATE' && '🌿 درمیانی سطح: مخلوط سوالات اور روزمرہ مسائل'}
                  {activeTab === 'ADVANCED' && '🚀 اعلیٰ سطح: منطقی سوچ اور کثیر المرحلہ سوالات'}
                </div>
                <div className="text-xs text-indigo-800 font-urdu">
                  {activeTab === 'BASIC' && 'سبق کی وضاحت غور سے پڑھیں اور نیچے دی گئی تصویر کو دیکھیں۔'}
                  {activeTab === 'INTERMEDIATE' && 'اب اصولوں کا اطلاق مختلف مثالوں اور الفاظ والے مسائل میں کریں۔'}
                  {activeTab === 'ADVANCED' && 'چیلنجنگ سوالات حل کریں اور این ایم ایم ایس و اولمپیاڈ لیول پر عبور حاصل کریں۔'}
                </div>
              </div>
            </div>

            {/* Interactive Visual Manipulative */}
            <div className="space-y-2">
              <h4 className="text-base font-bold font-urdu text-slate-800 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <span>عملی خاکہ اور ماڈل (Interactive Visualizer):</span>
              </h4>
              <InteractiveMathVisualizer
                type={activeTopic.visualType}
                num1={activeTab === 'BASIC' ? 4 : activeTab === 'INTERMEDIATE' ? 8 : 15}
                num2={activeTab === 'BASIC' ? 3 : activeTab === 'INTERMEDIATE' ? 6 : 12}
                operator="+"
              />
            </div>

            {/* Subtopics and Rules */}
            <div className="space-y-3">
              <h4 className="text-base font-bold font-urdu text-slate-800">
                اہم نکات اور قوانین (Key Rules):
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activeTopic.subtopics.map((sub, i) => (
                  <div key={i} className="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-xs font-bold font-urdu text-slate-800">{sub}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Formula Block if available */}
            {activeTopic.basicFormulaUrdu && (
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-5 rounded-2xl shadow-sm space-y-1">
                <div className="text-xs font-bold font-urdu text-amber-100">ریاضی کا بنیادی ضابطہ (Formula):</div>
                <div className="text-lg font-black font-urdu text-amber-100">
                  {activeTopic.basicFormulaUrdu}
                </div>
              </div>
            )}

            {/* Completion & Rewards */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCompleteLesson}
                  disabled={completedLesson}
                  className={`px-5 py-2.5 rounded-xl font-bold font-urdu text-xs transition flex items-center gap-2 cursor-pointer ${
                    completedLesson
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                      : 'bg-amber-400 hover:bg-amber-500 text-indigo-950 shadow-md'
                  }`}
                >
                  <Award className="w-4 h-4 text-amber-600" />
                  <span>{completedLesson ? 'سبق مکمل ہوا! (+5 ⭐ حاصل کیے)' : 'سبق مکمل کریں (+5 ⭐)'}</span>
                </button>
              </div>

              <button
                onClick={() => onStartPractice(activeTopic, activeTab)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold font-urdu px-6 py-2.5 rounded-xl transition shadow-md flex items-center gap-2 cursor-pointer"
              >
                <span>مشق شروع کریں ({activeTab})</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
