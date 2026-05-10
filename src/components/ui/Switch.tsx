'use client';
import { cn } from '@/lib/utils';

interface SwitchProps {
  checked: boolean;
  onChange: (v: boolean) => void;
  label?: string;
  className?: string;
}

export function Switch({ checked, onChange, label, className }: SwitchProps) {
  return (
    <label className={cn('flex items-center gap-3 cursor-pointer select-none', className)}>
      <div
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative w-10 h-5.5 rounded-full transition-colors duration-200',
          checked ? 'bg-[var(--app-accent)]' : 'bg-[var(--app-border-strong)]'
        )}
        style={{ height: '22px', width: '40px' }}
      >
        <span
          className={cn(
            'absolute top-[3px] w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200',
            checked ? 'translate-x-[20px]' : 'translate-x-[3px]'
          )}
        />
      </div>
      {label && <span className="text-sm text-[var(--app-text)]">{label}</span>}
    </label>
  );
}
