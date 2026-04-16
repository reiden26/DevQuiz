'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { RotateCcw, Trophy, Share2 } from 'lucide-react';
import Link from 'next/link';
import { useQuizStore } from '@/store/quizStore';
import { useAuth } from '@/hooks/useAuth';
import { useQuizSession } from '@/hooks/useQuizSession';
import { ScoreCard } from '@/components/results/ScoreCard';
import { BreakdownChart } from '@/components/results/BreakdownChart';
import { AnswerReview } from '@/components/results/AnswerReview';
import { Button } from '@/components/ui/Button';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { DIFFICULTY_CONFIG } from '@/lib/constants';

export default function ResultsPage() {
  const router = useRouter();
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const { saveSession } = useQuizSession();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [hasData, setHasData] = useState(false);

  // Get state from store
  const quizState = useQuizStore();

  useEffect(() => {
    // Check if we have quiz data
    if (quizState.isFinished && quizState.answers.length > 0) {
      // Save to localStorage as backup
      const resultsData = {
        answers: quizState.answers,
        score: quizState.score,
        questions: quizState.questions,
        isFinished: quizState.isFinished,
        maxStreak: quizState.maxStreak,
        startTime: quizState.startTime,
        category: quizState.category,
        difficulty: quizState.difficulty,
        savedAt: Date.now(),
      };
      localStorage.setItem('quizResults', JSON.stringify(resultsData));
      setHasData(true);
      setIsLoading(false);
    } else {
      // Try to load from localStorage
      const saved = localStorage.getItem('quizResults');
      if (saved) {
        try {
          const data = JSON.parse(saved);
          // Check if data is not too old (30 minutes)
          if (Date.now() - data.savedAt < 30 * 60 * 1000) {
            // Restore to store
            useQuizStore.setState({
              answers: data.answers,
              score: data.score,
              questions: data.questions || [],
              isFinished: data.isFinished,
              maxStreak: data.maxStreak,
              startTime: data.startTime,
              category: data.category,
              difficulty: data.difficulty,
            });
            setHasData(true);
            setIsLoading(false);
          } else {
            // Data too old, remove it
            localStorage.removeItem('quizResults');
            setIsLoading(false);
          }
        } catch {
          localStorage.removeItem('quizResults');
          setIsLoading(false);
        }
      } else {
        setIsLoading(false);
      }
    }
  }, [quizState.isFinished, quizState.answers.length]);

  // Redirect if no data after loading
  useEffect(() => {
    if (!isLoading && !hasData) {
      router.push('/');
    }
  }, [isLoading, hasData, router]);

  // Save to database if authenticated
  useEffect(() => {
    const saveToDatabase = async () => {
      if (
        !isAuthenticated ||
        !user ||
        !quizState.isFinished ||
        quizState.answers.length === 0 ||
        isSaving
      ) {
        return;
      }

      setIsSaving(true);
      try {
        const correctCount = quizState.answers.filter((a) => a.isCorrect).length;
        const accuracy = Math.round((correctCount / quizState.answers.length) * 100);
        const timeTaken = quizState.startTime
          ? Math.floor((Date.now() - quizState.startTime) / 1000)
          : 0;

        const maxPossibleScore = quizState.questions.reduce((sum, q) => {
          const diff = q.difficulty as keyof typeof DIFFICULTY_CONFIG;
          return sum + (DIFFICULTY_CONFIG[diff]?.basePoints || 100);
        }, 0);

        await saveSession({
          userId: user.id,
          category: quizState.category || 'unknown',
          difficulty: quizState.difficulty || 'medium',
          score: quizState.score,
          maxPossibleScore,
          correctAnswers: correctCount,
          totalQuestions: quizState.answers.length,
          accuracy,
          timeTaken,
          maxStreak: quizState.maxStreak,
          answers: quizState.answers.map((a) => ({
            questionId: a.questionId,
            selectedIndex: a.selectedOption,
            correct: a.isCorrect,
            timeUsed: a.timeUsed,
            points: a.points,
          })),
        });
      } catch (error) {
        console.error('Error saving quiz session:', error);
      } finally {
        setIsSaving(false);
      }
    };

    if (hasData && isAuthenticated && !isSaving) {
      saveToDatabase();
    }
  }, [
    hasData,
    isAuthenticated,
    user,
    quizState.isFinished,
    quizState.answers,
    quizState.score,
    quizState.questions,
    quizState.maxStreak,
    quizState.startTime,
    quizState.category,
    quizState.difficulty,
    saveSession,
    isSaving,
  ]);

  // Show loading
  if (isLoading) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  // If no data, show nothing (will redirect)
  if (!hasData) {
    return null;
  }

  // Calculate stats
  const correctCount = quizState.answers.filter((a) => a.isCorrect).length;
  const accuracy = Math.round((correctCount / quizState.answers.length) * 100);
  const timeTaken = quizState.startTime
    ? Math.floor((Date.now() - quizState.startTime) / 1000)
    : 0;

  const handleShare = () => {
    const text = `¡Acabo de obtener ${quizState.score} puntos en DevQuiz con ${accuracy}% de precisión! ¿Puedes superarme?`;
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
        {!isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-900/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-amber-900 dark:text-amber-100">
                  ¡Guarda tu progreso!
                </p>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  Inicia sesión para guardar tus resultados
                </p>
              </div>
              <Link href="/auth">
                <Button size="sm" className="bg-amber-600 hover:bg-amber-700">
                  Iniciar sesión
                </Button>
              </Link>
            </div>
          </motion.div>
        )}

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
                score={quizState.score}
                accuracy={accuracy}
                correctCount={correctCount}
                totalQuestions={quizState.answers.length}
                timeTaken={timeTaken}
                maxStreak={quizState.maxStreak}
              />

              <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                  Distribución
                </h3>
                <BreakdownChart answers={quizState.answers} />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href={`/quiz/${quizState.category}`} className="flex-1">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => useQuizStore.getState().resetQuiz()}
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
              <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">
                Revisión de respuestas
              </h3>
              <AnswerReview answers={quizState.answers} />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
