-- Tabla de scores
CREATE TABLE public.scores (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  username TEXT,
  avatar_url TEXT,
  category TEXT NOT NULL CHECK (category IN ('javascript', 'python', 'sql', 'git', 'docker', 'algorithms')),
  difficulty TEXT NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard', 'mixed')),
  score INTEGER NOT NULL DEFAULT 0,
  max_score INTEGER NOT NULL,
  accuracy NUMERIC(5, 2) NOT NULL,
  correct_answers INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  time_taken INTEGER NOT NULL,
  streak_max INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices para queries del leaderboard
CREATE INDEX scores_score_idx ON public.scores (score DESC);
CREATE INDEX scores_category_idx ON public.scores (category);
CREATE INDEX scores_user_id_idx ON public.scores (user_id);
CREATE INDEX scores_created_at_idx ON public.scores (created_at DESC);

-- RLS policies
ALTER TABLE public.scores ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Scores are viewable by everyone"
  ON public.scores FOR SELECT USING (true);

CREATE POLICY "Anyone can insert scores"
  ON public.scores FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can update their own scores"
  ON public.scores FOR UPDATE USING (auth.uid() = user_id);

-- Vista para leaderboard global (top 100)
CREATE VIEW public.leaderboard AS
  SELECT
    ROW_NUMBER() OVER (ORDER BY score DESC) AS position,
    id,
    username,
    avatar_url,
    category,
    difficulty,
    score,
    accuracy,
    time_taken,
    created_at
  FROM public.scores
  ORDER BY score DESC
  LIMIT 100;

-- Función para estadísticas del usuario
CREATE OR REPLACE FUNCTION get_user_stats(p_user_id UUID)
RETURNS JSON AS $$
  SELECT json_build_object(
    'total_quizzes', COUNT(*),
    'best_score', MAX(score),
    'avg_accuracy', ROUND(AVG(accuracy)::NUMERIC, 2),
    'max_streak', MAX(streak_max),
    'total_time', SUM(time_taken)
  )
  FROM public.scores
  WHERE user_id = p_user_id;
$$ LANGUAGE SQL SECURITY DEFINER;
