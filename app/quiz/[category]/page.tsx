'use client';

import { useEffect, useState, Suspense } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useQuiz } from '@/hooks/useQuiz';
import { useAuth } from '@/hooks/useAuth';
import { QuizCard } from '@/components/quiz/QuizCard';
import { AnswerOption } from '@/components/quiz/AnswerOption';
import { Timer } from '@/components/quiz/Timer';
import { ProgressBar } from '@/components/quiz/ProgressBar';
import { StreakBadge } from '@/components/quiz/StreakBadge';
import { QuizComplete } from '@/components/quiz/QuizComplete';
import { Category, Difficulty } from '@/types';
import { CATEGORIES, DIFFICULTIES } from '@/lib/constants';
import { useQuizStore } from '@/store/quizStore';
import { getQuestionsForQuiz } from '@/lib/questions';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';

const validCategories: Category[] = [
  'javascript',
  'python',
  'sql',
  'git',
  'docker',
  'algorithms',
];

const DIFFICULTY_LABELS: Record<Difficulty | 'mixed', string> = {
  beginner: 'Principiante',
  easy: 'Fácil',
  medium: 'Intermedio',
  hard: 'Difícil',
  expert: 'Experto',
  mixed: 'Mezclado',
};

function QuizContent() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isLoading: authLoading, isAuthenticated } = useAuth();
  const category = params.category as string;
  const difficulty = (searchParams.get('difficulty') as Difficulty | 'mixed') || 'medium';
  const count = parseInt(searchParams.get('count') || '10', 10);

  // IMPORTANTE: Todos los hooks deben ir al inicio, antes de cualquier return condicional
  const [hasStarted, setHasStarted] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const quizState = useQuizStore();

  // useQuiz hook - DEBE llamarse aquí, no después de los returns condicionales
  const {
    question,
    options,
    timeLeft,
    progress,
    isAnswered,
    selectedAnswer,
    isCorrect,
    correctDisplayIndex,
    streak,
    score,
    handleAnswer,
    startQuiz,
    resetQuiz,
  } = useQuiz();

  // Redirect to auth if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.push('/auth');
    }
  }, [authLoading, isAuthenticated, router]);

  // Initialize quiz
  useEffect(() => {
    if (!isAuthenticated) return;

    if (!validCategories.includes(category as Category)) {
      router.push('/');
      return;
    }

    if (!hasStarted && !isInitialized) {
      // Get questions based on difficulty and count
      const questions = getQuestionsForQuiz(category as Category, difficulty, count);

      if (questions.length === 0) {
        // Fallback to all questions if filtered set is empty
        const allQuestions = getQuestionsForQuiz(category as Category, 'mixed', count);
        quizState.startQuiz(allQuestions, category as Category, difficulty);
      } else {
        quizState.startQuiz(questions, category as Category, difficulty);
      }

      setHasStarted(true);
      setIsInitialized(true);
    }
  }, [category, difficulty, count, hasStarted, isInitialized, router, quizState, isAuthenticated]);

  // Show loading while checking auth
  if (authLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!validCategories.includes(category as Category)) {
    return null;
  }

  const categoryInfo = CATEGORIES.find((c) => c.id === category);

  const handleRestart = () => {
    resetQuiz();
    setHasStarted(false);
    setIsInitialized(false);
    const questions = getQuestionsForQuiz(category as Category, difficulty, count);
    if (questions.length === 0) {
      const allQuestions = getQuestionsForQuiz(category as Category, 'mixed', count);
      quizState.startQuiz(allQuestions, category as Category, difficulty);
    } else {
      quizState.startQuiz(questions, category as Category, difficulty);
    }
    setHasStarted(true);
    setIsInitialized(true);
  };

  if (quizState.isFinished) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <QuizComplete
          score={score}
          onRestart={handleRestart}
          category={category}
          difficulty={difficulty}
        />
      </div>
    );
  }

  if (!question) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-zinc-50 px-4 py-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Volver
          </Link>

          <div className="flex items-center gap-3">
            {/* Difficulty badge */}
            <span className={`rounded-full px-3 py-1 text-xs font-medium ${
              difficulty === 'beginner' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
              difficulty === 'easy' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
              difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
              difficulty === 'hard' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300' :
              difficulty === 'expert' ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300' :
              'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300'
            }`}>
              {DIFFICULTY_LABELS[difficulty]}
            </span>
            <span className="text-sm font-medium text-zinc-900 dark:text-white">
              {categoryInfo?.name}
            </span>
          </div>
        </div>

        <ProgressBar
          current={progress.current}
          total={progress.total}
          className="mb-8"
        />

        <div className="flex justify-center">
          <QuizCard
            question={question}
            questionNumber={progress.current}
            totalQuestions={progress.total}
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {options.map((option, index) => (
                <AnswerOption
                  key={`${question.id}-${index}`}
                  option={option}
                  index={index}
                  isSelected={selectedAnswer === index}
                  isCorrect={isCorrect}
                  correctIndex={correctDisplayIndex}
                  isAnswered={isAnswered}
                  onClick={() => handleAnswer(index)}
                />
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between">
              <StreakBadge streak={streak} />
              <Timer timeLeft={timeLeft} totalTime={question.timeLimit} />
            </div>
          </QuizCard>
        </div>
      </div>
    </div>
  );
}

export default function QuizPage() {
  return (
    <Suspense fallback={
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary-500 border-t-transparent" />
      </div>
    }>
      <QuizContent />
    </Suspense>
  );
}
