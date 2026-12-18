
export interface Question {
  id: number;
  difficulty_label: string; // "Elementary", "Pre-Intermediate", "Intermediate", "Upper-Intermediate", "Advanced"
  question: string;
  options: string[];
  answer: string;
  explanation?: string; // Optional explanation in Arabic
  topic?: string; // Optional lesson/topic label
}

export interface TestInfo {
  id: string;
  title: string;
  description?: string;
  category?: 'lesson' | 'model';
  questions: Question[];
}

export type QuizMode = 'exam' | 'study';

export interface QuizSettings {
  mode: QuizMode;
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
  questionLimit?: number;
}

export interface SavedTestProgress {
  bestPercentage: number;
  lastPercentage: number;
  attempts: number;
  lastCompletedAt: string;
}

export interface LevelInfo {
  id: number;
  title: string;
  desc: string;
  tests: TestInfo[];
}

export type TestState = 'WELCOME' | 'TEST_SELECTION' | 'QUIZ' | 'RESULTS';

export interface TestResult {
  score: number;
  total: number;
  percentage: number;
  grade: string;
  userAnswers: Record<number, string>;
}
