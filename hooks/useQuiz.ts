'use client';

import { useCallback, useEffect, useState } from 'react';
import { useQuizStore } from '@/store/quizStore';
import { Question, Category, Difficulty, QuizAnswer } from '@/types';
import { getQuestionsByCategory } from '@/lib/questions';
import { shuffleArray } from '@/lib/utils';
import { calculateScore } from '@/lib/scoring';

interface UseQuizReturn {
  question: Question | null;
  options: string[];
  timeLeft: number;
  progress: { current: number; total: number; percentage: number };
  isAnswered: boolean;
  selectedAnswer: number | null;
  isCorrect: boolean | null;
  correctDisplayIndex: number | null;
  streak: number;
  score: number;
  handleAnswer: (optionIndex: number) => void;
  startQuiz: (category: Category, difficulty?: Difficulty) => void;
  resetQuiz: () => void;
}

export function useQuiz(): UseQuizReturn {
  const [timeLeft, setTimeLeft] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const {
    questions,
    currentQuestionIndex,
    score,
    streak,
    isFinished,
    startQuiz: storeStartQuiz,
    answerQuestion,
    nextQuestion,
    finishQuiz,
    resetQuiz,
  } = useQuizStore();

  const currentQuestion = questions[currentQuestionIndex] || null;
  const progress = {
    current: currentQuestionIndex + 1,
    total: questions.length,
    percentage: questions.length > 0
      ? ((currentQuestionIndex + 1) / questions.length) * 100
      : 0,
  };

  // Shuffle options for display
  const [displayOptions, setDisplayOptions] = useState<string[]>([]);
  const [originalIndexMap, setOriginalIndexMap] = useState<Map<number, number>>(new Map());
  const [correctDisplayIndex, setCorrectDisplayIndex] = useState<number | null>(null);

  useEffect(() => {
    if (currentQuestion) {
      const shuffled = shuffleArray(currentQuestion.options.map((opt, idx) => ({ opt, idx })));
      setDisplayOptions(shuffled.map((item) => item.opt));
      const indexMap = new Map<number, number>();
      let correctIdx: number | null = null;
      shuffled.forEach((item, displayIdx) => {
        indexMap.set(displayIdx, item.idx);
        if (item.idx === currentQuestion.correctIndex) {
          correctIdx = displayIdx;
        }
      });
      setOriginalIndexMap(indexMap);
      setCorrectDisplayIndex(correctIdx);
      setTimeLeft(currentQuestion.timeLimit);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setIsCorrect(null);
    }
  }, [currentQuestion]);

  // Timer
  useEffect(() => {
    if (!currentQuestion || isAnswered || isFinished) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestion, isAnswered, isFinished]);

  const handleTimeout = useCallback(() => {
    if (!currentQuestion || isAnswered) return;

    const answer: QuizAnswer = {
      questionId: currentQuestion.id,
      selectedOption: null,
      isCorrect: false,
      timeUsed: currentQuestion.timeLimit,
      points: 0,
    };

    setIsAnswered(true);
    setIsCorrect(false);
    setSelectedAnswer(-1);
    answerQuestion(answer);

    setTimeout(() => {
      if (currentQuestionIndex >= questions.length - 1) {
        finishQuiz();
      } else {
        nextQuestion();
      }
    }, 1500);
  }, [currentQuestion, isAnswered, currentQuestionIndex, questions.length, answerQuestion, nextQuestion, finishQuiz]);

  const handleAnswer = useCallback(
    (displayIndex: number) => {
      if (!currentQuestion || isAnswered) return;

      const originalIndex = originalIndexMap.get(displayIndex);
      if (originalIndex === undefined) return;

      const isAnswerCorrect = originalIndex === currentQuestion.correctIndex;
      const timeUsed = currentQuestion.timeLimit - timeLeft;

      // Calculate score
      const scoreResult = isAnswerCorrect
        ? calculateScore(currentQuestion, timeUsed, streak)
        : { points: 0, newStreak: 0 };

      const answer: QuizAnswer = {
        questionId: currentQuestion.id,
        selectedOption: originalIndex,
        isCorrect: isAnswerCorrect,
        timeUsed,
        points: scoreResult.points,
      };

      setSelectedAnswer(displayIndex);
      setIsAnswered(true);
      setIsCorrect(isAnswerCorrect);
      answerQuestion(answer);

      setTimeout(() => {
        if (currentQuestionIndex >= questions.length - 1) {
          finishQuiz();
        } else {
          nextQuestion();
        }
      }, 1500);
    },
    [currentQuestion, isAnswered, timeLeft, streak, answerQuestion, nextQuestion, finishQuiz, currentQuestionIndex, questions.length, originalIndexMap]
  );

  const startQuiz = useCallback(
    (category: Category, difficulty?: Difficulty) => {
      const categoryQuestions = getQuestionsByCategory(category);
      let filteredQuestions = categoryQuestions;

      if (difficulty && difficulty !== 'mixed') {
        filteredQuestions = categoryQuestions.filter((q) => q.difficulty === difficulty);
      }

      storeStartQuiz(filteredQuestions, category, difficulty || 'mixed');
      setSelectedAnswer(null);
      setIsAnswered(false);
      setIsCorrect(null);
    },
    [storeStartQuiz]
  );

  const handleResetQuiz = useCallback(() => {
    resetQuiz();
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsCorrect(null);
    setTimeLeft(0);
  }, [resetQuiz]);

  return {
    question: currentQuestion,
    options: displayOptions,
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
    resetQuiz: handleResetQuiz,
  };
}
