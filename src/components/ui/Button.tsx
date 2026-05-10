'use client';
import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline' | 'soft' | 'icon';
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none outline-none';

    const variants = {
      primary: 'bg-[var(--app-accent)] text-[var(--app-accent-fg)] hover:opacity-90 active:scale-[0.97] rounded-[var(--radius-md)]',
      ghost: 'text-[var(--app-text-muted)] hover:text-[var(--app-text)] hover:bg-[var(--app-accent-muted)] rounded-[var(--radius-md)]',
      outline: 'border border-[var(--app-border-strong)] text-[var(--app-text)] hover:bg-[var(--app-accent-muted)] rounded-[var(--radius-md)]',
      soft: 'bg-[var(--app-accent-muted)] text-[var(--app-accent)] hover:bg-[var(--app-accent)] hover:text-[var(--app-accent-fg)] rounded-[var(--radius-md)]',
      icon: 'text-[var(--app-text-muted)] hover:text-[var(--app-text)] hover:bg-[var(--app-surface-2)] rounded-[var(--radius-sm)]',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-xs',
      md: 'px-4 py-2 text-sm',
      lg: 'px-5 py-2.5 text-sm',
      xl: 'px-7 py-3.5 text-base',
    };

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
