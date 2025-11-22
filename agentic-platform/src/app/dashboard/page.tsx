import Link from 'next/link';
import { DailyProfitChart } from '../../components/DailyProfitChart';
import { experiments, sampleDailyProfits } from '../../lib/dashboard';
import { formatDzd } from '../../lib/profit';

export default function DashboardPage() {
  const today = sampleDailyProfits.at(-1);

  return (
    <main className="min-h-screen bg-slate-950 pb-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 pb-12 pt-16 sm:px-10 lg:px-16">
        <header className="flex flex-col gap-4">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.3em] text-slate-400 transition hover:text-lime-300"
          >
            ← Back to launchpad
          </Link>
          <h1 className="text-4xl font-semibold text-white">Operator cockpit</h1>
          <p className="max-w-2xl text-sm text-slate-300">
            Daily profitability snapshot for active revenue streams. Track cash
            flow, reinvestment capacity, and experiment velocity to keep your DZD
            engine compounding.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-3">
          <MetricCard
            label="Today's profit"
            value={formatDzd(today?.profit ?? 0)}
            caption="Net after cost of goods and acquisition"
          />
          <MetricCard
            label="Run-rate revenue"
            value={formatDzd((today?.revenue ?? 0) * 30)}
            caption="Projected monthly at current cadence"
          />
          <MetricCard
            label="Growth reinvestment"
            value={formatDzd(Math.round((today?.profit ?? 0) * 0.25))}
            caption="Allocate 25% of profit into new experiments"
          />
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
          <header className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-[0.3em] text-lime-200">
              Profitability trend
            </span>
            <h2 className="text-2xl font-semibold text-white">
              Daily revenue vs. net profit (DZD)
            </h2>
          </header>
          <div className="mt-6">
            <DailyProfitChart data={sampleDailyProfits} />
          </div>
        </section>

        <section className="rounded-3xl border border-white/10 bg-slate-900/60 p-8">
          <header className="flex flex-col gap-2">
            <span className="text-xs uppercase tracking-[0.3em] text-lime-200">
              Experiment pipeline
            </span>
            <h2 className="text-2xl font-semibold text-white">
              What is driving tomorrow&apos;s profits
            </h2>
          </header>
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/5">
            <table className="min-w-full divide-y divide-white/5 text-sm text-slate-200">
              <thead className="bg-white/5 text-xs uppercase tracking-[0.2em] text-slate-400">
                <tr>
                  <th className="px-4 py-3 text-left">Hypothesis</th>
                  <th className="px-4 py-3 text-left">Owner</th>
                  <th className="px-4 py-3 text-left">Target metric</th>
                  <th className="px-4 py-3 text-left">Uplift</th>
                  <th className="px-4 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {experiments.map((experiment) => (
                  <tr key={experiment.id} className="hover:bg-white/5">
                    <td className="px-4 py-4 text-slate-100">
                      <div className="font-semibold text-white">
                        {experiment.hypothesis}
                      </div>
                      <div className="text-xs text-slate-400">
                        Started {new Date(experiment.startDate).toLocaleDateString('en-US')}
                      </div>
                    </td>
                    <td className="px-4 py-4">{experiment.owner}</td>
                    <td className="px-4 py-4">{experiment.targetMetric}</td>
                    <td className="px-4 py-4 text-lime-300">{experiment.uplift}</td>
                    <td className="px-4 py-4">
                      <StatusPill status={experiment.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}

interface MetricCardProps {
  label: string;
  value: string;
  caption: string;
}

function MetricCard({ label, value, caption }: MetricCardProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
      <p className="mt-3 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-400">{caption}</p>
    </div>
  );
}

interface StatusPillProps {
  status: 'Active' | 'Queued' | 'Done';
}

function StatusPill({ status }: StatusPillProps) {
  const colours: Record<StatusPillProps['status'], string> = {
    Active: 'bg-lime-400/20 text-lime-200 border-lime-300/50',
    Queued: 'bg-slate-500/20 text-slate-200 border-white/20',
    Done: 'bg-sky-400/20 text-sky-200 border-sky-300/40',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] ${colours[status]}`}
    >
      {status}
    </span>
  );
}
