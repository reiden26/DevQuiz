import { useState, useCallback } from 'react';
import {
  saveQuizSession as saveQuizSessionApi,
  getUserSessions,
  getUserCategoryStats,
  getUserGlobalStats,
  getUserActivity,
} from '@/lib/supabase/queries';
import {
  QuizSessionData,
  UserCategoryStats,
  QuizSessionAnswer,
} from '@/types';

interface SaveSessionInput {
  userId: string;
  category: string;
  difficulty: string;
  score: number;
  maxPossibleScore: number;
  correctAnswers: number;
  totalQuestions: number;
  accuracy: number;
  timeTaken: number;
  maxStreak: number;
  answers: QuizSessionAnswer[];
}

export function useQuizSession() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveSession = useCallback(
    async (input: SaveSessionInput) => {
      setIsSaving(true);
      setError(null);

      try {
        const sessionData: Omit<QuizSessionData, 'id' | 'created_at'> = {
          user_id: input.userId,
          category: input.category,
          difficulty: input.difficulty,
          score: input.score,
          max_possible_score: input.maxPossibleScore,
          correct_answers: input.correctAnswers,
          total_questions: input.totalQuestions,
          accuracy: input.accuracy,
          time_taken: input.timeTaken,
          max_streak: input.maxStreak,
          answers: input.answers,
          completed: true,
        };

        const result = await saveQuizSessionApi(sessionData);
        return result as QuizSessionData | null;
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : 'Error saving session';
        setError(errorMessage);
        return null;
      } finally {
        setIsSaving(false);
      }
    },
    []
  );

  const loadUserSessions = useCallback(
    async (userId: string, limit?: number) => {
      try {
        const sessions = await getUserSessions(userId, limit);
        return sessions || [];
      } catch (err) {
        console.error('Error loading sessions:', err);
        return [];
      }
    },
    []
  );

  const loadCategoryStats = useCallback(async (userId: string) => {
    try {
      const stats = await getUserCategoryStats(userId);
      return stats || [];
    } catch (err) {
      console.error('Error loading category stats:', err);
      return [];
    }
  }, []);

  const loadGlobalStats = useCallback(async (userId: string) => {
    try {
      const stats = await getUserGlobalStats(userId);
      return stats;
    } catch (err) {
      console.error('Error loading global stats:', err);
      return null;
    }
  }, []);

  const loadActivity = useCallback(
    async (userId: string, days: number = 30) => {
      try {
        const activity = await getUserActivity(userId, days);
        return activity || [];
      } catch (err) {
        console.error('Error loading activity:', err);
        return [];
      }
    },
    []
  );

  return {
    saveSession,
    loadUserSessions,
    loadCategoryStats,
    loadGlobalStats,
    loadActivity,
    isSaving,
    error,
  };
}
