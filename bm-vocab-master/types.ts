export interface VocabItem {
  id: number;
  bm: string;
  zh: string;
}

export type AppMode = 'learn' | 'mcq' | 'fill' | 'match' | 'flashcards' | 'scramble' | 'hangman' | 'gemini';

export interface QuestionMCQ {
  id: number;
  bm: string;
  answer: string;
  options: string[];
}

export interface QuestionFill {
  id: number;
  bm: string;
  answer: string;
}

export interface MatchPair {
  id: number;
  content: string;
  type: 'bm' | 'zh';
  pairId: number;
}