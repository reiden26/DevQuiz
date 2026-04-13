'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TimerProps {
  timeLeft: number;
  totalTime: number;
}

export function Timer({ timeLeft, totalTime }: TimerProps) {
  const percentage = (timeLeft / totalTime) * 100;
  const circumference = 2 * Math.PI * 20; // radius = 20
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColor = () => {
    if (percentage > 50) return 'text-success-500';
    if (percentage > 25) return 'text-warning-500';
    return 'text-danger-500';
  };

  const isLow = percentage <= 25;

  return (
    <div className="relative flex h-16 w-16 items-center justify-center">
      {/* Background circle */}
      <svg className="h-full w-full -rotate-90" viewBox="0 0 50 50">
        <circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          className="text-zinc-200 dark:text-zinc-800"
        />

          {/* Progress circle */}
        <motion.circle
          cx="25"
          cy="25"
          r="20"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className={cn(getColor())}
        />
      </svg>

      {/* Time display */}
      <motion.div
        animate={isLow ? { scale: [1, 1.1, 1] } : {}}
        transition={isLow ? { repeat: Infinity, duration: 0.5 } : {}}
        className={cn(
          'absolute inset-0 flex items-center justify-center text-lg font-bold',
          getColor()
        )}
      >
        {timeLeft}
      </motion.div>
    </div>
  );
}
