'use client';

interface TogglePillProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function TogglePill({ label, active, onClick }: TogglePillProps) {
  return (
    <button
      className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] transition ${
        active
          ? 'border-lime-300/70 bg-lime-500/10 text-lime-200'
          : 'border-white/10 text-slate-300 hover:border-white/40 hover:text-white'
      }`}
      onClick={onClick}
      type="button"
    >
      {label}
    </button>
  );
}
