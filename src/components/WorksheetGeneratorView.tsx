import React, { useState } from 'react';
import { ClassLevel, DifficultyLevel, TopicItem, WorksheetConfig, WorksheetQuestion } from '../types';
import { CURRICULUM_DATA } from '../data/curriculumData';
import { generateQuestionBatch } from '../utils/questionGenerator';
import { FileText, Printer, CheckSquare, Settings2, School, Download, Sparkles } from 'lucide-react';

interface WorksheetGeneratorProps {
  currentClass: ClassLevel;
}

export const WorksheetGeneratorView: React.FC<WorksheetGeneratorProps> = ({ currentClass }) => {
  const [classLevel, setClassLevel] = useState<ClassLevel>(currentClass);
  const topics = CURRICULUM_DATA[classLevel] || [];
  const [selectedTopic, setSelectedTopic] = useState<TopicItem>(topics[0]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('BASIC');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [includeAnswerKey, setIncludeAnswerKey] = useState<boolean>(true);
  const [isBlackAndWhite, setIsBlackAndWhite] = useState<boolean>(false);

  const [generatedQuestions, setGeneratedQuestions] = useState<WorksheetQuestion[]>([]);
  const [isGenerated, setIsGenerated] = useState<boolean>(false);

  const handleGenerateWorksheet = () => {
    const rawQuestions = generateQuestionBatch(classLevel, selectedTopic.id, questionCount, difficulty);

    const formatted: WorksheetQuestion[] = rawQuestions.map((q, idx) => ({
      id: q.id,
      questionNumber: idx + 1,
      questionText: q.questionTextUrdu,
      options: q.optionsUrdu,
      answerText: q.correctAnswer,
      spaceForWorking: 60
    }));

    setGeneratedQuestions(formatted);
    setIsGenerated(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Controls Card - Hidden during print */}
      <div className="no-print bg-white rounded-3xl border border-slate-200 shadow-md p-6 sm:p-8 space-y-6">
        <div className="bg-gradient-to-r from-cyan-600 via-teal-600 to-indigo-700 text-white p-6 rounded-2xl shadow-sm space-y-2">
          <div className="inline-flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full text-xs font-bold font-num text-cyan-100">
            <School className="w-4 h-4" />
            <span>UHPS LAKSHMESHWAR • WORKSHEET GENERATOR</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black font-urdu">
            A4 ورک شیٹ اور ٹیسٹ پیپر جنریٹر
          </h2>
          <p className="text-xs sm:text-sm text-cyan-100 font-urdu leading-relaxed">
            جماعت 1 تا 7 کے لیے تخصیص کردہ ریاضی ورک شیٹس اور ٹیسٹ پیپر مع جوابات تیار کریں۔
          </p>
        </div>

        {/* Configurations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Class Select */}
          <div className="space-y-1">
            <label className="text-xs font-bold font-urdu text-slate-700">جماعت (Class):</label>
            <select
              value={classLevel}
              onChange={(e) => {
                const cls = Number(e.target.value) as ClassLevel;
                setClassLevel(cls);
                const newTopics = CURRICULUM_DATA[cls];
                if (newTopics && newTopics.length > 0) {
                  setSelectedTopic(newTopics[0]);
                }
              }}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-2.5 font-num font-bold text-sm text-slate-800"
            >
              {[1, 2, 3, 4, 5, 6, 7].map((cls) => (
                <option key={cls} value={cls}>Class {cls}</option>
              ))}
            </select>
          </div>

          {/* Topic Select */}
          <div className="space-y-1">
            <label className="text-xs font-bold font-urdu text-slate-700">عنوان (Topic):</label>
            <select
              value={selectedTopic?.id}
              onChange={(e) => {
                const top = topics.find((t) => t.id === e.target.value);
                if (top) setSelectedTopic(top);
              }}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-2.5 font-urdu font-bold text-xs text-slate-800"
            >
              {topics.map((t) => (
                <option key={t.id} value={t.id}>{t.titleUrdu}</option>
              ))}
            </select>
          </div>

          {/* Difficulty */}
          <div className="space-y-1">
            <label className="text-xs font-bold font-urdu text-slate-700">سطح (Difficulty):</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as DifficultyLevel)}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-2.5 font-urdu font-bold text-xs text-slate-800"
            >
              <option value="BASIC">🌱 ابتدائی (Basic)</option>
              <option value="INTERMEDIATE">🌿 درمیانی (Intermediate)</option>
              <option value="ADVANCED">🚀 اعلیٰ (Advanced)</option>
            </select>
          </div>

          {/* Question Count */}
          <div className="space-y-1">
            <label className="text-xs font-bold font-urdu text-slate-700">سوالات کی تعداد:</label>
            <select
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full bg-slate-50 border-2 border-slate-200 rounded-xl p-2.5 font-num font-bold text-sm text-slate-800"
            >
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={15}>15 Questions</option>
              <option value={20}>20 Questions</option>
            </select>
          </div>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-6 pt-2 border-t border-slate-100">
          <label className="flex items-center gap-2 cursor-pointer font-urdu text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={includeAnswerKey}
              onChange={(e) => setIncludeAnswerKey(e.target.checked)}
              className="w-4 h-4 text-cyan-600 rounded"
            />
            <span>جوابات کا صفحہ (Answer Key) شامل کریں</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer font-urdu text-xs font-bold text-slate-700">
            <input
              type="checkbox"
              checked={isBlackAndWhite}
              onChange={(e) => setIsBlackAndWhite(e.target.checked)}
              className="w-4 h-4 text-cyan-600 rounded"
            />
            <span>پرنٹر فرینڈلی بلیک اینڈ وائٹ (High Contrast B&W)</span>
          </label>
        </div>

        {/* Generate Button */}
        <div className="pt-2 flex justify-center">
          <button
            onClick={handleGenerateWorksheet}
            className="bg-cyan-700 hover:bg-cyan-800 text-white font-black font-urdu px-8 py-3 rounded-2xl shadow-lg transition flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-5 h-5 text-amber-300" />
            <span>ورک شیٹ تیار کریں (Generate Worksheet)</span>
          </button>
        </div>
      </div>

      {/* Generated Printable A4 Paper Layout */}
      {isGenerated && generatedQuestions.length > 0 && (
        <div className="space-y-4">
          <div className="no-print flex items-center justify-between bg-slate-100 p-4 rounded-2xl border border-slate-200">
            <div className="text-xs font-bold font-urdu text-slate-700">
              ورک شیٹ تیار ہو چکی ہے۔ براہ کرم "پرنٹ کریں" بٹن دبائیں۔
            </div>
            <button
              onClick={handlePrint}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold font-urdu px-6 py-2.5 rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>پرنٹ / PDF سیو کریں</span>
            </button>
          </div>

          {/* Printable Worksheet Body */}
          <div
            className={`printable-worksheet bg-white rounded-xl shadow-lg p-8 sm:p-12 space-y-6 border border-slate-300 ${
              isBlackAndWhite ? 'text-black bg-white' : ''
            }`}
          >
            {/* Header / Letterhead */}
            <div className="border-b-2 border-slate-900 pb-4 text-center space-y-1">
              <div className="text-xl font-black font-num tracking-wide">
                UHPS LAKSHMESHWAR
              </div>
              <div className="text-lg font-bold font-urdu">
                یونیورسل ہائر پرائمری اسکول لکشمیشور - ریاضی ورک شیٹ
              </div>
              <div className="flex items-center justify-between text-xs font-bold font-num pt-3">
                <div>Class: <span className="font-bold">{classLevel}</span></div>
                <div>Topic: <span className="font-urdu">{selectedTopic?.titleUrdu}</span></div>
                <div>Difficulty: <span className="font-num">{difficulty}</span></div>
              </div>
            </div>

            {/* Student Info Lines */}
            <div className="grid grid-cols-3 gap-4 text-xs font-bold font-urdu border-b border-slate-300 pb-3">
              <div>نام طالب علم (Name): _______________________</div>
              <div>رول نمبر (Roll No): ________</div>
              <div>تاریخ (Date): ____________</div>
            </div>

            {/* Questions List */}
            <div className="space-y-6 pt-2">
              {generatedQuestions.map((q) => (
                <div key={q.id} className="space-y-2 border-b border-slate-200 pb-4">
                  <div className="flex items-start gap-2 text-sm font-bold font-urdu">
                    <span className="font-num">{q.questionNumber}.</span>
                    <span>{q.questionText}</span>
                  </div>

                  {q.options && q.options.length > 0 && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 font-num text-xs">
                      {q.options.map((opt, optIdx) => (
                        <div key={optIdx} className="border border-slate-300 p-1.5 rounded text-center">
                          ({optIdx + 1}) {opt}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Space for working */}
                  <div className="h-12 border-b border-dashed border-slate-300/60 mt-2" />
                </div>
              ))}
            </div>

            {/* Answer Key Page if enabled */}
            {includeAnswerKey && (
              <div className="pt-12 border-t-4 border-slate-900 space-y-4 page-break-before">
                <div className="text-center font-bold text-base font-urdu border-b border-slate-900 pb-2">
                  جوابات کی چابی (ANSWER KEY) - UHPS LAKSHMESHWAR
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 font-num text-xs font-bold">
                  {generatedQuestions.map((q) => (
                    <div key={q.id} className="bg-slate-50 border p-2 rounded text-center">
                      Q{q.questionNumber}: <span className="text-emerald-700">{q.answerText}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
