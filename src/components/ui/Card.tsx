import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated';
}

export function Card({ variant = 'default', className, children, ...props }: CardProps) {
  const variants = {
    default: 'surface-card',
    glass: 'glass rounded-[var(--radius-lg)]',
    elevated: 'bg-[var(--app-surface)] border border-[var(--app-border)] rounded-[var(--radius-lg)] shadow-[var(--shadow-elevated)]',
  };
  return (
    <div className={cn(variants[variant], className)} {...props}>
      {children}
    </div>
  );
}
