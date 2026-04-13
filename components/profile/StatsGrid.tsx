'use client';

import { Trophy, Target, Zap, Clock, Activity } from 'lucide-react';
import { UserStats } from '@/types';
import { formatDuration } from '@/lib/utils';

interface StatsGridProps {
  stats: UserStats | null;
}

export function StatsGrid({ stats }: StatsGridProps) {
  if (!stats) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 animate-pulse rounded-xl bg-zinc-100 dark:bg-zinc-800" />
        ))}
      </div>
    );
  }

  const statItems = [
    {
      icon: Activity,
      label: 'Total Quizzes',
      value: stats.total_quizzes.toString(),
      color: 'text-blue-500',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon: Trophy,
      label: 'Mejor Score',
      value: stats.best_score.toString(),
      color: 'text-yellow-500',
      bg: 'bg-yellow-50 dark:bg-yellow-900/20',
    },
    {
      icon: Target,
      label: 'Precisión Promedio',
      value: `${stats.avg_accuracy}%`,
      color: 'text-green-500',
      bg: 'bg-green-50 dark:bg-green-900/20',
    },
    {
      icon: Zap,
      label: 'Racha Máxima',
      value: stats.max_streak.toString(),
      color: 'text-purple-500',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {statItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.label}
            className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.bg}`}>
                <Icon className={`h-6 w-6 ${item.color}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">{item.value}</p>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{item.label}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
