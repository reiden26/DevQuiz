'use client';

import { motion } from 'framer-motion';
import { Difficulty } from '@/types';
import { DIFFICULTIES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { Check } from 'lucide-react';

interface DifficultySelectorProps {
  selected: Difficulty | 'mixed';
  onSelect: (difficulty: Difficulty | 'mixed') => void;
  availableCounts: number[];
}

const DIFFICULTY_ORDER: (Difficulty | 'mixed')[] = [
  'beginner',
  'easy',
  'medium',
  'hard',
  'expert',
  'mixed',
];

const MIXED_CONFIG = {
  label: 'Mezclado',
  color: 'purple',
  description: 'Mezcla de todas las dificultades',
  borderColor: 'border-purple-500',
  bgColor: 'bg-purple-500',
  textColor: 'text-purple-500',
};

export function DifficultySelector({
  selected,
  onSelect,
}: DifficultySelectorProps) {
  return (
    <div className="space-y-3">
      {DIFFICULTY_ORDER.map((key) => {
        const isMixed = key === 'mixed';
        const config = isMixed
          ? MIXED_CONFIG
          : DIFFICULTIES[key as Difficulty];
        const isSelected = selected === key;

        return (
          <motion.button
            key={key}
            onClick={() => onSelect(key)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
              'relative flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all',
              isSelected
                ? `${config.borderColor} bg-zinc-50 dark:bg-zinc-800/50`
                : 'border-zinc-200 hover:border-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600'
            )}
          >
            {/* Color indicator */}
            <div
              className={cn(
                'h-12 w-12 rounded-lg',
                config.bgColor
              )}
            />

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3
                  className={cn(
                    'font-semibold',
                    isSelected
                      ? config.textColor
                      : 'text-zinc-900 dark:text-white'
                  )}
                >
                  {config.label}
                </h3>
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className={cn(
                      'flex h-5 w-5 items-center justify-center rounded-full',
                      config.bgColor
                    )}
                  >
                    <Check className="h-3 w-3 text-white" />
                  </motion.div>
                )}
              </div>
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                {config.description}
              </p>
            </div>

            {/* Time/Points badge */}
            {!isMixed && (
              <div className="hidden shrink-0 text-right text-xs text-zinc-500 dark:text-zinc-400 sm:block">
                <div>{config.timeLimit}s por pregunta</div>
                <div>{config.basePoints} pts base</div>
              </div>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
