import { create } from 'zustand';
import { Question, QuizAnswer, Category, Difficulty } from '@/types';
import { shuffleArray } from '@/lib/utils';

interface QuizState {
  currentQuestionIndex: number;
  questions: Question[];
  answers: QuizAnswer[];
  score: number;
  streak: number;
  maxStreak: number;
  startTime: number | null;
  isFinished: boolean;
  category: Category | null;
  difficulty: Difficulty | 'mixed' | null;

  // Actions
  startQuiz: (questions: Question[], category: Category, difficulty: Difficulty | 'mixed') => void;
  answerQuestion: (answer: QuizAnswer) => void;
  nextQuestion: () => void;
  finishQuiz: () => void;
  resetQuiz: () => void;

  // Derived
  currentQuestion: Question | null;
  isLastQuestion: boolean;
  accuracy: number;
  totalTime: number;
}

const initialState = {
  currentQuestionIndex: 0,
  questions: [],
  answers: [],
  score: 0,
  streak: 0,
  maxStreak: 0,
  startTime: null,
  isFinished: false,
  category: null,
  difficulty: null,
};

export const useQuizStore = create<QuizState>((set, get) => ({
  ...initialState,

  currentQuestion: null,
  isLastQuestion: false,
  accuracy: 0,
  totalTime: 0,

  startQuiz: (questions, category, difficulty) => {
    const shuffledQuestions = shuffleArray(questions).slice(0, 10); // 10 questions per quiz
    set({
      ...initialState,
      questions: shuffledQuestions,
      category,
      difficulty,
      startTime: Date.now(),
    });
  },

  answerQuestion: (answer) => {
    const state = get();
    const newAnswers = [...state.answers, answer];
    const newStreak = answer.isCorrect ? state.streak + 1 : 0;
    const newMaxStreak = Math.max(state.maxStreak, newStreak);
    const newScore = state.score + answer.points;

    set({
      answers: newAnswers,
      score: newScore,
      streak: newStreak,
      maxStreak: newMaxStreak,
    });
  },

  nextQuestion: () => {
    const state = get();
    const nextIndex = state.currentQuestionIndex + 1;

    if (nextIndex >= state.questions.length) {
      set({ isFinished: true });
    } else {
      set({ currentQuestionIndex: nextIndex });
    }
  },

  finishQuiz: () => {
    set({ isFinished: true });
  },

  resetQuiz: () => {
    set(initialState);
  },
}));

// Selector hooks for derived state
export function useCurrentQuestion() {
  return useQuizStore((state) =>
    state.questions[state.currentQuestionIndex] || null
  );
}

export function useQuizProgress() {
  return useQuizStore((state) => ({
    current: state.currentQuestionIndex + 1,
    total: state.questions.length,
    percentage: ((state.currentQuestionIndex + 1) / state.questions.length) * 100,
  }));
}

export function useQuizAccuracy() {
  return useQuizStore((state) => {
    if (state.answers.length === 0) return 0;
    const correct = state.answers.filter((a) => a.isCorrect).length;
    return Math.round((correct / state.answers.length) * 100);
  });
}

export function useTotalTime() {
  return useQuizStore((state) => {
    if (!state.startTime) return 0;
    return Math.floor((Date.now() - state.startTime) / 1000);
  });
}
