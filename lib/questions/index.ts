import { Question, Category, Difficulty } from '@/types';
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

export function getQuestionsByDifficulty(
  category: Category,
  difficulty?: Difficulty | 'mixed'
): Question[] {
  const questions = getQuestionsByCategory(category);
  if (!difficulty || difficulty === 'mixed') return questions;
  return questions.filter((q) => q.difficulty === difficulty);
}

export function getQuestionsForQuiz(
  category: Category,
  difficulty: Difficulty | 'mixed',
  count: number
): Question[] {
  const questions = getQuestionsByCategory(category);
  let filteredQuestions: Question[];

  if (difficulty === 'mixed') {
    // Distribución: 30% easy, 40% medium, 30% hard (excluyendo beginner y expert)
    const easy = questions.filter((q) => q.difficulty === 'easy');
    const medium = questions.filter((q) => q.difficulty === 'medium');
    const hard = questions.filter((q) => q.difficulty === 'hard');

    const easyCount = Math.floor(count * 0.3);
    const hardCount = Math.floor(count * 0.3);
    const mediumCount = count - easyCount - hardCount;

    filteredQuestions = [
      ...shuffleArray(easy).slice(0, easyCount),
      ...shuffleArray(medium).slice(0, mediumCount),
      ...shuffleArray(hard).slice(0, hardCount),
    ];
  } else {
    filteredQuestions = questions.filter((q) => q.difficulty === difficulty);
  }

  return shuffleArray(filteredQuestions).slice(0, count);
}

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getQuestionCountByDifficulty(category: Category): Record<Difficulty, number> {
  const questions = getQuestionsByCategory(category);
  return {
    beginner: questions.filter((q) => q.difficulty === 'beginner').length,
    easy: questions.filter((q) => q.difficulty === 'easy').length,
    medium: questions.filter((q) => q.difficulty === 'medium').length,
    hard: questions.filter((q) => q.difficulty === 'hard').length,
    expert: questions.filter((q) => q.difficulty === 'expert').length,
  };
}
