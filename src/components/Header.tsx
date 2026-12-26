import React from 'react';
import { ClassLevel, StudentProfile } from '../types';
import { School, Star, Flame, Award, UserCheck, ShieldCheck } from 'lucide-react';

interface HeaderProps {
  currentClass: ClassLevel;
  onClassSelect: (cls: ClassLevel) => void;
  student: StudentProfile;
  isTeacherMode: boolean;
  onToggleTeacherMode: () => void;
  onOpenProfileModal?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentClass,
  onClassSelect,
  student,
  isTeacherMode,
  onToggleTeacherMode,
  onOpenProfileModal
}) => {
  return (
    <header className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 text-white shadow-md border-b-4 border-amber-400 no-print">
      <div className="max-w-7xl mx-auto px-4 py-3">
        {/* Top bar branding */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* School Name & Badge */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-indigo-950 flex items-center justify-center font-black text-xl shadow-lg border-2 border-amber-200">
              <School className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-300 tracking-wider font-num">
                UHPS LAKSHMESHWAR
              </div>
              <h1 className="text-xl sm:text-2xl font-black font-urdu text-white tracking-wide">
                یونیورسل ریاضی لرننگ پورٹل
              </h1>
            </div>
          </div>

          {/* Student Stats & Teacher Mode */}
          <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
            {/* Stars Counter */}
            <div className="flex items-center gap-1.5 bg-amber-400/20 border border-amber-300/40 px-3 py-1.5 rounded-xl backdrop-blur-sm">
              <Star className="w-5 h-5 text-amber-300 fill-amber-300 animate-pulse" />
              <span className="font-num text-lg font-black text-amber-200">
                {student.totalStars}
              </span>
              <span className="text-xs font-urdu text-amber-100 hidden sm:inline">ستارے</span>
            </div>

            {/* Streak */}
            <div className="flex items-center gap-1.5 bg-orange-500/20 border border-orange-400/40 px-3 py-1.5 rounded-xl backdrop-blur-sm">
              <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
              <span className="font-num text-lg font-black text-orange-200">
                {student.streakDays}
              </span>
              <span className="text-xs font-urdu text-orange-100 hidden sm:inline">دن اسٹریک</span>
            </div>

            {/* Badges count */}
            <div className="flex items-center gap-1.5 bg-purple-500/20 border border-purple-400/40 px-3 py-1.5 rounded-xl backdrop-blur-sm">
              <Award className="w-5 h-5 text-purple-300" />
              <span className="font-num text-lg font-black text-purple-200">
                {student.levelBadges.length}
              </span>
              <span className="text-xs font-urdu text-purple-100 hidden sm:inline">بیجز</span>
            </div>

            {/* Student Name / Profile */}
            <button
              onClick={onOpenProfileModal}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-xl border border-white/20 transition cursor-pointer"
              title="طالب علم کی تفصیل"
            >
              <UserCheck className="w-4 h-4 text-emerald-300" />
              <div className="text-right">
                <div className="text-xs text-indigo-200 font-urdu">{student.name}</div>
                <div className="text-[10px] text-amber-300 font-num">Class {student.classLevel}</div>
              </div>
            </button>

            {/* Teacher Dashboard Toggle */}
            <button
              onClick={onToggleTeacherMode}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold font-urdu transition border ${
                isTeacherMode
                  ? 'bg-emerald-500 text-white border-emerald-300 shadow-md'
                  : 'bg-white/10 hover:bg-white/20 text-indigo-100 border-white/20'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{isTeacherMode ? 'ٹیچر موڈ (فعال)' : 'ٹیچر موڈ'}</span>
            </button>
          </div>
        </div>

        {/* Class Selection Strip */}
        <div className="mt-3 pt-2 border-t border-indigo-700/60 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-bold text-indigo-200 font-urdu shrink-0 ml-2">
            جماعت منتخب کریں (Class):
          </span>
          {([1, 2, 3, 4, 5, 6, 7] as ClassLevel[]).map((cls) => {
            const isActive = currentClass === cls;
            return (
              <button
                key={cls}
                onClick={() => onClassSelect(cls)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition shrink-0 flex items-center gap-1 border font-num ${
                  isActive
                    ? 'bg-amber-400 text-indigo-950 border-amber-300 font-black shadow-md scale-105'
                    : 'bg-indigo-950/40 hover:bg-indigo-700/60 text-indigo-100 border-indigo-700/50'
                }`}
              >
                <span>Class</span>
                <span className="text-sm font-black">{cls}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
