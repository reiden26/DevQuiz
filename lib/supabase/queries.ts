import { supabase } from './client';
import { QuizSessionData, UserCategoryStats, Profile } from '@/types';

// Quiz Session Operations
export async function saveQuizSession(
  session: Omit<QuizSessionData, 'id' | 'created_at'>
): Promise<QuizSessionData | null> {
  try {
    const { data, error } = await supabase
      .from('quiz_sessions')
      .insert([session])
      .select()
      .single();

    if (error) {
      console.error('Error saving quiz session:', error);
      return null;
    }

    return data as QuizSessionData;
  } catch (error) {
    console.error('Error saving quiz session:', error);
    return null;
  }
}

export async function getUserSessions(
  userId: string,
  limit: number = 10
): Promise<QuizSessionData[]> {
  try {
    const { data, error } = await supabase
      .from('quiz_sessions')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      console.error('Error fetching user sessions:', error);
      return [];
    }

    return (data as QuizSessionData[]) || [];
  } catch (error) {
    console.error('Error fetching user sessions:', error);
    return [];
  }
}

export async function getUserSessionsByCategory(
  userId: string,
  category: string
): Promise<QuizSessionData[]> {
  try {
    const { data, error } = await supabase
      .from('quiz_sessions')
      .select('*')
      .eq('user_id', userId)
      .eq('category', category)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching category sessions:', error);
      return [];
    }

    return (data as QuizSessionData[]) || [];
  } catch (error) {
    console.error('Error fetching category sessions:', error);
    return [];
  }
}

// Category Stats Operations
export async function getUserCategoryStats(
  userId: string
): Promise<UserCategoryStats[]> {
  try {
    const { data, error } = await supabase
      .from('user_category_stats')
      .select('*')
      .eq('user_id', userId)
      .order('total_quizzes', { ascending: false });

    if (error) {
      console.error('Error fetching category stats:', error);
      return [];
    }

    return (data as UserCategoryStats[]) || [];
  } catch (error) {
    console.error('Error fetching category stats:', error);
    return [];
  }
}

// Profile Operations
export async function getProfile(userId: string): Promise<Profile | null> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Error fetching profile:', error);
      return null;
    }

    return data as Profile;
  } catch (error) {
    console.error('Error fetching profile:', error);
    return null;
  }
}

export async function updateProfile(
  userId: string,
  updates: Partial<Profile>
): Promise<Profile | null> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Error updating profile:', error);
      return null;
    }

    return data as Profile;
  } catch (error) {
    console.error('Error updating profile:', error);
    return null;
  }
}

// Global Stats
export async function getUserGlobalStats(userId: string): Promise<{
  totalQuizzes: number;
  totalQuestions: number;
  avgAccuracy: number;
  totalTimeSpent: number;
  bestScore: number;
  bestStreak: number;
} | null> {
  try {
    const { data, error } = await supabase
      .from('user_category_stats')
      .select('*')
      .eq('user_id', userId);

    if (error) {
      console.error('Error fetching global stats:', error);
      return null;
    }

    const stats = data as UserCategoryStats[];

    if (stats.length === 0) {
      return {
        totalQuizzes: 0,
        totalQuestions: 0,
        avgAccuracy: 0,
        totalTimeSpent: 0,
        bestScore: 0,
        bestStreak: 0,
      };
    }

    const totalQuizzes = stats.reduce((sum, s) => sum + s.total_quizzes, 0);
    const totalQuestions = stats.reduce((sum, s) => sum + s.total_questions, 0);
    const totalCorrect = stats.reduce((sum, s) => sum + s.total_correct, 0);
    const totalTimeSpent = stats.reduce((sum, s) => sum + s.total_time_spent, 0);
    const bestScore = Math.max(...stats.map((s) => s.best_score));

    return {
      totalQuizzes,
      totalQuestions,
      avgAccuracy: totalQuestions > 0 ? (totalCorrect / totalQuestions) * 100 : 0,
      totalTimeSpent,
      bestScore,
      bestStreak: 0, // Calculado desde quiz_sessions
    };
  } catch (error) {
    console.error('Error fetching global stats:', error);
    return null;
  }
}

// Activity data for charts
export async function getUserActivity(
  userId: string,
  days: number = 30
): Promise<{ date: string; count: number }[]> {
  try {
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const { data, error } = await supabase
      .from('quiz_sessions')
      .select('created_at')
      .eq('user_id', userId)
      .gte('created_at', startDate.toISOString())
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching activity:', error);
      return [];
    }

    // Group by date
    const grouped = (data || []).reduce(
      (acc, session) => {
        const date = new Date(session.created_at).toISOString().split('T')[0];
        acc[date] = (acc[date] || 0) + 1;
        return acc;
      },
      {} as Record<string, number>
    );

    // Fill in missing dates
    const result: { date: string; count: number }[] = [];
    for (let i = 0; i < days; i++) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      result.unshift({ date: dateStr, count: grouped[dateStr] || 0 });
    }

    return result;
  } catch (error) {
    console.error('Error fetching activity:', error);
    return [];
  }
}
