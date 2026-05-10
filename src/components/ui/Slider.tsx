'use client';

interface SliderProps {
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  step?: number;
  label?: string;
}

export function Slider({ value, onChange, min = 0, max = 100, step = 1, label }: SliderProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <div className="flex justify-between items-center">
          <span className="text-sm text-[var(--app-text-muted)]">{label}</span>
          <span className="text-sm font-medium text-[var(--app-text)]">{value}</span>
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
        style={{
          background: `linear-gradient(to right, var(--app-accent) 0%, var(--app-accent) ${((value - min) / (max - min)) * 100}%, var(--app-border-strong) ${((value - min) / (max - min)) * 100}%, var(--app-border-strong) 100%)`,
        }}
      />
    </div>
  );
}
