'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { RotateCcw, Trophy, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useQuizStore } from '@/store/quizStore';
import { ScoreCard } from '@/components/results/ScoreCard';
import { BreakdownChart } from '@/components/results/BreakdownChart';
import { AnswerReview } from '@/components/results/AnswerReview';
import { Button } from '@/components/ui/Button';

export default function ResultsPage() {
  const router = useRouter();
  const { answers, score, questions, isFinished, maxStreak, startTime, category, resetQuiz } =
    useQuizStore();

  useEffect(() => {
    if (!isFinished || answers.length === 0) {
      router.push('/');
    }
  }, [isFinished, answers.length, router]);

  if (!isFinished || answers.length === 0) {
    return null;
  }

  const correctCount = answers.filter((a) => a.isCorrect).length;
  const accuracy = Math.round((correctCount / answers.length) * 100);
  const timeTaken = startTime ? Math.floor((Date.now() - startTime) / 1000) : 0;

  const handleShare = () => {
    const text = `¡Acabo de obtener ${score} puntos en DevQuiz con ${accuracy}% de precisión! ¿Puedes superarme?`;
    if (navigator.share) {
      navigator.share({
        title: 'Mi resultado en DevQuiz',
        text,
        url: window.location.origin,
      });
    } else {
      navigator.clipboard.writeText(`${text}\n\n${window.location.origin}`);
      alert('Resultado copiado al portapapeles');
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="mb-8 text-center text-3xl font-bold text-zinc-900 dark:text-white">
            Resultados del Quiz
          </h1>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <ScoreCard
                score={score}
                accuracy={accuracy}
                correctCount={correctCount}
                totalQuestions={answers.length}
                timeTaken={timeTaken}
                maxStreak={maxStreak}
              />

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                  Distribución
                </h3>
                <BreakdownChart answers={answers} />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={`/quiz/${category}`} className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => resetQuiz()}
                  >
                    <RotateCcw className="mr-2 h-4 w-4" />
                    Jugar de nuevo
                  </Button>
                </Link>

                <Link href="/leaderboard" className="flex-1">
                  <Button variant="outline" className="w-full">
                    <Trophy className="mr-2 h-4 w-4" />
                    Ver ranking
                  </Button>
                </Link>

                <Button onClick={handleShare} className="flex-1">
                  <Share2 className="mr-2 h-4 w-4" />
                  Compartir
                </Button>
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
              <AnswerReview answers={answers} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
