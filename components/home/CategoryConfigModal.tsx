'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Settings } from 'lucide-react';
import { Category, Difficulty } from '@/types';
import { CATEGORIES, QUESTION_COUNTS } from '@/lib/constants';
import { DifficultySelector } from '@/components/quiz/DifficultySelector';
import { cn } from '@/lib/utils';

interface CategoryConfigModalProps {
  category: Category | null;
  isOpen: boolean;
  onClose: () => void;
}

export function CategoryConfigModal({
  category,
  isOpen,
  onClose,
}: CategoryConfigModalProps) {
  const [difficulty, setDifficulty] = useState<Difficulty | 'mixed'>('medium');
  const [count, setCount] = useState(10);
  const router = useRouter();

  const categoryInfo = category
    ? CATEGORIES.find((c) => c.id === category)
    : null;

  const handleStart = () => {
    if (category) {
      router.push(
        `/quiz/${category}?difficulty=${difficulty}&count=${count}`
      );
    }
  };

  if (!categoryInfo) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-zinc-900">
              {/* Header */}
              <div
                className="flex items-center justify-between p-6"
                style={{
                  background: `linear-gradient(135deg, ${categoryInfo.color}20, ${categoryInfo.color}05)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ backgroundColor: categoryInfo.color }}
                  >
                    <span className="text-2xl font-bold text-white">
                      {categoryInfo.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                      {categoryInfo.name}
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                      {categoryInfo.questionCount} preguntas disponibles
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="rounded-lg p-2 text-zinc-400 transition-colors hover:bg-white/50 hover:text-zinc-600 dark:hover:bg-zinc-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Content */}
              <div className="max-h-[70vh] overflow-y-auto overflow-x-hidden p-6">
                {/* Difficulty */}
                <div className="mb-6">
                  <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    <Settings className="h-4 w-4" />
                    Selecciona dificultad
                  </h3>
                  <DifficultySelector
                    selected={difficulty}
                    onSelect={setDifficulty}
                    availableCounts={QUESTION_COUNTS.map((c) => c)}
                  />
                </div>

                {/* Question count */}
                <div className="mb-6">
                  <h3 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                    Número de preguntas
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {QUESTION_COUNTS.map((num) => (
                      <button
                        key={num}
                        onClick={() => setCount(num)}
                        className={cn(
                          'rounded-lg px-4 py-2 text-sm font-medium transition-all',
                          count === num
                            ? 'bg-primary-600 text-white'
                            : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                        )}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Summary */}
                <div className="mb-6 rounded-lg bg-zinc-50 p-4 dark:bg-zinc-800">
                  <h4 className="mb-2 text-sm font-medium text-zinc-900 dark:text-white">
                    Resumen
                  </h4>
                  <div className="space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                    <div className="flex justify-between">
                      <span>Categoría:</span>
                      <span className="font-medium">{categoryInfo.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Dificultad:</span>
                      <span className="font-medium">
                        {difficulty === 'mixed'
                          ? 'Mezclado'
                          : difficulty.charAt(0).toUpperCase() +
                            difficulty.slice(1)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Preguntas:</span>
                      <span className="font-medium">{count}</span>
                    </div>
                  </div>
                </div>

                {/* Start button */}
                <button
                  onClick={handleStart}
                  className="w-full rounded-xl bg-primary-600 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                >
                  Empezar quiz
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
