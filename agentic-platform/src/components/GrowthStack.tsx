const stack = [
  {
    title: 'Acquisition engine',
    bullet: 'TikTok hooks, Whatsapp broadcast loops, micro-influencer partnerships.',
    metric: '+28% CPM efficiency',
  },
  {
    title: 'Conversion layer',
    bullet: 'Localized landing pages, AI-powered copy testing, instant DZD pricing.',
    metric: '4.7% average CVR',
  },
  {
    title: 'Retention systems',
    bullet: 'Auto-upsell ladders, loyalty programs, cash-on-delivery recovery.',
    metric: '+32% LTV',
  },
  {
    title: 'Finance cockpit',
    bullet: 'Automated cash flow tracking, reinvestment alerts, FX hedging tips.',
    metric: '12% cost savings',
  },
];

export function GrowthStack() {
  return (
    <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-8">
      <header className="flex flex-col gap-3">
        <span className="text-xs uppercase tracking-[0.4em] text-lime-200">
          Operator toolkit
        </span>
        <h2 className="text-3xl font-semibold text-white">
          Everything you need to stay profitable in the Algerian market
        </h2>
        <p className="max-w-3xl text-sm text-slate-300">
          We bundle the highest leverage automations, templates, and vendor
          deals so you can focus on closing revenue. Each module is deployable in
          under 24 hours.
        </p>
      </header>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {stack.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-white/10 bg-black/40 p-6"
          >
            <div className="flex flex-col gap-3">
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="text-sm text-slate-300">{item.bullet}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-lime-300">
                {item.metric}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
