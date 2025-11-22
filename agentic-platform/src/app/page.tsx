import { Hero } from "../components/Hero";
import { ProfitEngine } from "../components/ProfitEngine";
import { OpportunityGrid } from "../components/OpportunityGrid";
import { ExecutionPlaybook } from "../components/ExecutionPlaybook";
import { GrowthStack } from "../components/GrowthStack";
import { FinalCallToAction } from "../components/FinalCallToAction";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(132,204,22,0.15),transparent_55%)]" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 sm:px-10 lg:px-16">
        <Hero />
        <ProfitEngine />
        <OpportunityGrid />
        <GrowthStack />
        <ExecutionPlaybook />
        <FinalCallToAction />
      </div>
      <footer className="border-t border-white/10 bg-black/50 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} DZD Profit Engine. Built for operators who ship.</p>
          <div className="flex flex-wrap gap-4">
            <a className="transition hover:text-lime-300" href="#profit-engine">
              Simulator
            </a>
            <a className="transition hover:text-lime-300" href="#daily-playbook">
              Playbook
            </a>
            <a
              className="transition hover:text-lime-300"
              href="mailto:ops@dzprofitengine.com"
            >
              ops@dzprofitengine.com
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
