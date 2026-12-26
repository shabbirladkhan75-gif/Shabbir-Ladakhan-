/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Badge, ClassLevel, MainTab, QuizRecord, StudentProfile, TopicItem } from './types';
import { INITIAL_BADGES, CURRICULUM_DATA } from './data/curriculumData';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { HomeView } from './components/HomeView';
import { ClassesView } from './components/ClassesView';
import { LessonView } from './components/LessonView';
import { PracticeView } from './components/PracticeView';
import { QuizEngine } from './components/QuizEngine';
import { MentalMathsView } from './components/MentalMathsView';
import { MathGamesView } from './components/MathGamesView';
import { WorksheetGeneratorView } from './components/WorksheetGeneratorView';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherDashboard } from './components/TeacherDashboard';
import { CertificateModal } from './components/CertificateModal';

const DEFAULT_STUDENT: StudentProfile = {
  id: 'st-default-1',
  name: 'محمد سلمان',
  classLevel: 1,
  totalStars: 25,
  streakDays: 4,
  completedTopics: ['c1-1', 'c1-2', 'c1-6'],
  levelBadges: INITIAL_BADGES.slice(0, 3),
  quizHistory: [],
  lastActiveDate: new Date().toISOString()
};

export default function App() {
  const [currentClass, setCurrentClass] = useState<ClassLevel>(1);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(false);

  // Student Persistence State
  const [studentsList, setStudentsList] = useState<StudentProfile[]>(() => {
    try {
      const saved = localStorage.getItem('uhps_students');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return [DEFAULT_STUDENT];
  });

  const [activeStudentId, setActiveStudentId] = useState<string>(DEFAULT_STUDENT.id);
  const activeStudent = studentsList.find((s) => s.id === activeStudentId) || studentsList[0] || DEFAULT_STUDENT;

  const [selectedTopic, setSelectedTopic] = useState<TopicItem | undefined>(undefined);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);

  // Save to localStorage whenever students list changes
  useEffect(() => {
    try {
      localStorage.setItem('uhps_students', JSON.stringify(studentsList));
    } catch {
      // Ignore
    }
  }, [studentsList]);

  // Handle adding stars to active student
  const handleAddStars = (stars: number) => {
    setStudentsList((prevList) =>
      prevList.map((st) => {
        if (st.id === activeStudent.id) {
          return { ...st, totalStars: st.totalStars + stars };
        }
        return st;
      })
    );
  };

  // Handle adding new student from teacher view
  const handleAddStudent = (name: string, classLevel: ClassLevel) => {
    const newSt: StudentProfile = {
      id: `st-${Date.now()}`,
      name,
      classLevel,
      totalStars: 0,
      streakDays: 1,
      completedTopics: [],
      levelBadges: [INITIAL_BADGES[0]],
      quizHistory: [],
      lastActiveDate: new Date().toISOString()
    };
    setStudentsList((prev) => [...prev, newSt]);
    setActiveStudentId(newSt.id);
    setCurrentClass(classLevel);
  };

  // Handle quiz record completion
  const handleQuizComplete = (record: QuizRecord) => {
    handleAddStars(record.starsEarned);
    if (record.badgeAwarded) {
      setStudentsList((prevList) =>
        prevList.map((st) => {
          if (st.id === activeStudent.id) {
            const hasBadge = st.levelBadges.some((b) => b.id === record.badgeAwarded?.id);
            return {
              ...st,
              quizHistory: [record, ...st.quizHistory],
              levelBadges: hasBadge ? st.levelBadges : [...st.levelBadges, record.badgeAwarded!]
            };
          }
          return st;
        })
      );
    }
  };

  const handleNavigateToTopic = (topic: TopicItem, mode: 'lesson' | 'practice') => {
    setSelectedTopic(topic);
    setCurrentClass(topic.classLevel);
    setActiveTab(mode === 'lesson' ? 'lessons' : 'practice');
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col dir-rtl">
      {/* Top Header */}
      <Header
        currentClass={currentClass}
        onClassSelect={(cls) => {
          setCurrentClass(cls);
          setSelectedTopic(CURRICULUM_DATA[cls][0]);
        }}
        student={activeStudent}
        isTeacherMode={isTeacherMode}
        onToggleTeacherMode={() => {
          setIsTeacherMode(!isTeacherMode);
          if (!isTeacherMode) setActiveTab('teacher');
        }}
        onOpenProfileModal={() => setActiveTab('progress')}
      />

      {/* Main Navigation Menu */}
      <Navigation
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          if (tab === 'teacher') setIsTeacherMode(true);
        }}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === 'home' && (
          <HomeView
            student={activeStudent}
            currentClass={currentClass}
            onSelectClass={(cls) => {
              setCurrentClass(cls);
              setSelectedTopic(CURRICULUM_DATA[cls][0]);
            }}
            onNavigate={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'classes' && (
          <ClassesView
            currentClass={currentClass}
            onSelectClass={(cls) => setCurrentClass(cls)}
            onNavigateToTopic={handleNavigateToTopic}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonView
            currentClass={currentClass}
            selectedTopic={selectedTopic}
            onSelectTopic={(top) => setSelectedTopic(top)}
            onStartPractice={(top) => {
              setSelectedTopic(top);
              setActiveTab('practice');
            }}
            onAddStars={handleAddStars}
          />
        )}

        {activeTab === 'practice' && (
          <PracticeView
            currentClass={currentClass}
            selectedTopic={selectedTopic}
            onAddStars={handleAddStars}
          />
        )}

        {activeTab === 'quiz' && (
          <QuizEngine
            currentClass={currentClass}
            selectedTopic={selectedTopic}
            onQuizComplete={handleQuizComplete}
          />
        )}

        {activeTab === 'mentalMaths' && (
          <MentalMathsView
            currentClass={currentClass}
            onAddStars={handleAddStars}
          />
        )}

        {activeTab === 'games' && (
          <MathGamesView
            currentClass={currentClass}
            onAddStars={handleAddStars}
          />
        )}

        {activeTab === 'worksheets' && (
          <WorksheetGeneratorView currentClass={currentClass} />
        )}

        {(activeTab === 'achievements' || activeTab === 'progress') && (
          <StudentDashboard
            student={activeStudent}
            currentClass={currentClass}
            onOpenCertificate={() => setShowCertificate(true)}
          />
        )}

        {activeTab === 'teacher' && (
          <TeacherDashboard
            studentsList={studentsList}
            onAddStudent={handleAddStudent}
            onSelectStudent={(st) => {
              setActiveStudentId(st.id);
              setCurrentClass(st.classLevel);
              setActiveTab('progress');
            }}
            onNavigateToWorksheet={() => setActiveTab('worksheets')}
          />
        )}
      </main>

      {/* Printable Certificate Modal */}
      {showCertificate && (
        <CertificateModal
          student={activeStudent}
          onClose={() => setShowCertificate(false)}
        />
      )}

      {/* Footer */}
      <footer className="bg-indigo-950 text-indigo-300 py-6 border-t border-indigo-900 text-center text-xs font-urdu no-print">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <div className="font-bold text-amber-400 font-num">
            UHPS LAKSHMESHWAR • Universal Higher Primary School Lakshmeshwar
          </div>
          <div>ریاضی تعلیمی ویب پورٹل - جماعت 1 تا 7 (Mathematics Learning Web App)</div>
        </div>
      </footer>
    </div>
  );
}
