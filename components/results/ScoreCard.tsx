'use client';

import { useEffect, useState } from 'react';
import { motion, useSpring, useTransform, useMotionValue } from 'framer-motion';
import { Trophy, Target, Zap, Clock } from 'lucide-react';
import { getPerformanceBadge } from '@/lib/utils';

interface ScoreCardProps {
  score: number;
  accuracy: number;
  correctCount: number;
  totalQuestions: number;
  timeTaken: number;
  maxStreak: number;
}

export function ScoreCard({
  score,
  accuracy,
  correctCount,
  totalQuestions,
  timeTaken,
  maxStreak,
}: ScoreCardProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const count = useMotionValue(0);
  const spring = useSpring(count, { stiffness: 50, damping: 20 });
  const rounded = useTransform(spring, (latest) => Math.round(latest));

  useEffect(() => {
    count.set(score);
    const unsubscribe = rounded.on('change', (latest) => {
      setDisplayScore(latest);
    });
    return unsubscribe;
  }, [score, count, rounded]);

  const badge = getPerformanceBadge(accuracy);
  const badgeColors: Record<string, string> = {
    S: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 border-purple-300',
    A: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300',
    B: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 border-blue-300',
    C: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 border-yellow-300',
    D: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 border-red-300',
  };

  const stats = [
    { icon: Target, label: 'Precisión', value: `${accuracy}%` },
    { icon: Zap, label: 'Correctas', value: `${correctCount}/${totalQuestions}` },
    { icon: Clock, label: 'Tiempo', value: `${Math.floor(timeTaken / 60)}:${String(timeTaken % 60).padStart(2, '0')}` },
    { icon: Trophy, label: 'Racha Máx', value: maxStreak },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-8 shadow-xl dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950">
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-dashed text-3xl font-bold"
        >
          <span className={badgeColors[badge]}>{badge}</span>
        </motion.div>

        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Puntuación Final</p>

        <motion.div className="my-4 text-6xl font-bold text-zinc-900 dark:text-white">
          {displayScore}
        </motion.div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="rounded-xl bg-white p-4 shadow-sm dark:bg-zinc-800"
              >
                <Icon className="mx-auto mb-2 h-5 w-5 text-primary-500" />
                <p className="text-lg font-bold text-zinc-900 dark:text-white">{stat.value}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
