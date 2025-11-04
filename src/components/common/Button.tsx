import React from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  loading?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      loading = false,
      disabled = false,
      icon,
      children,
      onClick,
      type = 'button',
      className = '',
    },
    ref
  ) => {
    const baseClasses = 'btn-base font-medium transition-colors';

    const variantClasses = {
      primary:
        'bg-primary-600 text-white hover:bg-primary-500 disabled:bg-primary-300',
      secondary:
        'bg-neutral-200 text-neutral-900 hover:bg-neutral-300 disabled:bg-neutral-100',
      ghost:
        'bg-transparent text-primary-600 hover:bg-primary-100 disabled:text-primary-300',
      danger:
        'bg-red-600 text-white hover:bg-red-700 disabled:bg-red-400',
    };

    const sizeClasses = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-4 py-2 text-base',
      lg: 'px-6 py-3 text-lg',
    };

    const widthClass = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        type={type}
        onClick={onClick}
        disabled={disabled || loading}
        className={`
          ${baseClasses}
          ${variantClasses[variant]}
          ${sizeClasses[size]}
          ${widthClass}
          ${className}
        `}
        aria-busy={loading}
      >
        <span className="flex items-center justify-center gap-2">
          {loading && (
            <svg
              className="w-4 h-4 animate-spin"
              data-testid="loading-spinner"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
          )}
          {icon && !loading && <span>{icon}</span>}
          {children}
        </span>
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
