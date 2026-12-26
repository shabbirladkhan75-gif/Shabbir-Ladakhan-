import React, { useState } from 'react';
import { ClassLevel, StudentProfile } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import {
  Trophy,
  Star,
  Flame,
  Award,
  CheckCircle2,
  Printer,
  Sparkles,
  BarChart3,
  Calendar
} from 'lucide-react';

interface StudentDashboardProps {
  student: StudentProfile;
  currentClass: ClassLevel;
  onOpenCertificate: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  student,
  currentClass,
  onOpenCertificate
}) => {
  const topics = CURRICULUM_DATA[currentClass] || [];
  const completedCount = student.completedTopics.length;
  const progressPercent = Math.min(100, Math.round((completedCount / (topics.length || 1)) * 100));

  return (
    <div className="space-y-6 pb-12">
      {/* Profile Overview Banner */}
      <div className="bg-gradient-to-r from-purple-800 via-indigo-800 to-indigo-900 text-white p-6 sm:p-8 rounded-3xl shadow-lg border-b-4 border-amber-400">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold font-num text-amber-200">
              <Trophy className="w-4 h-4 text-amber-300" />
              <span>STUDENT PROGRESS DASHBOARD</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black font-urdu">
              طالب علم کی پیشرفت: <span className="text-amber-300">{student.name}</span>
            </h2>

            <p className="text-xs sm:text-sm text-purple-100 font-urdu">
              جماعت {currentClass} • یو ایچ پی ایس لکشمیشور (UHPS LAKSHMESHWAR)
            </p>
          </div>

          <button
            onClick={onOpenCertificate}
            className="bg-amber-400 hover:bg-amber-500 text-indigo-950 font-black font-urdu px-6 py-3 rounded-2xl shadow-lg transition flex items-center gap-2 cursor-pointer shrink-0"
          >
            <Award className="w-5 h-5 text-amber-900" />
            <span>سرٹیفکیٹ پرنٹ کریں (Print Award)</span>
          </button>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Total Stars */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs text-center space-y-1">
          <div className="w-10 h-10 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto text-amber-600 font-bold">
            <Star className="w-6 h-6 fill-amber-400" />
          </div>
          <div className="text-2xl font-black font-num text-slate-900">{student.totalStars}</div>
          <div className="text-xs font-urdu text-slate-500 font-bold">کل ستارے (Stars)</div>
        </div>

        {/* Streak Days */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs text-center space-y-1">
          <div className="w-10 h-10 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto text-orange-600 font-bold">
            <Flame className="w-6 h-6 fill-orange-500" />
          </div>
          <div className="text-2xl font-black font-num text-slate-900">{student.streakDays} Days</div>
          <div className="text-xs font-urdu text-slate-500 font-bold">اسٹریک (Streak)</div>
        </div>

        {/* Badges Earned */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs text-center space-y-1">
          <div className="w-10 h-10 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto text-purple-600 font-bold">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-black font-num text-slate-900">{student.levelBadges.length}</div>
          <div className="text-xs font-urdu text-slate-500 font-bold">حاصل کردہ بیجز</div>
        </div>

        {/* Completion % */}
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs text-center space-y-1">
          <div className="w-10 h-10 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto text-emerald-600 font-bold">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div className="text-2xl font-black font-num text-slate-900">{progressPercent}%</div>
          <div className="text-xs font-urdu text-slate-500 font-bold">نصاب کی پیشرفت</div>
        </div>
      </div>

      {/* Visual Progress Bar per Topic */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-xl font-bold font-urdu text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-600" />
            <span>جماعت {currentClass} کے اسباق کی پیشرفت (Topic Breakdown)</span>
          </h3>
          <span className="text-xs font-bold font-num text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            {completedCount} / {topics.length} Completed
          </span>
        </div>

        <div className="space-y-4 pt-2">
          {topics.map((top, idx) => {
            const isCompleted = student.completedTopics.includes(top.id);
            const topicPercent = isCompleted ? 100 : Math.min(60, (idx + 1) * 10);

            return (
              <div key={top.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold font-urdu">
                  <span className="text-slate-800">{top.titleUrdu}</span>
                  <span className="font-num text-slate-500">{topicPercent}%</span>
                </div>
                <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${
                      isCompleted ? 'bg-emerald-500' : 'bg-indigo-500'
                    }`}
                    style={{ width: `${topicPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Earned Badges Showcase */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-4">
        <h3 className="text-xl font-bold font-urdu text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
          <Award className="w-5 h-5 text-amber-500" />
          <span>حاصل کردہ میڈل اور بیجز (Earned Badges)</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {student.levelBadges.map((badge) => (
            <div
              key={badge.id}
              className="bg-amber-50/60 p-4 rounded-2xl border border-amber-200 flex items-center gap-3"
            >
              <div className="text-3xl shrink-0 p-2 bg-amber-100 rounded-2xl shadow-xs border border-amber-300">
                {badge.icon}
              </div>
              <div className="space-y-0.5">
                <div className="text-sm font-bold font-urdu text-amber-950">{badge.titleUrdu}</div>
                <div className="text-[10px] font-urdu text-amber-800">{badge.descriptionUrdu}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
