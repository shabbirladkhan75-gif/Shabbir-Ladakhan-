import React from 'react';
import { MainTab } from '../types';
import {
  Home,
  BookOpen,
  GraduationCap,
  Edit3,
  Target,
  Zap,
  Gamepad2,
  FileText,
  Trophy,
  BarChart3,
  Users
} from 'lucide-react';

interface NavigationProps {
  activeTab: MainTab;
  onTabChange: (tab: MainTab) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeTab, onTabChange }) => {
  const navItems: { id: MainTab; labelUrdu: string; icon: React.ReactNode; color: string }[] = [
    { id: 'home', labelUrdu: 'صفحہ اول', icon: <Home className="w-5 h-5" />, color: 'text-indigo-600' },
    { id: 'classes', labelUrdu: 'جماعتیں 1-7', icon: <GraduationCap className="w-5 h-5" />, color: 'text-purple-600' },
    { id: 'lessons', labelUrdu: 'اسباق', icon: <BookOpen className="w-5 h-5" />, color: 'text-blue-600' },
    { id: 'practice', labelUrdu: 'مشق', icon: <Edit3 className="w-5 h-5" />, color: 'text-emerald-600' },
    { id: 'quiz', labelUrdu: 'کوئز', icon: <Target className="w-5 h-5" />, color: 'text-rose-600' },
    { id: 'mentalMaths', labelUrdu: 'ذہنی ریاضی', icon: <Zap className="w-5 h-5" />, color: 'text-amber-500' },
    { id: 'games', labelUrdu: 'ریاضی کھیل', icon: <Gamepad2 className="w-5 h-5" />, color: 'text-teal-600' },
    { id: 'worksheets', labelUrdu: 'ورک شیٹس', icon: <FileText className="w-5 h-5" />, color: 'text-cyan-600' },
    { id: 'achievements', labelUrdu: 'انعامات', icon: <Trophy className="w-5 h-5" />, color: 'text-amber-600' },
    { id: 'progress', labelUrdu: 'پیشرفت', icon: <BarChart3 className="w-5 h-5" />, color: 'text-indigo-600' },
    { id: 'teacher', labelUrdu: 'ٹیچر ڈیش بورڈ', icon: <Users className="w-5 h-5" />, color: 'text-purple-700' }
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs no-print">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-none">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold font-urdu transition shrink-0 border cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-700 shadow-md scale-102 font-black'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200/80'
                }`}
              >
                <span className={isActive ? 'text-white' : item.color}>{item.icon}</span>
                <span>{item.labelUrdu}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
