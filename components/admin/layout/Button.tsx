'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type AdminButtonSize = 'sm' | 'md' | 'lg';

export interface AdminButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Optional text label; if omitted, renders `children`. */
  label?: string;
  /** When true, fills the button like the active sidebar pill; otherwise outline only. */
  active?: boolean;
  size?: AdminButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isLoading?: boolean;
  fullWidth?: boolean;
}

const sizeStyles: Record<AdminButtonSize, string> = {
  sm: 'h-7 px-5 min-w-[112px] text-[12px] gap-1.5',
  md: 'h-8 px-7 min-w-[144px] text-[12.5px] gap-2',
  lg: 'h-9 px-9 min-w-[168px] text-[13.5px] gap-2',
};

export const Button = React.forwardRef<HTMLButtonElement, AdminButtonProps>(
  (
    {
      label,
      children,
      active = false,
      size = 'md',
      leftIcon,
      rightIcon,
      isLoading = false,
      fullWidth = false,
      type = 'button',
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const content = label ?? children;

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        aria-pressed={active}
        className={cn(
          'inline-flex items-center justify-center rounded-full border',
          'font-label leading-none tracking-[-0.01em] whitespace-nowrap select-none',
          'transition-all duration-state-change ease-state-change',
          'active:scale-[0.985]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary/50 dark:focus-visible:ring-dark-accent-blue/60 focus-visible:ring-offset-2 focus-visible:ring-offset-light-surface-secondary dark:focus-visible:ring-offset-dark-surface',
          'disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
          active
            ? 'bg-[#0F1420] border-[#0F1420] text-white font-semibold shadow-sm dark:bg-dark-primary dark:border-dark-primary dark:text-white'
            : 'bg-transparent border-slate-300 text-slate-600 font-medium hover:border-[#0F1420] hover:text-[#0F1420] dark:border-dark-border dark:text-dark-on-surface-muted dark:hover:border-dark-primary dark:hover:text-dark-on-surface',
          sizeStyles[size],
          fullWidth ? 'w-full' : 'w-auto',
          className
        )}
        {...props}
      >
        {isLoading ? (
          <svg
            className="w-3.5 h-3.5 animate-spin shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-90"
              fill="currentColor"
              d="M4 12a8 8 0 0 1 8-8v3a5 5 0 0 0-5 5H4z"
            />
          </svg>
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        {content && <span>{content}</span>}
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
