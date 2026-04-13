'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreakBadgeProps {
  streak: number;
  className?: string;
}

export function StreakBadge({ streak, className }: StreakBadgeProps) {
  if (streak < 3) return null;

  const getStreakLevel = () => {
    if (streak >= 10) return { color: 'text-purple-500', label: 'Legendario' };
    if (streak >= 5) return { color: 'text-warning-500', label: 'En racha' };
    return { color: 'text-orange-500', label: 'Caliente' };
  };

  const { color, label } = getStreakLevel();

  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className={cn(
          'flex items-center gap-2 rounded-full px-4 py-2',
          'bg-gradient-to-r from-orange-500/10 to-red-500/10',
          'border border-orange-500/30',
          className
        )}
      >
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, delay: 0.5 }}
        >
          <Flame className={cn('h-5 w-5 fill-current', color)} />
        </motion.div>

        <div className="flex flex-col">
          <span className={cn('text-xs font-medium uppercase tracking-wide', color)}>
            {label}
          </span>
          <span className="text-lg font-bold leading-none text-zinc-900 dark:text-white">
            ×{streak}
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
