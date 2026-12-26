import React from 'react';
import { ClassLevel, MainTab, StudentProfile } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import {
  Sparkles,
  BookOpen,
  Target,
  Zap,
  Award,
  ChevronLeft,
  School,
  Star,
  Play
} from 'lucide-react';

interface HomeViewProps {
  student: StudentProfile;
  currentClass: ClassLevel;
  onSelectClass: (cls: ClassLevel) => void;
  onNavigate: (tab: MainTab) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  student,
  currentClass,
  onSelectClass,
  onNavigate
}) => {
  const currentClassTopics = CURRICULUM_DATA[currentClass] || [];

  return (
    <div className="space-y-6 pb-12">
      {/* Hero Welcome Card */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 text-right max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-bold font-num text-amber-100">
              <School className="w-4 h-4" />
              <span>UHPS LAKSHMESHWAR • Class {currentClass}</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-black font-urdu leading-tight">
              خوش آمدید <span className="text-amber-200">{student.name}</span>! 👋
            </h2>

            <p className="text-sm sm:text-base text-amber-50 font-urdu leading-relaxed">
              آج ریاضی کے دلچسپ اسباق، کھیلوں اور کوئز کے ذریعے نئے انعامات اور ستارے ⭐ حاصل کریں!
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={() => onNavigate('lessons')}
                className="bg-indigo-900 hover:bg-indigo-950 text-white font-bold font-urdu px-5 py-2.5 rounded-2xl shadow-lg hover:shadow-xl transition flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-5 h-5 text-amber-400" />
                <span>اسباق شروع کریں</span>
              </button>

              <button
                onClick={() => onNavigate('mentalMaths')}
                className="bg-white text-orange-950 hover:bg-orange-50 font-bold font-urdu px-5 py-2.5 rounded-2xl shadow-md transition flex items-center gap-2 cursor-pointer"
              >
                <Zap className="w-5 h-5 text-amber-500" />
                <span>روزانہ کا چیلنج (Mental Maths)</span>
              </button>
            </div>
          </div>

          {/* Daily Streak & Level Badge Widget */}
          <div className="bg-white/15 backdrop-blur-md p-5 rounded-2xl border border-white/30 text-center min-w-[200px] shrink-0 space-y-2">
            <div className="text-xs font-bold text-amber-100 font-urdu">موجودہ درجہ</div>
            <div className="text-3xl font-black font-num text-amber-300">
              Class {currentClass}
            </div>
            <div className="text-xs text-amber-50 font-urdu">
              کل جمع کردہ ستارے: <span className="font-num font-black text-amber-200 text-sm">{student.totalStars} ⭐</span>
            </div>
          </div>
        </div>
      </div>

      {/* Class Level Selector Grid (1st to 7th) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-urdu text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>جماعت منتخب کریں (Classes 1 to 7)</span>
          </h3>
          <span className="text-xs font-bold text-indigo-600 font-num">UHPS Lakshmeshwar</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {([1, 2, 3, 4, 5, 6, 7] as ClassLevel[]).map((cls) => {
            const isSelected = currentClass === cls;
            const topicCount = CURRICULUM_DATA[cls].length;

            return (
              <button
                key={cls}
                onClick={() => onSelectClass(cls)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer text-center relative overflow-hidden ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-lg scale-105 ring-4 ring-indigo-200'
                    : 'bg-white hover:bg-slate-50 text-slate-800 border-slate-200 shadow-xs'
                }`}
              >
                <div className={`text-2xl font-black font-num ${isSelected ? 'text-amber-300' : 'text-indigo-600'}`}>
                  {cls}
                </div>
                <div className="text-xs font-bold font-urdu mt-0.5">
                  جماعت {cls}
                </div>
                <div className={`text-[10px] mt-1 font-num ${isSelected ? 'text-indigo-200' : 'text-slate-500'}`}>
                  {topicCount} Topics
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Feature Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Practice Card */}
        <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-md transition">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center font-bold">
              <BookOpen className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold font-urdu text-emerald-950">انفینیٹ پریکٹس (Practice)</h4>
            <p className="text-xs font-urdu text-emerald-800 leading-relaxed">
              ہر بار نئے ریاضی سوالات خودکار جنریٹر سے حل کریں اور فوری اردو جواب دیکھیں۔
            </p>
          </div>
          <button
            onClick={() => onNavigate('practice')}
            className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold font-urdu py-2.5 px-4 rounded-xl transition flex items-center justify-between cursor-pointer"
          >
            <span>مشق شروع کریں</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Quiz Engine */}
        <div className="bg-rose-50 border-2 border-rose-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-md transition">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-rose-500 text-white rounded-2xl flex items-center justify-center font-bold">
              <Target className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold font-urdu text-rose-950">ٹائمڈ کوئز (Maths Quiz)</h4>
            <p className="text-xs font-urdu text-rose-800 leading-relaxed">
              اپنی معلومات کا امتحان لیں اور بیجز 🏅 اور سرٹیفکیٹ حاصل کریں۔
            </p>
          </div>
          <button
            onClick={() => onNavigate('quiz')}
            className="mt-4 bg-rose-600 hover:bg-rose-700 text-white font-bold font-urdu py-2.5 px-4 rounded-xl transition flex items-center justify-between cursor-pointer"
          >
            <span>کوئز شروع کریں</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>

        {/* Worksheets */}
        <div className="bg-cyan-50 border-2 border-cyan-200 rounded-3xl p-6 flex flex-col justify-between hover:shadow-md transition">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-cyan-600 text-white rounded-2xl flex items-center justify-center font-bold">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="text-xl font-bold font-urdu text-cyan-950">A4 پرنٹ ورک شیٹس</h4>
            <p className="text-xs font-urdu text-cyan-800 leading-relaxed">
              جماعت 1 تا 7 کے لیے پرنٹ کے قابل ٹیسٹ پیپر اور ورک شیٹ ڈاؤن لوڈ اور پرنٹ کریں۔
            </p>
          </div>
          <button
            onClick={() => onNavigate('worksheets')}
            className="mt-4 bg-cyan-700 hover:bg-cyan-800 text-white font-bold font-urdu py-2.5 px-4 rounded-xl transition flex items-center justify-between cursor-pointer"
          >
            <span>ورک شیٹ جنریٹر</span>
            <ChevronLeft className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Class Curriculum Topics Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-urdu text-slate-800 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            <span>جماعت {currentClass} کے تمام عنوانات ({currentClassTopics.length} Topics)</span>
          </h3>
          <button
            onClick={() => onNavigate('lessons')}
            className="text-xs font-bold text-indigo-600 hover:underline font-urdu"
          >
            تمام اسباق دیکھیں ←
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {currentClassTopics.slice(0, 6).map((topic) => (
            <div
              key={topic.id}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-indigo-300 hover:shadow-md transition space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold font-num bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md">
                    {topic.titleEnglish}
                  </span>
                  <span className="text-xs text-amber-500 font-bold flex items-center gap-1 font-num">
                    <Star className="w-3.5 h-3.5 fill-amber-400" /> 3 Levels
                  </span>
                </div>
                <h4 className="text-base font-bold font-urdu text-slate-900">
                  {topic.titleUrdu}
                </h4>
                <p className="text-xs text-slate-600 font-urdu leading-relaxed">
                  {topic.descriptionUrdu}
                </p>
              </div>

              <div className="pt-2 flex items-center gap-2">
                <button
                  onClick={() => onNavigate('lessons')}
                  className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold font-urdu py-2 rounded-xl transition text-center cursor-pointer flex items-center justify-center gap-1"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>سبق کھولیں</span>
                </button>
                <button
                  onClick={() => onNavigate('practice')}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-urdu py-2 rounded-xl transition text-center cursor-pointer"
                >
                  مشق کریں
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
