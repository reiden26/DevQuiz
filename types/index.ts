export type Category = 'javascript' | 'python' | 'sql' | 'git' | 'docker' | 'algorithms';

export type Difficulty = 'beginner' | 'easy' | 'medium' | 'hard' | 'expert';

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  tags?: string[];
  timeLimit: number;
}

export interface QuizAnswer {
  questionId: string;
  selectedOption: number | null;
  isCorrect: boolean;
  timeUsed: number;
  points: number;
}

export interface QuizState {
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
}

export interface ScoreRecord {
  id: string;
  user_id: string | null;
  username: string | null;
  avatar_url: string | null;
  category: Category | string;
  difficulty: Difficulty | string;
  score: number;
  max_score: number;
  accuracy: number;
  correct_answers: number;
  total_questions: number;
  time_taken: number;
  streak_max: number;
  created_at: string;
}

export interface QuizSessionData {
  id?: string;
  user_id: string;
  category: string;
  difficulty: string;
  score: number;
  max_possible_score: number;
  correct_answers: number;
  total_questions: number;
  accuracy: number;
  time_taken: number;
  max_streak: number;
  answers: QuizSessionAnswer[];
  completed: boolean;
  created_at?: string;
}

export interface QuizSessionAnswer {
  questionId: string;
  selectedIndex: number | null;
  correct: boolean;
  timeUsed: number;
  points: number;
}

export interface UserCategoryStats {
  id: string;
  user_id: string;
  category: string;
  total_quizzes: number;
  total_correct: number;
  total_questions: number;
  best_score: number;
  best_accuracy: number;
  total_time_spent: number;
  last_played_at: string;
}

export interface UserStats {
  total_quizzes: number;
  best_score: number;
  avg_accuracy: number;
  max_streak: number;
  total_time: number;
}

export interface Profile {
  id: string;
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  created_at: string;
  updated_at: string;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
  color: string;
  questionCount: number;
  avgDifficulty: Difficulty;
}

export interface User {
  id: string;
  email: string;
  user_metadata: {
    name?: string;
    full_name?: string;
    avatar_url?: string;
    email?: string;
  };
}

export type DifficultyConfig = {
  label: string;
  color: string;
  timeLimit: number;
  basePoints: number;
  description: string;
  borderColor: string;
  bgColor: string;
  textColor: string;
};
