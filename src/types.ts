export type ClassLevel = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type DifficultyLevel = 'BASIC' | 'INTERMEDIATE' | 'ADVANCED';

export type QuestionType = 'mcq' | 'input' | 'trueFalse' | 'match' | 'wordProblem';

export type VisualType = 
  | 'blocks' 
  | 'shapes' 
  | 'fraction' 
  | 'placeValue' 
  | 'money' 
  | 'clock' 
  | 'angle' 
  | 'numberLine' 
  | 'algebra' 
  | 'grid' 
  | 'balance';

export interface TopicItem {
  id: string;
  titleUrdu: string;
  titleEnglish: string;
  descriptionUrdu: string;
  classLevel: ClassLevel;
  subtopics: string[];
  icon: string;
  visualType: VisualType;
  basicFormulaUrdu?: string;
}

export interface Question {
  id: string;
  topicId: string;
  classLevel: ClassLevel;
  difficulty: DifficultyLevel;
  questionType: QuestionType;
  questionTextUrdu: string;
  questionTextEnglish?: string;
  optionsUrdu?: string[];
  correctAnswer: string;
  explanationUrdu: string;
  hintUrdu?: string;
  visualParams?: {
    type: VisualType;
    num1?: number;
    num2?: number;
    operator?: string;
    shape?: string;
    numerator?: number;
    denominator?: number;
    angleDegrees?: number;
  };
}

export type BadgeTier = 'BRONZE' | 'SILVER' | 'GOLD';

export interface Badge {
  id: string;
  titleUrdu: string;
  titleEnglish: string;
  icon: string;
  tier: BadgeTier;
  descriptionUrdu: string;
  unlockedAt?: string;
  topicId?: string;
  classLevel?: ClassLevel;
}

export interface QuizRecord {
  id: string;
  topicId: string;
  topicTitleUrdu: string;
  classLevel: ClassLevel;
  date: string;
  score: number;
  totalQuestions: number;
  timeSpentSec: number;
  starsEarned: number;
  badgeAwarded?: Badge;
}

export interface StudentProfile {
  id: string;
  name: string;
  classLevel: ClassLevel;
  totalStars: number;
  streakDays: number;
  completedTopics: string[]; // array of topic IDs
  levelBadges: Badge[];
  quizHistory: QuizRecord[];
  lastActiveDate: string;
}

export interface WorksheetConfig {
  schoolName: string;
  classLevel: ClassLevel;
  topicId: string;
  difficulty: DifficultyLevel;
  questionCount: number;
  includeAnswerKey: boolean;
  questionTypes: QuestionType[];
  isBlackAndWhite: boolean;
  titleUrdu: string;
}

export interface WorksheetQuestion {
  id: string;
  questionNumber: number;
  questionText: string;
  options?: string[];
  answerText: string;
  spaceForWorking: number; // lines or height in px
}

export type MainTab = 
  | 'home' 
  | 'classes' 
  | 'lessons' 
  | 'practice' 
  | 'quiz' 
  | 'mentalMaths' 
  | 'games'
  | 'worksheets' 
  | 'achievements' 
  | 'progress' 
  | 'teacher';
