import type { Language } from './curriculum';

export interface AiSlide {
  title: string;
  bullets: string[];
  keyHighlight: string;
  teacherNote: string;
  visualIdea: string;
}

export interface AiQuizItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface AiMatchPair {
  left: string;
  right: string;
}

export interface AiTrueFalseItem {
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface AiFlashcard {
  front: string;
  back: string;
  hint: string;
}

export interface AiHandoutFillBlank {
  sentence: string;
  answer: string;
}

export interface AiHandout {
  title: string;
  instructions: string;
  warmupQuestions: string[];
  fillInBlanks: AiHandoutFillBlank[];
  matchingLeft: string[];
  matchingRight: string[];
  openTasks: string[];
  exitTicket: string;
  answerKey: string[];
}

export interface AiLessonGames {
  quiz: AiQuizItem[];
  matching: AiMatchPair[];
  trueFalse: AiTrueFalseItem[];
  flashcards: AiFlashcard[];
}

export interface SavedAiProject {
  id: string;
  grade: number;
  subject: string;
  topic: string;
  teacherDescription: string;
  authorName: string;
  pdfFileName: string;
  language: Language;
  summary: string;
  objectives: string[];
  slides: AiSlide[];
  games: AiLessonGames;
  handout: AiHandout;
  createdAt: string;
  updatedAt: string;
  usesCount: number;
}
