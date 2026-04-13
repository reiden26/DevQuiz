'use client';

import { motion } from 'framer-motion';
import { Trophy, Users, BookOpen } from 'lucide-react';

export function StatsBar() {
  return (
    <section className="border-y border-zinc-200 bg-zinc-50 px-4 py-12 dark:border-zinc-800 dark:bg-zinc-900/50">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            {
              icon: BookOpen,
              value: '100+',
              label: 'Preguntas técnicas',
              description: 'Actualizadas constantemente',
            },
            {
              icon: Users,
              value: '850+',
              label: 'Developers activos',
              description: 'Compitiendo cada día',
            },
            {
              icon: Trophy,
              value: '2,400+',
              label: 'Quizzes completados',
              description: 'Y contando...',
            },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm dark:bg-zinc-800">
                  <Icon className="h-8 w-8 text-primary-500" />
                </div>
                <div className="text-4xl font-bold text-zinc-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="mt-1 text-lg font-medium text-zinc-700 dark:text-zinc-300">
                  {stat.label}
                </div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400">
                  {stat.description}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
