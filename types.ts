export enum ModuleType {
  POLITICS = 'politics',
  COMMON = 'common',
  SPEECH = 'speech',
  QUANTITY = 'quantity',
  LOGIC = 'logic',
  DATA = 'data'
}

export interface KnowledgePoint {
  id: string;
  title: string;
  content: string;
  exampleQuestion: string;
  exampleAnswer: string;
  exampleAnalysis: string;
  commonMistakes: string[];
  practiceLink?: string;
}

export interface ModuleData {
  id: ModuleType;
  name: string;
  desc: string;
  iconName: string;
  examData: string;
  topics: {
    title: string;
    points: KnowledgePoint[];
  }[];
}

export interface QuizQuestion {
  id: number;
  moduleId: ModuleType;
  stem: string; // Question text
  options: string[];
  correctIndex: number;
  analysis: string;
}

export interface Course {
  id: string;
  name: string;
  price: number;
  desc: string;
  tags: string[];
  link: string;
  recommendedFor: ModuleType[];
}

export interface LearningDay {
  day: number;
  moduleName: string;
  task: string;
}