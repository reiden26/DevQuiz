'use client';

import { motion } from 'framer-motion';
import { Trophy, Medal, Award } from 'lucide-react';
import { ScoreRecord } from '@/types';
import { formatDate } from '@/lib/utils';

interface LeaderboardTableProps {
  scores: ScoreRecord[];
}

export function LeaderboardTable({ scores }: LeaderboardTableProps) {
  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Medal className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-zinc-400" />;
      case 3:
        return <Medal className="h-6 w-6 text-amber-600" />;
      default:
        return <span className="text-lg font-bold text-zinc-400">{position}</span>;
    }
  };

  const getRowStyle = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-yellow-50/50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800';
      case 2:
        return 'bg-zinc-50/50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700';
      case 3:
        return 'bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800';
      default:
        return 'border-zinc-100 dark:border-zinc-800';
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-zinc-50 dark:bg-zinc-900">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-zinc-500 uppercase dark:text-zinc-400">
                Pos
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-zinc-500 uppercase dark:text-zinc-400">
                Jugador
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-zinc-500 uppercase dark:text-zinc-400">
                Categoría
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-zinc-500 uppercase dark:text-zinc-400">
                Puntuación
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-zinc-500 uppercase dark:text-zinc-400">
                Precisión
              </th>
              <th className="hidden px-4 py-3 text-left text-xs font-semibold text-zinc-500 uppercase dark:text-zinc-400 sm:table-cell">
                Fecha
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {scores.map((score, index) => (
              <motion.tr
                key={score.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={getRowStyle(index + 1)}
              >
                <td className="px-4 py-4">
                  <div className="flex h-8 w-8 items-center justify-center">
                    {getRankIcon(index + 1)}
                  </div>
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    {score.avatar_url ? (
                      <img
                        src={score.avatar_url}
                        alt={score.username || 'Anónimo'}
                        className="h-8 w-8 rounded-full"
                      />
                    ) : (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-sm font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
                        {(score.username || 'A')[0].toUpperCase()}
                      </div>
                    )}
                    <span className="font-medium text-zinc-900 dark:text-white">
                      {score.username || 'Anónimo'}
                    </span>
                  </div>
                </td>

                <td className="px-4 py-4">
                  <span className="inline-flex items-center rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
                    {score.category}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <span className="font-bold text-primary-600 dark:text-primary-400">
                    {score.score}
                  </span>
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-16 overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
                      <div
                        className="h-full rounded-full bg-success-500"
                        style={{ width: `${score.accuracy}%` }}
                      />
                    </div>
                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                      {score.accuracy}%
                    </span>
                  </div>
                </td>

                <td className="hidden px-4 py-4 text-sm text-zinc-500 dark:text-zinc-400 sm:table-cell">
                  {formatDate(score.created_at)}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
