export type Category = 'javascript' | 'python' | 'sql' | 'git' | 'docker' | 'algorithms';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Question {
  id: string;
  category: Category;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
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

export interface UserStats {
  total_quizzes: number;
  best_score: number;
  avg_accuracy: number;
  max_streak: number;
  total_time: number;
}

export interface CategoryInfo {
  id: Category;
  name: string;
  icon: string;
  color: string;
  questionCount: number;
  avgDifficulty: Difficulty;
}
