'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { User, Calendar, Clock } from 'lucide-react';
import { useSupabaseAuth, useUserScores } from '@/hooks/useSupabase';
import { StatsGrid } from '@/components/profile/StatsGrid';
import { ProgressChart } from '@/components/profile/ProgressChart';
import { CategoryRadar } from '@/components/profile/CategoryRadar';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { Button } from '@/components/ui/Button';
import { formatDate } from '@/lib/utils';

export default function ProfilePage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useSupabaseAuth();
  const { scores, isLoading: scoresLoading } = useUserScores(user?.id);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/');
    }
  }, [user, authLoading, router]);

  if (authLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Calculate stats
  const stats = scores.length > 0
    ? {
        total_quizzes: scores.length,
        best_score: Math.max(...scores.map((s) => s.score)),
        avg_accuracy: Math.round(
          scores.reduce((acc, s) => acc + s.accuracy, 0) / scores.length
        ),
        max_streak: Math.max(...scores.map((s) => s.streak_max)),
        total_time: scores.reduce((acc, s) => acc + s.time_taken, 0),
      }
    : null;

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
              {user.user_metadata.avatar_url ? (
                <img
                  src={user.user_metadata.avatar_url}
                  alt={user.user_metadata.name || 'Profile'}
                  className="h-24 w-24 rounded-full"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-100 text-3xl font-bold text-primary-700 dark:bg-primary-900 dark:text-primary-300">
                  {(user.user_metadata.name || user.email || 'U')[0].toUpperCase()}
                </div>
              )}

              <div className="text-center sm:text-left">
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  {user.user_metadata.name || user.email}
                </h1>
                <div className="mt-2 flex flex-col items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400 sm:flex-row">
                  <span className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {user.email}
                  </span>
                  <span className="hidden sm:inline">•</span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Miembro desde {formatDate(user.created_at)}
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
            <StatsGrid stats={stats} />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                Evolución de Score
              </h3>
              <ProgressChart scores={scores} />
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                Fortalezas por Categoría
              </h3>
              <CategoryRadar scores={scores} />
            </div>
          </div>

          {/* Recent Scores */}
          {scores.length > 0 && (
            <div className="mt-8">
              <h2 className="mb-4 text-xl font-bold text-zinc-900 dark:text-white">
                Últimos Quizzes
              </h2>
              <div className="space-y-3">
                {scores.slice(0, 10).map((score) => (
                  <div
                    key={score.id}
                    className="flex items-center justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                        {score.category}
                      </span>
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">
                        {formatDate(score.created_at)}
                      </span>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-zinc-500 dark:text-zinc-400">
                        {score.accuracy}% precisión
                      </span>
                      <span className="font-bold text-primary-600 dark:text-primary-400">
                        {score.score} pts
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
