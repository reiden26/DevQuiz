'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { QuizAnswer } from '@/types';

interface BreakdownChartProps {
  answers: QuizAnswer[];
}

export function BreakdownChart({ answers }: BreakdownChartProps) {
  const correct = answers.filter((a) => a.isCorrect).length;
  const incorrect = answers.filter((a) => !a.isCorrect && a.selectedOption !== null).length;
  const timeout = answers.filter((a) => a.selectedOption === null).length;

  const data = [
    { name: 'Correctas', value: correct, color: '#22c55e' },
    { name: 'Incorrectas', value: incorrect, color: '#ef4444' },
    { name: 'Timeout', value: timeout, color: '#f59e0b' },
  ].filter((d) => d.value > 0);

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
