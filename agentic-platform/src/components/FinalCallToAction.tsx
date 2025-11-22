export function FinalCallToAction() {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-lime-300/40 bg-gradient-to-r from-lime-400/20 via-lime-500/10 to-emerald-500/30 p-10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,197,94,0.25),transparent_60%)] blur-3xl" />
      <div className="relative flex flex-col gap-6 text-slate-950">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-900">
          Ready to monetise today?
        </p>
        <h2 className="text-3xl font-semibold">
          Plug into the DZD Profit Engine, get your first sales within the week,
          and reinvest with confidence.
        </h2>
        <p className="max-w-2xl text-sm text-slate-900/80">
          Download the playbook, access automation templates, and book a launch
          session with our operator network. We handle pricing, compliance, and
          growth loops so you can focus on closing.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-lime-200 transition hover:bg-slate-900"
            href="https://cal.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book launch session
          </a>
          <a
            className="inline-flex items-center justify-center rounded-full border border-slate-900 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:border-white hover:bg-white/20"
            href="https://notion.so"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download execution playbook
          </a>
        </div>
        <dl className="grid gap-6 text-xs text-slate-900/80 sm:grid-cols-3">
          <div>
            <dt className="uppercase tracking-[0.3em]">Support</dt>
            <dd className="mt-1 font-semibold">Operator community with weekly deal flow</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.3em]">Payments</dt>
            <dd className="mt-1 font-semibold">Stripe Atlas + local COD partners</dd>
          </div>
          <div>
            <dt className="uppercase tracking-[0.3em]">Guarantee</dt>
            <dd className="mt-1 font-semibold">Launch or we work for free until profitable</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
