import { createBrowserClient } from '@supabase/ssr';
import { Database } from './types';

// Cliente del navegador usando @supabase/ssr para manejo correcto de cookies
export const supabase = createBrowserClient<Database>(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export type SupabaseClient = typeof supabase;
