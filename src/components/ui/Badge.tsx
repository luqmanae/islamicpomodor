import { cn } from '@/lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'soft' | 'outline';
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  const variants = {
    default: 'bg-[var(--app-accent)] text-[var(--app-accent-fg)]',
    soft: 'bg-[var(--app-accent-muted)] text-[var(--app-accent)]',
    outline: 'border border-[var(--app-border-strong)] text-[var(--app-text-muted)]',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
