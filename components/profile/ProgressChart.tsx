'use client';

import { useMemo } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { QuizSessionData } from '@/types';
import { formatDate } from '@/lib/utils';

interface ProgressChartProps {
  scores?: QuizSessionData[] | null;
}

export function ProgressChart({ scores }: ProgressChartProps) {
  // Ensure scores is an array
  const safeScores = Array.isArray(scores) ? scores : [];

  const data = useMemo(() => {
    return [...safeScores]
      .filter((s) => s.created_at) // Only include sessions with created_at
      .sort((a, b) => new Date(a.created_at!).getTime() - new Date(b.created_at!).getTime())
      .map((score, index) => ({
        quiz: `#${index + 1}`,
        score: score.score,
        accuracy: score.accuracy,
        date: formatDate(score.created_at!),
      }));
  }, [safeScores]);

  if (safeScores.length < 2) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800">
        <p className="text-zinc-500 dark:text-zinc-400">Juega más quizzes para ver tu progreso</p>
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
          <XAxis
            dataKey="quiz"
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: '#1f2937',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
            formatter={(value: number, name: string, props: any) => {
              if (name === 'score') return [`${value} pts`, 'Puntuación'];
              return [`${value}%`, 'Precisión'];
            }}
            labelFormatter={(label: string, payload: any) => {
              if (payload && payload[0]) {
                return payload[0].payload.date;
              }
              return label;
            }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#8b5cf6"
            strokeWidth={2}
            dot={{ fill: '#8b5cf6', strokeWidth: 2 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="accuracy"
            stroke="#22c55e"
            strokeWidth={2}
            dot={{ fill: '#22c55e', strokeWidth: 2 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
