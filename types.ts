
export enum View {
  DASHBOARD = 'dashboard',
  LESSONS = 'lessons',
  SOLVER = 'solver',
  QUIZ = 'quiz',
  PROFILE = 'profile',
  FORMULAS = 'formulas'
}

export type Difficulty = 'Mudah' | 'Sedang' | 'Sulit' | 'Kompetisi' | 'Olimpiade';

export type GradeLevel = 'SD' | 'SMP' | 'SMA' | 'S1' | 'S2' | 'S3';

export type LearningMode = 'Biasa' | 'Pro' | 'Flash';

export interface LessonSection {
  title: string;
  type: 'text' | 'visual' | 'example' | 'steps' | 'formula-box';
  content: string | string[];
  subtext?: string;
  mode?: LearningMode; // New: restrict sections by mode
}

export interface Lesson {
  id: string;
  title: string;
  category: string;
  description: string;
  sections: LessonSection[];
  grade: GradeLevel;
  icon: string;
  difficulty: Difficulty;
}

export interface Formula {
  id: string;
  title: string;
  category: string;
  grade: GradeLevel;
  difficulty: Difficulty;
  standardFormula: string;
  fastMethod?: string;
  example: string;
  description: string;
  visualDiagram?: 'circle' | 'triangle' | 'square' | 'vector' | 'graph';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  image?: string;
}
