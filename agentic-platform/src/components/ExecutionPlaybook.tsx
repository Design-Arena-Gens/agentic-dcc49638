import { playbook } from '../lib/profit';

export function ExecutionPlaybook() {
  return (
    <section
      id="daily-playbook"
      className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-black p-8"
    >
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-[0.4em] text-lime-200">
          30-day operator sprint
        </span>
        <h2 className="text-3xl font-semibold text-white">
          Execute a profitable launch in three focused sprints
        </h2>
        <p className="max-w-2xl text-sm text-slate-300">
          Stick to the cadence. Complete each sprint sequentially and you&apos;ll
          launch high-quality assets, book early revenue, and compound leverage.
        </p>
      </header>
      <ol className="mt-8 grid gap-6 lg:grid-cols-3">
        {playbook.map((step, index) => (
          <li
            key={step.id}
            className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-black/40 p-6"
          >
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-lime-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-lime-200">
                Sprint {index + 1}
              </span>
              <span
                className={`text-xs uppercase tracking-[0.3em] ${
                  step.impact === 'high' ? 'text-lime-300' : 'text-slate-400'
                }`}
              >
                {step.impact} leverage
              </span>
            </div>
            <h3 className="text-lg font-semibold text-white">{step.title}</h3>
            <p className="text-sm text-slate-300">{step.description}</p>
            <div className="mt-auto">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Applies to
              </p>
              <ul className="mt-2 flex flex-wrap gap-2 text-xs text-lime-200">
                {step.channelIds.map((channel) => (
                  <li
                    key={channel}
                    className="rounded-full border border-lime-400/40 bg-lime-400/10 px-3 py-1 capitalize"
                  >
                    {formatChannel(channel)}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function formatChannel(value: string) {
  return value
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
