'use client';

import { motion } from 'framer-motion';
import { Trophy, RotateCcw, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

interface QuizCompleteProps {
  score: number;
  onRestart: () => void;
  category?: string;
  difficulty?: string;
}

export function QuizComplete({ score, onRestart, category, difficulty }: QuizCompleteProps) {
  const router = useRouter();

  const handleViewResults = () => {
    router.push('/results');
  };
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center text-center"
    >
      {/* Confetti effect CSS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            initial={{
              y: -20,
              x: Math.random() * 400 - 200,
              opacity: 1,
              rotate: 0,
            }}
            animate={{
              y: 400,
              x: Math.random() * 400 - 200,
              opacity: 0,
              rotate: 720,
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              delay: Math.random() * 0.5,
              ease: 'easeOut',
            }}
            className="absolute top-0 left-1/2 w-3 h-3 rounded-sm"
            style={{
              backgroundColor: ['#f472b6', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa'][i % 5],
            }}
          />
        ))}
      </div>

      <div className="relative z-10 rounded-2xl border border-zinc-200 bg-white p-8 shadow-xl dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900">
          <Trophy className="h-10 w-10 text-primary-600 dark:text-primary-400" />
        </div>

        <h2 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-white">
          ¡Quiz Completado!
        </h2>

        <p className="mb-6 text-zinc-600 dark:text-zinc-400">
          Has finalizado el quiz. ¡Revisa tus resultados!
        </p>

        <div className="mb-8">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">Tu puntuación</p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-5xl font-bold bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent"
          >
            {score}
          </motion.p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={onRestart} variant="outline">
            <RotateCcw className="mr-2 h-4 w-4" />
            Jugar de nuevo
          </Button>

          <Button onClick={handleViewResults}>
            <BarChart3 className="mr-2 h-4 w-4" />
            Ver resultados
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
