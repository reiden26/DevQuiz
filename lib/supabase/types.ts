export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      scores: {
        Row: {
          id: string;
          user_id: string | null;
          username: string | null;
          avatar_url: string | null;
          category: string;
          difficulty: string;
          score: number;
          max_score: number;
          accuracy: number;
          correct_answers: number;
          total_questions: number;
          time_taken: number;
          streak_max: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          username?: string | null;
          avatar_url?: string | null;
          category: string;
          difficulty: string;
          score?: number;
          max_score: number;
          accuracy: number;
          correct_answers: number;
          total_questions: number;
          time_taken: number;
          streak_max?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string | null;
          username?: string | null;
          avatar_url?: string | null;
          category?: string;
          difficulty?: string;
          score?: number;
          max_score?: number;
          accuracy?: number;
          correct_answers?: number;
          total_questions?: number;
          time_taken?: number;
          streak_max?: number;
          created_at?: string;
        };
      };
    };
    Views: {
      leaderboard: {
        Row: {
          position: number | null;
          id: string | null;
          username: string | null;
          avatar_url: string | null;
          category: string | null;
          difficulty: string | null;
          score: number | null;
          accuracy: number | null;
          time_taken: number | null;
          created_at: string | null;
        };
      };
    };
    Functions: {
      get_user_stats: {
        Args: {
          p_user_id: string;
        };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

export type Tables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Row'];
export type Insertables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Insert'];
export type Updateables<T extends keyof Database['public']['Tables']> =
  Database['public']['Tables'][T]['Update'];
