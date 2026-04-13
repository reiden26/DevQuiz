'use client';

import { motion } from 'framer-motion';
import { Trophy, Filter } from 'lucide-react';
import { LeaderboardTable } from '@/components/leaderboard/LeaderboardTable';
import { useLeaderboard } from '@/hooks/useSupabase';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

export default function LeaderboardPage() {
  const { scores, isLoading, error } = useLeaderboard(100);

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-100 dark:bg-yellow-900/20">
              <Trophy className="h-8 w-8 text-yellow-600 dark:text-yellow-400" />
            </div>
            <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">
              Ranking Global
            </h1>
            <p className="mt-2 text-zinc-600 dark:text-zinc-400">
              Los mejores scores de todos los tiempos
            </p>
          </div>

          {isLoading ? (
            <div className="flex h-64 items-center justify-center">
              <LoadingSpinner size="lg" />
            </div>
          ) : error ? (
            <div className="rounded-xl border border-danger-200 bg-danger-50 p-8 text-center dark:border-danger-800 dark:bg-danger-950/20">
              <p className="text-danger-800 dark:text-danger-200">
                Error al cargar el ranking. Intenta de nuevo más tarde.
              </p>
            </div>
          ) : scores.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900">
              <p className="text-zinc-500 dark:text-zinc-400">
                No hay scores registrados aún. ¡Sé el primero!
              </p>
            </div>
          ) : (
            <LeaderboardTable scores={scores} />
          )}
        </motion.div>
      </div>
    </div>
  );
}
