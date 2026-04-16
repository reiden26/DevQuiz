'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Calendar, Clock, Edit3 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { useQuizSession } from '@/hooks/useQuizSession';
import { StatsGrid } from '@/components/profile/StatsGrid';
import { ProgressChart } from '@/components/profile/ProgressChart';
import { CategoryRadar } from '@/components/profile/CategoryRadar';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Button } from '@/components/ui/Button';
import { formatDate, getInitials } from '@/lib/utils';
import { UserCategoryStats, QuizSessionData } from '@/types';

export default function ProfilePage() {
  const router = useRouter();
  const { user, profile, isLoading: authLoading, isAuthenticated } = useAuth();
  const { loadCategoryStats, loadUserSessions, loadActivity } = useQuizSession();

  const [categoryStats, setCategoryStats] = useState<UserCategoryStats[]>([]);
  const [sessions, setSessions] = useState<QuizSessionData[]>([]);
  const [activity, setActivity] = useState<{ date: string; count: number }[]>([]);
  const [isLoadingStats, setIsLoadingStats] = useState(true);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth');
    }
  }, [isAuthenticated, authLoading, router]);

  useEffect(() => {
    const loadData = async () => {
      if (!user?.id) {
        setIsLoadingStats(false);
        return;
      }

      setIsLoadingStats(true);
      try {
        const [stats, userSessions, userActivity] = await Promise.all([
          loadCategoryStats(user.id),
          loadUserSessions(user.id, 10),
          loadActivity(user.id, 30),
        ]);
        setCategoryStats(stats || []);
        setSessions(userSessions || []);
        setActivity(userActivity || []);
      } catch (error) {
        console.error('Error loading profile data:', error);
      } finally {
        setIsLoadingStats(false);
      }
    };

    if (isAuthenticated && !authLoading) {
      loadData();
    }
  }, [user?.id, isAuthenticated, authLoading, loadCategoryStats, loadUserSessions, loadActivity]);

  if (authLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return null;
  }

  // Calculate global stats
  const totalQuizzes = categoryStats.reduce((sum, s) => sum + s.total_quizzes, 0);
  const totalQuestions = categoryStats.reduce((sum, s) => sum + s.total_questions, 0);
  const totalCorrect = categoryStats.reduce((sum, s) => sum + s.total_correct, 0);
  const avgAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const bestScore = Math.max(...categoryStats.map((s) => s.best_score), 0);
  const totalTime = categoryStats.reduce((sum, s) => sum + s.total_time_spent, 0);

  const stats = totalQuizzes > 0
    ? {
        total_quizzes: totalQuizzes,
        best_score: bestScore,
        avg_accuracy: avgAccuracy,
        max_streak: sessions.length > 0 ? Math.max(...sessions.map((s) => s.max_streak), 0) : 0,
        total_time: totalTime,
      }
    : null;

  const userDisplayName =
    profile?.full_name ||
    user.user_metadata?.full_name ||
    user.user_metadata?.name ||
    user.email ||
    'Usuario';

  const userAvatar = profile?.avatar_url || user.user_metadata?.avatar_url;
  const userBio = profile?.bio;

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Header */}
          <div className="mb-8 rounded-2xl border border-zinc-200 bg-white p-8 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex flex-col items-center gap-6 sm:flex-row">
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt={userDisplayName}
                  className="h-24 w-24 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-100 text-3xl font-bold text-primary-700 dark:bg-primary-900 dark:text-primary-300">
                  {getInitials(userDisplayName)}
                </div>
              )}

              <div className="flex-1 text-center sm:text-left">
                <div className="flex items-center justify-center gap-3 sm:justify-start">
                  <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                    {userDisplayName}
                  </h1>
                  <button className="rounded-full p-2 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 dark:hover:bg-zinc-800">
                    <Edit3 className="h-4 w-4" />
                  </button>
                </div>

                {profile?.username && (
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    @{profile.username}
                  </p>
                )}

                {userBio && (
                  <p className="mt-2 text-zinc-600 dark:text-zinc-300">
                    {userBio}
                  </p>
                )}

                <div className="mt-3 flex flex-col items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row">
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {user.email}
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Miembro desde {formatDate(profile?.created_at || user.created_at)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="mb-8">
            <h2 className="mb-4 text-xl font-bold text-zinc-900 dark:text-white">
              Estadísticas
            </h2>
            {isLoadingStats ? (
              <div className="flex h-32 items-center justify-center">
                <LoadingSpinner />
              </div>
            ) : (
              <StatsGrid stats={stats} />
            )}
          </div>

          {/* Charts */}
          {!isLoadingStats && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                  Actividad Reciente
                </h3>
                <ProgressChart scores={sessions} />
              </div>

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                  Fortalezas por Categoría
                </h3>
                <CategoryRadar scores={sessions} />
              </div>
            </div>
          )}

          {/* Category Stats Table */}
          {categoryStats.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-bold text-zinc-900 dark:text-white">
                Estadísticas por Categoría
              </h2>
              <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
                <table className="w-full">
                  <thead className="bg-zinc-50 dark:bg-zinc-800">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-medium text-zinc-700 dark:text-zinc-300">Categoría</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-zinc-700 dark:text-zinc-300">Quizzes</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-zinc-700 dark:text-zinc-300">Mejor Score</th>
                      <th className="px-4 py-3 text-center text-sm font-medium text-zinc-700 dark:text-zinc-300">Accuracy</th>
                      <th className="px-4 py-3 text-right text-sm font-medium text-zinc-700 dark:text-zinc-300">Última vez</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-700">
                    {categoryStats.map((stat) => (
                      <tr key={stat.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50">
                        <td className="px-4 py-3 text-sm capitalize text-zinc-900 dark:text-white">
                          {stat.category}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-zinc-600 dark:text-zinc-400">
                          {stat.total_quizzes}
                        </td>
                        <td className="px-4 py-3 text-center text-sm font-medium text-primary-600 dark:text-primary-400">
                          {stat.best_score}
                        </td>
                        <td className="px-4 py-3 text-center text-sm text-zinc-600 dark:text-zinc-400">
                          {Math.round((stat.total_correct / stat.total_questions) * 100)}%
                        </td>
                        <td className="px-4 py-3 text-right text-sm text-zinc-500 dark:text-zinc-400">
                          {stat.last_played_at ? formatDate(stat.last_played_at) : 'Nunca'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Recent Sessions */}
          {sessions.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-bold text-zinc-900 dark:text-white">
                Últimos Quizzes
              </h2>
              <div className="space-y-3">
                {sessions.slice(0, 10).map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium capitalize text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                        {session.category}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium capitalize text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                        {session.difficulty}
                      </span>
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">
                        {formatDate(session.created_at || '')}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">
                        {session.accuracy}% precisión
                      </span>
                      <span className="font-bold text-primary-600 dark:text-primary-400">
                        {session.score} pts
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
