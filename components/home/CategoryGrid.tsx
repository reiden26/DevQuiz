'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  GitBranch,
  Container,
  Cpu,
  Terminal,
} from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { CATEGORIES } from '@/lib/constants';
import { Category } from '@/types';
import { CategoryConfigModal } from './CategoryConfigModal';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  javascript: Code2,
  python: Terminal,
  sql: Database,
  git: GitBranch,
  docker: Container,
  algorithms: Cpu,
};

export function CategoryGrid() {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  return (
    <>
      <section id="categories" className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">
              Elige una categoría
            </h2>
            <p className="mt-4 text-zinc-600 dark:text-zinc-400">
              Selecciona el tema que quieres practicar y demuestra tus conocimientos
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category, index) => {
              const Icon = iconMap[category.icon] || Code2;

              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <button
                    onClick={() => setSelectedCategory(category.id as Category)}
                    className="w-full text-left"
                  >
                    <Card
                      hover
                      className="h-full border-t-4"
                      style={{ borderTopColor: category.color }}
                    >
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800">
                        <Icon
                          className="h-6 w-6"
                          style={{ color: category.color }}
                        />
                      </div>

                      <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">
                        {category.name}
                      </h3>

                      <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
                        {category.questionCount} preguntas • Dificultad{' '}
                        {category.avgDifficulty}
                      </p>
                    </Card>
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <CategoryConfigModal
        category={selectedCategory}
        isOpen={!!selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </>
  );
}
