'use client';

import { motion } from 'framer-motion';
import { Question } from '@/types';
import { cn } from '@/lib/utils';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  children?: React.ReactNode;
}

export function QuizCard({
  question,
  questionNumber,
  totalQuestions,
  children,
}: QuizCardProps) {
  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="w-full max-w-2xl"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
          Pregunta {questionNumber} de {totalQuestions}
        </span>
        <span
          className={cn(
            'rounded-full px-3 py-1 text-xs font-medium',
            question.difficulty === 'easy' &&
              'bg-success-100 text-success-700 dark:bg-success-900 dark:text-success-300',
            question.difficulty === 'medium' &&
              'bg-warning-100 text-warning-700 dark:bg-warning-900 dark:text-warning-300',
            question.difficulty === 'hard' &&
              'bg-danger-100 text-danger-700 dark:bg-danger-900 dark:text-danger-300'
          )}
        >
          {question.difficulty === 'easy' && 'Fácil'}
          {question.difficulty === 'medium' && 'Medio'}
          {question.difficulty === 'hard' && 'Difícil'}
        </span>
      </div>

      <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
        <h2 className="mb-6 text-xl font-semibold leading-relaxed text-zinc-900 dark:text-white">
          {question.question}
        </h2>

        {children}
      </div>
    </motion.div>
  );
}
