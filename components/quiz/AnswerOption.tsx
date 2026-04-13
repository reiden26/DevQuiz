'use client';

import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface AnswerOptionProps {
  option: string;
  index: number;
  isSelected: boolean;
  isCorrect: boolean | null;
  correctIndex: number | null;
  isAnswered: boolean;
  onClick: () => void;
}

export function AnswerOption({
  option,
  index,
  isSelected,
  isCorrect,
  correctIndex,
  isAnswered,
  onClick,
}: AnswerOptionProps) {
  const isThisCorrect = correctIndex === index;
  const letters = ['A', 'B', 'C', 'D'];
  const letter = letters[index];

  const getStateStyles = () => {
    if (!isAnswered) {
      // Idle / hover state
      return {
        container:
          'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 hover:border-primary-500 dark:hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-950/30',
        letter:
          'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400',
        text: 'text-zinc-900 dark:text-white',
      };
    }

    if (isSelected && isCorrect === true) {
      // User selected the correct answer
      return {
        container:
          'bg-success-50 border-success-400 dark:bg-success-950 dark:border-success-400',
        letter:
          'bg-success-500 text-white',
        text: 'text-success-900 dark:text-success-100',
      };
    }

    if (isSelected && isCorrect === false) {
      // User selected the wrong answer
      return {
        container:
          'bg-danger-50 border-danger-400 dark:bg-danger-950 dark:border-danger-400 animate-shake',
        letter:
          'bg-danger-500 text-white',
        text: 'text-danger-900 dark:text-danger-100',
      };
    }

    if (!isSelected && isThisCorrect) {
      // User got it wrong, show the correct answer
      return {
        container:
          'bg-success-50/50 border-success-300 dark:bg-success-950/30 dark:border-success-700',
        letter:
          'bg-success-500 text-white',
        text: 'text-success-800 dark:text-success-200',
      };
    }

    // Other options (not selected, not the correct answer when user got it right)
    return {
      container:
        'bg-zinc-50 border-zinc-200 opacity-60 dark:bg-zinc-900 dark:border-zinc-800',
      letter:
        'bg-zinc-100 text-zinc-400 dark:bg-zinc-800 dark:text-zinc-600',
      text: 'text-zinc-500 dark:text-zinc-500',
    };
  };

  const styles = getStateStyles();

  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={!isAnswered ? { scale: 1.02 } : {}}
      whileTap={!isAnswered ? { scale: 0.98 } : {}}
      onClick={onClick}
      disabled={isAnswered}
      className={cn(
        'relative flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200',
        styles.container
      )}
    >
      {/* Letter badge */}
      <div
        className={cn(
          'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-bold transition-colors',
          styles.letter
        )}
      >
        {isAnswered && isThisCorrect ? (
          <Check className="h-5 w-5" />
        ) : isAnswered && isSelected && !isThisCorrect ? (
          <X className="h-5 w-5" />
        ) : (
          letter
        )}
      </div>

      {/* Option text */}
      <span className={cn('flex-1 text-base font-medium', styles.text)}>
        {option}
      </span>
    </motion.button>
  );
}
