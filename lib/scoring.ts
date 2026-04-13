import { DIFFICULTY_CONFIG, STREAK_MULTIPLIERS, TIME_MULTIPLIERS, COMPLETION_BONUS } from './constants';
import { Difficulty, Question } from '@/types';

export interface ScoreResult {
  points: number;
  timeMultiplier: number;
  streakMultiplier: number;
  totalMultiplier: number;
  newStreak: number;
}

export function calculateScore(
  question: Question,
  timeUsed: number,
  currentStreak: number
): ScoreResult {
  const basePoints = DIFFICULTY_CONFIG[question.difficulty].basePoints;

  // Calculate time multiplier
  const timeRatio = timeUsed / question.timeLimit;
  let timeMultiplier = 1;
  for (const { threshold, multiplier } of TIME_MULTIPLIERS) {
    if (timeRatio <= threshold) {
      timeMultiplier = multiplier;
      break;
    }
  }

  // Calculate streak multiplier
  let streakMultiplier = 1;
  for (const { threshold, multiplier } of STREAK_MULTIPLIERS) {
    if (currentStreak + 1 >= threshold) {
      streakMultiplier = multiplier;
      break;
    }
  }

  const totalMultiplier = timeMultiplier * streakMultiplier;
  const points = Math.round(basePoints * totalMultiplier);

  return {
    points,
    timeMultiplier,
    streakMultiplier,
    totalMultiplier,
    newStreak: currentStreak + 1,
  };
}

export function calculateTimeBonus(remainingTime: number, timeLimit: number): number {
  const ratio = remainingTime / timeLimit;
  if (ratio > 0.75) return 50;
  if (ratio > 0.5) return 25;
  if (ratio > 0.25) return 10;
  return 0;
}

export function getCompletionBonus(questionsCount: number): number {
  return COMPLETION_BONUS * (questionsCount / 10);
}

export function calculateFinalScore(
  correctAnswers: number,
  totalQuestions: number,
  baseScore: number,
  timeBonus: number,
  completionBonus: number
): number {
  const accuracy = correctAnswers / totalQuestions;
  const accuracyMultiplier = 0.5 + accuracy; // 0.5 to 1.5 based on accuracy
  return Math.round((baseScore + timeBonus + completionBonus) * accuracyMultiplier);
}
