import React, { useState } from 'react';
import { X } from 'lucide-react';

interface AlertProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  message: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  (
    {
      type = 'info',
      title,
      message,
      dismissible = true,
      onDismiss,
      className = '',
    },
    ref
  ) => {
    const [isVisible, setIsVisible] = useState(true);

    const handleDismiss = () => {
      setIsVisible(false);
      onDismiss?.();
    };

    if (!isVisible) return null;

    const typeClasses = {
      info: 'bg-blue-50 border-blue-200 text-blue-800',
      success: 'bg-green-50 border-green-200 text-green-800',
      warning: 'bg-amber-50 border-amber-200 text-amber-800',
      error: 'bg-red-50 border-red-200 text-red-800',
    };

    const iconClasses = {
      info: 'text-blue-600',
      success: 'text-green-600',
      warning: 'text-amber-600',
      error: 'text-red-600',
    };

    const icons = {
      info: '©',
      success: '✓',
      warning: '⚠️',
      error: '✕',
    };

    return (
      <div
        ref={ref}
        role="alert"
        aria-live={type === 'error' ? 'assertive' : 'polite'}
        className={`
          card-base
          border
          p-4
          ${typeClasses[type]}
          ${className}
        `}
      >
        <div className="flex items-start gap-4">
          <span className={`text-xl flex-shrink-0 ${iconClasses[type]}`}>
            {icons[type]}
          </span>
          <div className="flex-1">
            {title && <h3 className="font-semibold mb-1">{title}</h3>}
            <p className="text-sm">{message}</p>
          </div>
          {dismissible && (
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 hover:opacity-70 transition-opacity"
              aria-label="Dismiss alert"
            >
              <X size={20} />
            </button>
          )}
        </div>
      </div>
    );
  }
);

Alert.displayName = 'Alert';

export default Alert;
