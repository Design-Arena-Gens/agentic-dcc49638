export function Hero() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-lime-400/10 via-transparent to-teal-500/10 p-10 shadow-xl">
      <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_60%)] blur-3xl" />
      <div className="relative flex flex-col gap-6">
        <span className="w-fit rounded-full border border-lime-400/40 bg-black/40 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-lime-300">
          Algeria-first launch system
        </span>
        <h1 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Spin up profitable revenue streams in <span className="text-lime-300">DZD</span>{" "}
          before the week ends.
        </h1>
        <p className="max-w-2xl text-pretty text-lg text-slate-200">
          Validate demand, price in dinars, and execute daily actions with an
          operator-ready control center. Built for founders targeting Algeria&apos;s
          fast-growing online economy.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#profit-engine"
            className="inline-flex items-center justify-center rounded-full bg-lime-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-lime-300"
          >
            Launch my DZD engine
          </a>
          <a
            href="#daily-playbook"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:border-lime-300/60 hover:text-lime-200"
          >
            View 30-day playbook
          </a>
        </div>
        <dl className="grid gap-6 text-sm text-slate-200 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Launch time
            </dt>
            <dd className="mt-2 text-2xl font-semibold text-white">72 hours</dd>
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Target daily profit
            </dt>
            <dd className="mt-2 text-2xl font-semibold text-lime-300">
              45,000 DZD
            </dd>
          </div>
          <div className="rounded-2xl border border-white/5 bg-white/5 p-4">
            <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">
              Market coverage
            </dt>
            <dd className="mt-2 text-2xl font-semibold text-white">
              12 high-yield niches
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
