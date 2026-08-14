import React from 'react';
import { Info, AlertTriangle, CheckCircle2, AlertCircle } from 'lucide-react';

interface InlineAlertProps {
  type?: 'info' | 'warning' | 'success' | 'error';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const InlineAlert: React.FC<InlineAlertProps> = ({
  type = 'info',
  title,
  children,
  className = '',
}) => {
  const styles = {
    info: {
      bg: 'bg-accent-subtle border-accent/30 text-primary',
      icon: <Info className="w-4 h-4 text-accent shrink-0 mt-0.5" />,
    },
    warning: {
      bg: 'bg-warning-bg border-warning-border text-primary',
      icon: <AlertTriangle className="w-4 h-4 text-warning shrink-0 mt-0.5" />,
    },
    success: {
      bg: 'bg-success-bg border-success-border text-primary',
      icon: <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />,
    },
    error: {
      bg: 'bg-error-bg border-error-border text-primary',
      icon: <AlertCircle className="w-4 h-4 text-error shrink-0 mt-0.5" />,
    },
  };

  const selected = styles[type];

  return (
    <div className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs leading-relaxed ${selected.bg} ${className}`}>
      {selected.icon}
      <div className="flex-1">
        {title && <strong className="block font-semibold mb-0.5 text-primary">{title}</strong>}
        <div>{children}</div>
      </div>
    </div>
  );
};
