import React, { useState } from 'react';
import { ClassLevel, MainTab, TopicItem } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Edit3,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';

interface ClassesViewProps {
  currentClass: ClassLevel;
  onSelectClass: (cls: ClassLevel) => void;
  onNavigateToTopic: (topic: TopicItem, mode: 'lesson' | 'practice') => void;
}

export const ClassesView: React.FC<ClassesViewProps> = ({
  currentClass,
  onSelectClass,
  onNavigateToTopic
}) => {
  const [selectedClass, setSelectedClass] = useState<ClassLevel>(currentClass);

  const topics = CURRICULUM_DATA[selectedClass] || [];

  return (
    <div className="space-y-6 pb-12">
      {/* Title & School Header */}
      <div className="bg-indigo-900 text-white p-6 rounded-3xl shadow-lg border-b-4 border-amber-400">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-800 text-amber-300 px-3 py-1 rounded-lg text-xs font-bold font-num mb-2">
              <GraduationCap className="w-4 h-4" />
              <span>CLASSES 1 TO 7 CURRICULUM</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black font-urdu">
              جماعت وار ریاضی نصاب (Class 1 to 7)
            </h2>
            <p className="text-xs sm:text-sm text-indigo-200 font-urdu mt-1">
              ہر جماعت میں بنیادی (Basic)، درمیانی (Intermediate) اور اعلیٰ (Advanced) سطح کے اسباق شامل ہیں۔
            </p>
          </div>

          <div className="flex items-center gap-2 bg-indigo-950/60 p-2 rounded-2xl border border-indigo-700/60 shrink-0">
            {([1, 2, 3, 4, 5, 6, 7] as ClassLevel[]).map((cls) => (
              <button
                key={cls}
                onClick={() => {
                  setSelectedClass(cls);
                  onSelectClass(cls);
                }}
                className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl font-black font-num text-sm transition cursor-pointer flex items-center justify-center ${
                  selectedClass === cls
                    ? 'bg-amber-400 text-indigo-950 shadow-md scale-105'
                    : 'text-indigo-200 hover:bg-indigo-800'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Topics Grid for Selected Class */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold font-urdu text-slate-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <span>جماعت {selectedClass} کے تمام اسباق ({topics.length} اسباق)</span>
          </h3>
          <span className="text-xs font-bold text-slate-500 font-num">
            UHPS LAKSHMESHWAR
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {topics.map((topic, index) => (
            <div
              key={topic.id}
              className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs hover:border-indigo-300 hover:shadow-md transition space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-800 font-black font-num text-xs flex items-center justify-center">
                    {index + 1}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold font-num bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                      🌱 BASIC
                    </span>
                    <span className="text-[10px] font-bold font-num bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                      🌿 INTERMEDIATE
                    </span>
                    <span className="text-[10px] font-bold font-num bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full">
                      🚀 ADVANCED
                    </span>
                  </div>
                </div>

                <h4 className="text-lg font-bold font-urdu text-slate-900">
                  {topic.titleUrdu}
                </h4>

                <p className="text-xs text-slate-600 font-urdu leading-relaxed">
                  {topic.descriptionUrdu}
                </p>

                {/* Subtopics Pills */}
                <div className="pt-1">
                  <div className="text-[11px] font-bold text-slate-400 font-urdu mb-1">ذیلی عنوانات:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {topic.subtopics.map((sub, i) => (
                      <span
                        key={i}
                        className="text-[11px] bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg font-urdu flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-500 shrink-0" />
                        <span>{sub}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Formula if any */}
                {topic.basicFormulaUrdu && (
                  <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200 text-xs text-amber-900 font-urdu font-semibold">
                    💡 اصول / فارمولا: <span className="font-num text-amber-950">{topic.basicFormulaUrdu}</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  onClick={() => onNavigateToTopic(topic, 'lesson')}
                  className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 text-xs font-bold font-urdu py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  <span>سبق پڑھیں</span>
                </button>

                <button
                  onClick={() => onNavigateToTopic(topic, 'practice')}
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold font-urdu py-2.5 px-3 rounded-xl transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>مشق کریں</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
