import { opportunities } from '../lib/opportunities';
import { formatDzd } from '../lib/profit';

export function OpportunityGrid() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-8">
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-[0.4em] text-lime-200">
          High-yield Algeria plays
        </span>
        <h2 className="text-3xl font-semibold text-white">
          Pre-validated opportunities ready to deploy this month
        </h2>
        <p className="max-w-2xl text-sm text-slate-300">
          Each play is mapped to Algerian consumer demand, with recommended
          automation stacks and realistic daily demand so you can prioritise
          based on capital, talent, and time.
        </p>
      </header>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {opportunities.map((item) => (
          <article
            key={item.id}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/20 p-6 transition hover:-translate-y-1 hover:border-lime-400/50 hover:bg-lime-400/5"
          >
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                {item.growthChannel}
              </p>
              <h3 className="text-lg font-semibold text-white">{item.name}</h3>
              <p className="text-sm text-slate-300">{item.positioning}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs text-slate-200">
              <InfoTile label="Startup cost" value={formatDzd(item.startupCostDzd)} />
              <InfoTile label="Avg ticket" value={formatDzd(item.avgTicketDzd)} />
              <InfoTile label="Gross margin" value={`${Math.round(item.margin * 100)}%`} />
              <InfoTile label="Daily demand" value={`${item.dailyDemand} leads`} />
              <InfoTile label="Go-live" value={`${item.executionTimeDays} days`} />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Automation stack
              </p>
              <ul className="mt-2 flex flex-wrap gap-2 text-xs text-lime-200">
                {item.automationStack.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-lime-400/40 bg-lime-400/10 px-3 py-1"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

interface InfoTileProps {
  label: string;
  value: string;
}

function InfoTile({ label, value }: InfoTileProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-white/5 p-3">
      <p className="text-[10px] uppercase tracking-[0.3em] text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
