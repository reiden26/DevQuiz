'use client';

import { useMemo } from 'react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import { QuizSessionData } from '@/types';

interface CategoryRadarProps {
  scores?: QuizSessionData[] | null;
}

export function CategoryRadar({ scores }: CategoryRadarProps) {
  // Ensure scores is an array
  const safeScores = Array.isArray(scores) ? scores : [];

  const data = useMemo(() => {
    const categoryStats: Record<string, { total: number; count: number }> = {};

    safeScores.forEach((score) => {
      if (!categoryStats[score.category]) {
        categoryStats[score.category] = { total: 0, count: 0 };
      }
      categoryStats[score.category].total += score.accuracy;
      categoryStats[score.category].count += 1;
    });

    return Object.entries(categoryStats).map(([category, stat]) => ({
      category: category.charAt(0).toUpperCase() + category.slice(1),
      accuracy: Math.round(stat.total / stat.count),
      fullMark: 100,
    }));
  }, [safeScores]);

  if (data.length < 3) {
    return (
      <div className="flex h-64 items-center justify-center rounded-xl border border-zinc-200 dark:border-zinc-800">
        <p className="text-zinc-500 dark:text-zinc-400">
          Juega en al menos 3 categorías diferentes
        </p>
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid stroke="#374151" opacity={0.3} />
          <PolarAngleAxis
            dataKey="category"
            tick={{ fill: '#6b7280', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          <Radar
            name="Precisión"
            dataKey="accuracy"
            stroke="#8b5cf6"
            fill="#8b5cf6"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
