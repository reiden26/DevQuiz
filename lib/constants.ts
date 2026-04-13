import { Category, CategoryInfo, Difficulty } from '@/types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: 'javascript',
    color: '#f7df1e',
    questionCount: 20,
    avgDifficulty: 'medium',
  },
  {
    id: 'python',
    name: 'Python',
    icon: 'python',
    color: '#3776ab',
    questionCount: 20,
    avgDifficulty: 'medium',
  },
  {
    id: 'sql',
    name: 'SQL',
    icon: 'database',
    color: '#f97316',
    questionCount: 15,
    avgDifficulty: 'medium',
  },
  {
    id: 'git',
    name: 'Git',
    icon: 'git-branch',
    color: '#f05032',
    questionCount: 15,
    avgDifficulty: 'medium',
  },
  {
    id: 'docker',
    name: 'Docker',
    icon: 'container',
    color: '#2496ed',
    questionCount: 15,
    avgDifficulty: 'hard',
  },
  {
    id: 'algorithms',
    name: 'Algoritmos',
    icon: 'cpu',
    color: '#22c55e',
    questionCount: 15,
    avgDifficulty: 'hard',
  },
];

export const DIFFICULTY_CONFIG: Record<Difficulty, { basePoints: number; timeLimit: number; label: string; color: string }> = {
  easy: {
    basePoints: 100,
    timeLimit: 20,
    label: 'Fácil',
    color: '#22c55e',
  },
  medium: {
    basePoints: 200,
    timeLimit: 25,
    label: 'Medio',
    color: '#f59e0b',
  },
  hard: {
    basePoints: 300,
    timeLimit: 30,
    label: 'Difícil',
    color: '#ef4444',
  },
};

export const STREAK_MULTIPLIERS: { threshold: number; multiplier: number }[] = [
  { threshold: 10, multiplier: 2.0 },
  { threshold: 5, multiplier: 1.5 },
  { threshold: 3, multiplier: 1.2 },
];

export const TIME_MULTIPLIERS: { threshold: number; multiplier: number }[] = [
  { threshold: 0.25, multiplier: 2.0 },
  { threshold: 0.5, multiplier: 1.5 },
];

export const COMPLETION_BONUS = 500;

export const PERFORMANCE_BADGES = {
  S: { label: 'S', minAccuracy: 95, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-900' },
  A: { label: 'A', minAccuracy: 85, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900' },
  B: { label: 'B', minAccuracy: 70, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900' },
  C: { label: 'C', minAccuracy: 50, color: 'text-yellow-500', bg: 'bg-yellow-100 dark:bg-yellow-900' },
  D: { label: 'D', minAccuracy: 0, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900' },
};
