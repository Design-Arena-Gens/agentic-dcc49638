'use client';

import {
  Line,
  LineChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { DailyProfit } from '../lib/dashboard';
import { formatDzd } from '../lib/profit';

interface DailyProfitChartProps {
  data: DailyProfit[];
}

export function DailyProfitChart({ data }: DailyProfitChartProps) {
  return (
    <div className="h-80 w-full">
      <ResponsiveContainer>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 6" stroke="#1f2937" />
          <XAxis
            dataKey="date"
            stroke="#94a3b8"
            tickFormatter={(value) => value.slice(5)}
          />
          <YAxis
            stroke="#94a3b8"
            tickFormatter={(value) => `${Math.round(value / 1000)}k`}
          />
          <Tooltip
            formatter={(value: number) => formatDzd(value)}
            labelFormatter={(value) => new Date(value).toLocaleDateString('en-US')}
            contentStyle={{
              backgroundColor: '#020617',
              borderRadius: '16px',
              border: '1px solid rgba(148,163,184,0.4)',
              color: '#f8fafc',
            }}
          />
          <Line
            type="monotone"
            dataKey="profit"
            stroke="#bef264"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#38bdf8"
            strokeDasharray="5 7"
            strokeWidth={1.5}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
