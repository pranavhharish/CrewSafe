import React from 'react';

interface CardProps {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  padding?: 'sm' | 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ title, subtitle, action, padding = 'md', className = '', children }, ref) => {
    const paddingClasses = {
      sm: 'p-3',
      md: 'p-4',
      lg: 'p-6',
    };

    return (
      <div
        ref={ref}
        className={`
          card-base
          ${paddingClasses[padding]}
          ${className}
        `}
      >
        {(title || subtitle || action) && (
          <div className="mb-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                {title && <h3 className="text-lg font-semibold text-neutral-900">{title}</h3>}
                {subtitle && <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>}
              </div>
              {action && <div>{action}</div>}
            </div>
          </div>
        )}
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

export default Card;
