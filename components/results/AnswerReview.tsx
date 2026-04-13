'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, ChevronDown, Clock, HelpCircle } from 'lucide-react';
import { QuizAnswer } from '@/types';
import { allQuestions } from '@/lib/questions';
import { cn } from '@/lib/utils';

interface AnswerReviewProps {
  answers: QuizAnswer[];
}

export function AnswerReview({ answers }: AnswerReviewProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const getQuestion = (questionId: string) => {
    return allQuestions.find((q) => q.id === questionId);
  };

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
        Revisión de Respuestas
      </h3>

      {answers.map((answer, index) => {
        const question = getQuestion(answer.questionId);
        if (!question) return null;

        const isExpanded = expandedIndex === index;
        const isCorrect = answer.isCorrect;
        const isTimeout = answer.selectedOption === null;

        return (
          <motion.div
            key={answer.questionId}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className={cn(
              'rounded-xl border-2 p-4 cursor-pointer transition-all',
              isCorrect
                ? 'border-success-200 bg-success-50 dark:border-success-800 dark:bg-success-950/20'
                : 'border-danger-200 bg-danger-50 dark:border-danger-800 dark:bg-danger-950/20'
            )}
            onClick={() => setExpandedIndex(isExpanded ? null : index)}
          >
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  'flex h-8 w-8 shrink-0 items-center justify-center rounded-full',
                  isCorrect
                    ? 'bg-success-500 text-white'
                    : 'bg-danger-500 text-white'
                )}
              >
                {isCorrect ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <X className="h-4 w-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-medium text-zinc-900 dark:text-white line-clamp-2">
                  {question.question}
                </p>

                <div className="mt-2 flex items-center gap-4 text-sm text-zinc-600 dark:text-zinc-400">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {answer.timeUsed}s
                  </span>
                  <span className="flex items-center gap-1">
                    <HelpCircle className="h-3.5 w-3.5" />
                    {isTimeout
                      ? 'Tiempo agotado'
                      : isCorrect
                      ? `+${answer.points} pts`
                      : 'Incorrecto'}
                  </span>
                </div>
              </div>

              <ChevronDown
                className={cn(
                  'h-5 w-5 text-zinc-400 transition-transform',
                  isExpanded && 'rotate-180'
                )}
              />
            </div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-700">
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Opciones:
                      </p>
                      {question.options.map((option, optIndex) => (
                        <div
                          key={optIndex}
                          className={cn(
                            'rounded-lg px-3 py-2 text-sm',
                            optIndex === question.correctIndex
                              ? 'bg-success-100 text-success-800 dark:bg-success-900 dark:text-success-200'
                              : optIndex === answer.selectedOption
                              ? 'bg-danger-100 text-danger-800 dark:bg-danger-900 dark:text-danger-200'
                              : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                          )}
                        >
                          {option}
                          {optIndex === question.correctIndex && (
                            <span className="ml-2 text-xs">(Respuesta correcta)</span>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-lg bg-primary-50 p-3 dark:bg-primary-950/20">
                      <p className="text-sm font-medium text-primary-900 dark:text-primary-300">
                        Explicación:
                      </p>
                      <p className="mt-1 text-sm text-primary-800 dark:text-primary-400">
                        {question.explanation}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}
