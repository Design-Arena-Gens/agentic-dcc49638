'use client';

interface SliderProps {
  min: number;
  max: number;
  step?: number;
  value: number;
  onValueChange: (next: number) => void;
  formatLabel?: (value: number) => string;
}

export function Slider({
  min,
  max,
  step = 1,
  value,
  onValueChange,
  formatLabel,
}: SliderProps) {
  return (
    <div className="flex flex-col gap-2">
      <input
        type="range"
        className="h-2 w-full rounded-full bg-slate-800 accent-lime-400"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onValueChange(Number(event.target.value))}
      />
      <div className="flex justify-between text-[10px] uppercase tracking-[0.3em] text-slate-500">
        <span>{formatLabel ? formatLabel(min) : min}</span>
        <span>{formatLabel ? formatLabel(max) : max}</span>
      </div>
    </div>
  );
}
