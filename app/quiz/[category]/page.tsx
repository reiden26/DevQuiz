'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useQuiz } from '@/hooks/useQuiz';
import { QuizCard } from '@/components/quiz/QuizCard';
import { AnswerOption } from '@/components/quiz/AnswerOption';
import { Timer } from '@/components/quiz/Timer';
import { ProgressBar } from '@/components/quiz/ProgressBar';
import { StreakBadge } from '@/components/quiz/StreakBadge';
import { QuizComplete } from '@/components/quiz/QuizComplete';
import { Category, Difficulty } from '@/types';
import { CATEGORIES } from '@/lib/constants';
import { useSaveScore } from '@/hooks/useSupabase';
import { useSupabaseAuth } from '@/hooks/useSupabase';
import { useQuizStore } from '@/store/quizStore';

const validCategories: Category[] = [
  'javascript',
  'python',
  'sql',
  'git',
  'docker',
  'algorithms',
];

export default function QuizPage() {
  const params = useParams();
  const router = useRouter();
  const category = params.category as string;
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [hasStarted, setHasStarted] = useState(false);
  const { user } = useSupabaseAuth();
  const { saveScore, isSaving } = useSaveScore();
  const quizState = useQuizStore();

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

  useEffect(() => {
    if (!validCategories.includes(category as Category)) {
      router.push('/');
      return;
    }

    if (!hasStarted) {
      startQuiz(category as Category, difficulty);
      setHasStarted(true);
    }
  }, [category, difficulty, hasStarted, router, startQuiz]);

  useEffect(() => {
    if (quizState.isFinished && hasStarted) {
      const saveQuizResults = async () => {
        try {
          const categoryInfo = CATEGORIES.find((c) => c.id === category);
          await saveScore({
            user_id: user?.id,
            username: user?.user_metadata?.name || user?.email || 'Anónimo',
            avatar_url: user?.user_metadata?.avatar_url,
            category,
            difficulty: quizState.difficulty || 'mixed',
            score: quizState.score,
            max_score: quizState.questions.length * 300,
            accuracy: Math.round(
              (quizState.answers.filter((a) => a.isCorrect).length /
                quizState.answers.length) *
                100
            ),
            correct_answers: quizState.answers.filter((a) => a.isCorrect).length,
            total_questions: quizState.questions.length,
            time_taken: quizState.startTime
              ? Math.floor((Date.now() - quizState.startTime) / 1000)
              : 0,
            streak_max: quizState.maxStreak,
          });
        } catch (error) {
          console.error('Error saving score:', error);
        }
      };

      saveQuizResults();
    }
  }, [quizState.isFinished, hasStarted, category, user, saveScore, quizState]);

  if (!validCategories.includes(category as Category)) {
    return null;
  }

  const categoryInfo = CATEGORIES.find((c) => c.id === category);

  if (quizState.isFinished) {
    return (
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center px-4">
        <QuizComplete
          score={score}
          onRestart={() => {
            resetQuiz();
            setHasStarted(false);
            startQuiz(category as Category, difficulty);
            setHasStarted(true);
          }}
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

          <span className="text-sm font-medium text-zinc-900 dark:text-white">
            {categoryInfo?.name}
          </span>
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
