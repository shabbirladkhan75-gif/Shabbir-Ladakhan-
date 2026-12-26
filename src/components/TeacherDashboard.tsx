import React, { useState } from 'react';
import { ClassLevel, StudentProfile } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import {
  Users,
  GraduationCap,
  Plus,
  BarChart2,
  FileText,
  Search,
  CheckCircle2,
  AlertTriangle,
  School,
  Award
} from 'lucide-react';

interface TeacherDashboardProps {
  studentsList: StudentProfile[];
  onAddStudent: (name: string, classLevel: ClassLevel) => void;
  onSelectStudent: (student: StudentProfile) => void;
  onNavigateToWorksheet: () => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  studentsList,
  onAddStudent,
  onSelectStudent,
  onNavigateToWorksheet
}) => {
  const [selectedClassFilter, setSelectedClassFilter] = useState<ClassLevel>(1);
  const [newStudentName, setNewStudentName] = useState<string>('');
  const [newStudentClass, setNewStudentClass] = useState<ClassLevel>(1);
  const [showAddModal, setShowAddModal] = useState<boolean>(false);

  const filteredStudents = studentsList.filter((s) => s.classLevel === selectedClassFilter);
  const classTopics = CURRICULUM_DATA[selectedClassFilter] || [];

  const handleCreateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudentName.trim()) return;
    onAddStudent(newStudentName.trim(), newStudentClass);
    setNewStudentName('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Teacher Banner */}
      <div className="bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-lg border-b-4 border-amber-400">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <div className="inline-flex items-center gap-2 bg-purple-800/80 text-amber-300 px-3 py-1 rounded-full text-xs font-bold font-num">
              <School className="w-4 h-4" />
              <span>UHPS LAKSHMESHWAR • TEACHER DASHBOARD</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-urdu">
              اساتذہ ڈیش بورڈ (Teacher Control Panel)
            </h2>
            <p className="text-xs sm:text-sm text-purple-200 font-urdu">
              طلبا کی کارکردگی کی نگرانی، ٹیسٹ پیپر اور ورک شیٹ جنریٹ کرنے کا مرکز۔
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setShowAddModal(true)}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold font-urdu px-5 py-2.5 rounded-2xl shadow-md transition flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              <span>نیا طالب علم شامل کریں</span>
            </button>

            <button
              onClick={onNavigateToWorksheet}
              className="bg-amber-400 hover:bg-amber-500 text-indigo-950 font-black font-urdu px-5 py-2.5 rounded-2xl shadow-md transition flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-5 h-5" />
              <span>ورک شیٹ بنائیں</span>
            </button>
          </div>
        </div>
      </div>

      {/* Class Selector Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-4 overflow-x-auto">
        <div className="flex items-center gap-2 shrink-0 font-urdu font-bold text-sm text-slate-800">
          <GraduationCap className="w-5 h-5 text-indigo-600" />
          <span>جماعت منتخب کریں:</span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {([1, 2, 3, 4, 5, 6, 7] as ClassLevel[]).map((cls) => (
            <button
              key={cls}
              onClick={() => setSelectedClassFilter(cls)}
              className={`px-4 py-2 rounded-xl font-num font-bold text-xs transition cursor-pointer shrink-0 border ${
                selectedClassFilter === cls
                  ? 'bg-purple-900 text-amber-300 border-purple-950 font-black shadow-xs'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
              }`}
            >
              Class {cls}
            </button>
          ))}
        </div>
      </div>

      {/* Class Analytics Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-xs font-bold font-urdu text-slate-500">جماعت {selectedClassFilter} میں کل طلبا</div>
          <div className="text-3xl font-black font-num text-purple-900">{filteredStudents.length}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-xs font-bold font-urdu text-slate-500">جماعت کے کل عنوانات</div>
          <div className="text-3xl font-black font-num text-indigo-900">{classTopics.length}</div>
        </div>

        <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-1">
          <div className="text-xs font-bold font-urdu text-slate-500">اوسط کوئز اسکور</div>
          <div className="text-3xl font-black font-num text-emerald-600">85%</div>
        </div>
      </div>

      {/* Student Progress List */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 className="text-xl font-bold font-urdu text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-purple-700" />
            <span>جماعت {selectedClassFilter} کے طلبا کی فہرست ({filteredStudents.length})</span>
          </h3>
        </div>

        {filteredStudents.length === 0 ? (
          <div className="text-center py-10 text-slate-400 font-urdu text-sm space-y-2">
            <div>اس جماعت میں فی الحال کوئی طالب علم نہیں ہے۔</div>
            <button
              onClick={() => setShowAddModal(true)}
              className="text-xs font-bold text-indigo-600 underline font-urdu"
            >
              + نیا طالب علم شامل کریں
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredStudents.map((st) => (
              <div
                key={st.id}
                className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-3 flex flex-col justify-between hover:border-purple-300 transition"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold font-urdu text-slate-900">{st.name}</h4>
                    <div className="text-[10px] text-slate-500 font-num">Class {st.classLevel}</div>
                  </div>
                  <div className="text-xs font-bold font-num bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg border border-amber-300">
                    ⭐ {st.totalStars} Stars
                  </div>
                </div>

                <div className="space-y-1 text-xs font-urdu text-slate-600">
                  <div>مکمل شدہ عنوانات: <span className="font-num font-bold text-slate-900">{st.completedTopics.length} / {classTopics.length}</span></div>
                  <div>حاصل کردہ بیجز: <span className="font-num font-bold text-slate-900">{st.levelBadges.length}</span></div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex justify-end">
                  <button
                    onClick={() => onSelectStudent(st)}
                    className="bg-indigo-900 hover:bg-indigo-950 text-white font-bold font-urdu text-xs py-2 px-4 rounded-xl transition cursor-pointer"
                  >
                    تفصیلی رپورٹ دیکھیں
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl space-y-4 animate-fadeIn">
            <h3 className="text-xl font-bold font-urdu text-slate-900">
              نیا طالب علم شامل کریں (Add Student)
            </h3>

            <form onSubmit={handleCreateStudent} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold font-urdu text-slate-700">طالب علم کا نام:</label>
                <input
                  type="text"
                  required
                  value={newStudentName}
                  onChange={(e) => setNewStudentName(e.target.value)}
                  placeholder="مثال: محمد سلمان"
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-3 font-urdu text-sm font-bold focus:outline-none focus:border-purple-600"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold font-urdu text-slate-700">جماعت (Class):</label>
                <select
                  value={newStudentClass}
                  onChange={(e) => setNewStudentClass(Number(e.target.value) as ClassLevel)}
                  className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-3 font-num font-bold text-sm"
                >
                  {[1, 2, 3, 4, 5, 6, 7].map((cls) => (
                    <option key={cls} value={cls}>Class {cls}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-bold font-urdu text-slate-600 hover:bg-slate-100 rounded-xl transition cursor-pointer"
                >
                  منسوخ کریں
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold font-urdu px-5 py-2 rounded-xl shadow-md transition cursor-pointer"
                >
                  شامل کریں
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
