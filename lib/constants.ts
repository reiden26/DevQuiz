import { Category, CategoryInfo, Difficulty } from '@/types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    icon: 'javascript',
    color: '#f7df1e',
    questionCount: 35,
    avgDifficulty: 'medium',
  },
  {
    id: 'python',
    name: 'Python',
    icon: 'python',
    color: '#3776ab',
    questionCount: 35,
    avgDifficulty: 'medium',
  },
  {
    id: 'sql',
    name: 'SQL',
    icon: 'database',
    color: '#f97316',
    questionCount: 35,
    avgDifficulty: 'medium',
  },
  {
    id: 'git',
    name: 'Git',
    icon: 'git-branch',
    color: '#f05032',
    questionCount: 35,
    avgDifficulty: 'medium',
  },
  {
    id: 'docker',
    name: 'Docker',
    icon: 'container',
    color: '#2496ed',
    questionCount: 35,
    avgDifficulty: 'hard',
  },
  {
    id: 'algorithms',
    name: 'Algoritmos',
    icon: 'cpu',
    color: '#22c55e',
    questionCount: 35,
    avgDifficulty: 'hard',
  },
];

export const DIFFICULTIES = {
  beginner: {
    label: 'Principiante',
    color: 'green',
    timeLimit: 45,
    basePoints: 50,
    description: 'Conceptos básicos, sintaxis fundamental',
    borderColor: 'border-green-500',
    bgColor: 'bg-green-500',
    textColor: 'text-green-500',
  },
  easy: {
    label: 'Fácil',
    color: 'blue',
    timeLimit: 30,
    basePoints: 100,
    description: 'Uso cotidiano, preguntas frecuentes en entrevistas junior',
    borderColor: 'border-blue-500',
    bgColor: 'bg-blue-500',
    textColor: 'text-blue-500',
  },
  medium: {
    label: 'Intermedio',
    color: 'yellow',
    timeLimit: 20,
    basePoints: 200,
    description: 'Conceptos intermedios, patrones comunes',
    borderColor: 'border-yellow-500',
    bgColor: 'bg-yellow-500',
    textColor: 'text-yellow-500',
  },
  hard: {
    label: 'Difícil',
    color: 'orange',
    timeLimit: 15,
    basePoints: 300,
    description: 'Casos edge, optimización, preguntas senior',
    borderColor: 'border-orange-500',
    bgColor: 'bg-orange-500',
    textColor: 'text-orange-500',
  },
  expert: {
    label: 'Experto',
    color: 'red',
    timeLimit: 10,
    basePoints: 500,
    description: 'Internals del lenguaje, casos extremos, arquitectura',
    borderColor: 'border-red-500',
    bgColor: 'bg-red-500',
    textColor: 'text-red-500',
  },
} as const;

export type DifficultyKey = keyof typeof DIFFICULTIES;

export const DIFFICULTY_CONFIG: Record<
  Difficulty,
  { basePoints: number; timeLimit: number; label: string; color: string }
> = {
  beginner: {
    basePoints: 50,
    timeLimit: 45,
    label: 'Principiante',
    color: '#22c55e',
  },
  easy: {
    basePoints: 100,
    timeLimit: 30,
    label: 'Fácil',
    color: '#3b82f6',
  },
  medium: {
    basePoints: 200,
    timeLimit: 20,
    label: 'Medio',
    color: '#eab308',
  },
  hard: {
    basePoints: 300,
    timeLimit: 15,
    label: 'Difícil',
    color: '#f97316',
  },
  expert: {
    basePoints: 500,
    timeLimit: 10,
    label: 'Experto',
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
  S: {
    label: 'S',
    minAccuracy: 95,
    color: 'text-purple-500',
    bg: 'bg-purple-100 dark:bg-purple-900',
  },
  A: {
    label: 'A',
    minAccuracy: 85,
    color: 'text-green-500',
    bg: 'bg-green-100 dark:bg-green-900',
  },
  B: {
    label: 'B',
    minAccuracy: 70,
    color: 'text-blue-500',
    bg: 'bg-blue-100 dark:bg-blue-900',
  },
  C: {
    label: 'C',
    minAccuracy: 50,
    color: 'text-yellow-500',
    bg: 'bg-yellow-100 dark:bg-yellow-900',
  },
  D: {
    label: 'D',
    minAccuracy: 0,
    color: 'text-red-500',
    bg: 'bg-red-100 dark:bg-red-900',
  },
};

export const QUESTION_COUNTS = [5, 10, 15, 20] as const;
