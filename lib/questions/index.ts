import { Question, Category } from '@/types';
import { javascriptQuestions } from './javascript';
import { pythonQuestions } from './python';
import { sqlQuestions } from './sql';
import { gitQuestions } from './git';
import { dockerQuestions } from './docker';
import { algorithmsQuestions } from './algorithms';

export const allQuestions: Question[] = [
  ...javascriptQuestions,
  ...pythonQuestions,
  ...sqlQuestions,
  ...gitQuestions,
  ...dockerQuestions,
  ...algorithmsQuestions,
];

export const questionsByCategory: Record<Category, Question[]> = {
  javascript: javascriptQuestions,
  python: pythonQuestions,
  sql: sqlQuestions,
  git: gitQuestions,
  docker: dockerQuestions,
  algorithms: algorithmsQuestions,
};

export function getQuestionsByCategory(category: Category): Question[] {
  return questionsByCategory[category] || [];
}

export function getAllQuestions(): Question[] {
  return allQuestions;
}

export function getQuestionsByDifficulty(category: Category, difficulty?: 'easy' | 'medium' | 'hard'): Question[] {
  const questions = getQuestionsByCategory(category);
  if (!difficulty) return questions;
  return questions.filter((q) => q.difficulty === difficulty);
}
