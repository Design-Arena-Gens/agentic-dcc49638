'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMemo, useState } from 'react';
import { Slider } from './Slider';
import {
  defaultStreams,
  formatDzd,
  recommendedDailyActions,
  simulateMonthlyForecast,
} from '../lib/profit';
import { TogglePill } from './TogglePill';

const executionLevels = [
  { value: 0.5 as const, label: 'Lean (solo founder)' },
  { value: 0.75 as const, label: 'Focused (core team)' },
  { value: 1 as const, label: 'Aggressive (full-time)' },
];

const tooltips: Record<string, string> = {
  capital:
    'Starting liquid capital dedicated to growth experimentation, denominated in DZD.',
  automation:
    'Automation stack maturity. The more automation, the higher your leverage per active stream.',
  execution:
    "Execution intensity measures how aggressively you'll ship offers, content, and distribution.",
};

export function ProfitEngine() {
  const [capital, setCapital] = useState(250_000);
  const [automation, setAutomation] = useState(0.6);
  const [executionIntensity, setExecutionIntensity] = useState<
    0.5 | 0.75 | 1
  >(0.75);
  const [streams, setStreams] = useState(() =>
    defaultStreams.map((stream) => ({ ...stream, active: true })),
  );

  const forecast = useMemo(
    () =>
      simulateMonthlyForecast({
        capitalDzd: capital,
        automationLevel: automation,
        executionIntensity,
        streams,
      }),
    [capital, automation, executionIntensity, streams],
  );

  const monthlyProfit = forecast.at(0)?.profit ?? 0;
  const targetDailyProfit = Math.round(monthlyProfit / 30);
  const actions = recommendedDailyActions(targetDailyProfit);

  return (
    <section
      id="profit-engine"
      className="flex flex-col gap-8 rounded-3xl border border-white/10 bg-slate-900/70 p-8 backdrop-blur"
    >
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-semibold text-white">
            Profit engine simulator
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Tune growth levers to benchmark your daily profit in Algerian dinars.
            Include only the revenue streams you can execute this quarter, then
            export the action plan below.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-slate-900 px-4 py-2 text-right text-sm text-slate-200">
          <p className="uppercase tracking-[0.3em] text-xs text-slate-400">
            Daily profit (month 1)
          </p>
          <p className="text-2xl font-semibold text-lime-300">
            {formatDzd(targetDailyProfit)}
          </p>
        </div>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <ControlCard
          title="Capital allocation"
          tooltip={tooltips.capital}
          value={capital}
          onChange={setCapital}
          min={50_000}
          max={1_000_000}
          step={10_000}
          formatter={(value) => formatDzd(value)}
        />
        <ControlCard
          title="Automation maturity"
          tooltip={tooltips.automation}
          value={automation}
          onChange={setAutomation}
          min={0}
          max={1}
          step={0.05}
          formatter={(value) => `${Math.round(value * 100)}%`}
        />
      </div>

      <div className="rounded-2xl border border-white/10 bg-slate-900 px-6 py-4">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Execution intensity
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {executionLevels.map((level) => (
            <TogglePill
              key={level.value}
              active={executionIntensity === level.value}
              label={level.label}
              onClick={() => setExecutionIntensity(level.value)}
            />
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Active revenue streams
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {streams.map((stream) => (
            <button
              key={stream.id}
              className={`rounded-2xl border px-4 py-3 text-left transition ${
                stream.active
                  ? 'border-lime-300/60 bg-lime-500/10 text-white'
                  : 'border-white/10 bg-transparent text-slate-400 hover:border-white/30 hover:text-slate-200'
              }`}
              onClick={() =>
                setStreams((prev) =>
                  prev.map((item) =>
                    item.id === stream.id
                      ? { ...item, active: !item.active }
                      : item,
                  ),
                )
              }
            >
              <p className="text-sm font-semibold">{stream.label}</p>
              <p className="mt-2 text-xs text-slate-300">
                Avg ticket {formatDzd(stream.avgTicketDzd)} · Margin{' '}
                {Math.round(stream.margin * 100)}%
              </p>
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-white/10 bg-black/30 p-6">
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
            Six-month forecast
          </p>
          <div className="relative mt-6 h-72 w-full">
            <ResponsiveContainer>
              <AreaChart data={forecast}>
                <defs>
                  <linearGradient id="profitGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#bef264" stopOpacity={0.9} />
                    <stop offset="95%" stopColor="#bef264" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 6" stroke="#1f2937" />
                <XAxis dataKey="month" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `${Math.round(value / 1000)}k`} />
                <Tooltip
                  cursor={{ stroke: '#22d3ee', strokeWidth: 1 }}
                  formatter={(value: number) => formatDzd(value)}
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderRadius: '16px',
                    border: '1px solid rgba(148,163,184,0.4)',
                    color: '#f8fafc',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="profit"
                  stroke="#bef264"
                  strokeWidth={2.4}
                  fill="url(#profitGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="cumulativeProfit"
                  stroke="#22d3ee"
                  fillOpacity={0}
                  strokeDasharray="5 7"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
            {forecast.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-slate-950/80 text-sm text-slate-400">
                Activate at least one revenue stream to simulate profits.
              </div>
            )}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <p className="uppercase tracking-[0.4em] text-xs text-slate-400">
              Key metrics
            </p>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li className="flex items-center justify-between">
                <span>Month-one revenue</span>
                <span className="font-semibold text-white">
                  {formatDzd(forecast.at(0)?.revenue ?? 0)}
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Month-one reinvestment</span>
                <span className="font-semibold text-white">
                  {formatDzd(Math.round((forecast.at(0)?.profit ?? 0) * 0.22))}
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Available capital (month two)</span>
                <span className="font-semibold text-white">
                  {formatDzd(forecast.at(1)?.availableCapital ?? capital)}
                </span>
              </li>
              <li className="flex items-center justify-between">
                <span>Six-month cumulative profit</span>
                <span className="font-semibold text-lime-300">
                  {formatDzd(forecast.at(-1)?.cumulativeProfit ?? 0)}
                </span>
              </li>
            </ul>
          </div>
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <p className="uppercase tracking-[0.4em] text-xs text-slate-400">
              Daily action stack
            </p>
            <ul className="mt-4 space-y-4 text-sm text-slate-200">
              {actions.map((action) => (
                <li key={action.label}>
                  <p className="font-semibold text-white">{action.label}</p>
                  <p className="text-xs text-slate-400">{action.instructions}</p>
                  <p className="mt-2 text-xs text-lime-300">
                    Target: {action.value} / day
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ControlCardProps {
  title: string;
  tooltip: string;
  value: number;
  onChange: (next: number) => void;
  min: number;
  max: number;
  step: number;
  formatter: (value: number) => string;
}

function ControlCard({
  title,
  tooltip,
  value,
  onChange,
  min,
  max,
  step,
  formatter,
}: ControlCardProps) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-slate-900/70 p-6">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          {title}
        </p>
        <p className="mt-2 text-sm text-slate-300">{tooltip}</p>
      </div>
      <div className="flex items-center justify-between">
        <p className="text-2xl font-semibold text-white">{formatter(value)}</p>
        <div className="text-[10px] font-semibold uppercase tracking-[0.3em] text-slate-400">
          Range {formatter(min)} – {formatter(max)}
        </div>
      </div>
      <Slider
        min={min}
        max={max}
        step={step}
        value={value}
        onValueChange={onChange}
        formatLabel={formatter}
      />
    </div>
  );
}
