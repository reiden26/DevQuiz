'use client';

import { motion } from 'framer-motion';
import { Medal } from 'lucide-react';
import { ScoreRecord } from '@/types';
import { formatDate } from '@/lib/utils';

interface LeaderboardRowProps {
  score: ScoreRecord;
  position: number;
}

export function LeaderboardRow({ score, position }: LeaderboardRowProps) {
  const getRankIcon = () => {
    switch (position) {
      case 1:
        return <Medal className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-zinc-400" />;
      case 3:
        return <Medal className="h-5 w-5 text-amber-600" />;
      default:
        return (
          <span className="flex h-6 w-6 items-center justify-center text-sm font-bold text-zinc-400">
            {position}
          </span>
        );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: position * 0.03 }}
      className="flex items-center gap-4 rounded-xl border border-zinc-200 p-4 dark:border-zinc-800"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center">{getRankIcon()}</div>

      <div className="flex flex-1 items-center gap-3">
        {score.avatar_url ? (
          <img
            src={score.avatar_url}
            alt={score.username || 'Anónimo'}
            className="h-8 w-8 rounded-full"
          />
        ) : (
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-200 text-sm font-medium dark:bg-zinc-700">
            {(score.username || 'A')[0].toUpperCase()}
          </div>
        )}
        <div>
          <p className="font-medium text-zinc-900 dark:text-white">
            {score.username || 'Anónimo'}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {score.category} • {formatDate(score.created_at)}
          </p>
        </div>
      </div>

      <div className="text-right">
        <p className="text-lg font-bold text-primary-600 dark:text-primary-400">
          {score.score}
        </p>
        <p className="text-xs text-zinc-500 dark:text-zinc-400">{score.accuracy}%</p>
      </div>
    </motion.div>
  );
}
