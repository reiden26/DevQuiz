'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { User } from '@supabase/supabase-js';

/**
 * @deprecated Use useAuth from '@/hooks/useAuth' instead
 * Este hook se mantiene por compatibilidad. Para nueva funcionalidad,
 * usar useAuth que integra con Zustand authStore.
 */
export function useSupabaseAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signInWithGitHub = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: {
        redirectTo: typeof window !== 'undefined'
          ? `${window.location.origin}/auth/callback`
          : undefined,
      },
    });
  };

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return {
    user,
    isLoading,
    signInWithGitHub,
    signOut,
  };
}

export function useLeaderboard(limit: number = 100) {
  const [scores, setScores] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const { data, error } = await supabase
          .from('scores')
          .select('*')
          .order('score', { ascending: false })
          .limit(limit);

        if (error) throw error;
        setScores(data || []);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboard();
  }, [limit]);

  return { scores, isLoading, error };
}

export function useUserScores(userId: string | undefined) {
  const [scores, setScores] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!userId) return;

    const fetchUserScores = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('scores')
          .select('*')
          .eq('user_id', userId)
          .order('created_at', { ascending: false });

        if (error) throw error;
        setScores(data || []);
      } catch (err) {
        setError(err as Error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserScores();
  }, [userId]);

  return { scores, isLoading, error };
}

export function useSaveScore() {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const saveScore = async (scoreData: {
    user_id?: string;
    username?: string;
    avatar_url?: string;
    category: string;
    difficulty: string;
    score: number;
    max_score: number;
    accuracy: number;
    correct_answers: number;
    total_questions: number;
    time_taken: number;
    streak_max: number;
  }) => {
    setIsSaving(true);
    setError(null);

    try {
      const { data, error } = await supabase
        .from('scores')
        .insert([scoreData])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (err) {
      setError(err as Error);
      throw err;
    } finally {
      setIsSaving(false);
    }
  };

  return { saveScore, isSaving, error };
}
