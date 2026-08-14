import React from 'react';
import { CheckCircle2, AlertCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useToastStore } from '../../store/toastStore';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-success shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-error shrink-0" />,
    warning: <AlertTriangle className="w-5 h-5 text-warning shrink-0" />,
    info: <Info className="w-5 h-5 text-accent shrink-0" />,
  };

  const borders = {
    success: 'border-success-border bg-surface text-primary',
    error: 'border-error-border bg-surface text-primary',
    warning: 'border-warning-border bg-surface text-primary',
    info: 'border-accent/30 bg-surface text-primary',
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-start gap-3 p-3.5 rounded-lg border text-sm shadow-xl backdrop-blur-md transition-all ${borders[toast.type]}`}
        >
          {icons[toast.type]}
          <span className="flex-1 font-medium text-xs">{toast.message}</span>
          <button onClick={() => removeToast(toast.id)} className="text-secondary hover:text-primary">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
