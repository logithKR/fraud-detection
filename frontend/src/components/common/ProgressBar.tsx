import React from 'react';

interface ProgressBarProps {
  value?: number;
  isIndeterminate?: boolean;
  label?: string;
  showPercent?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value = 0,
  isIndeterminate = false,
  label,
  showPercent = false,
}) => {
  return (
    <div className="w-full space-y-1.5">
      {(label || showPercent) && (
        <div className="flex justify-between text-xs text-secondary font-mono">
          {label && <span>{label}</span>}
          {showPercent && <span>{Math.round(value)}%</span>}
        </div>
      )}
      <div className="h-1.5 w-full bg-elevated rounded-full overflow-hidden border border-border relative">
        {isIndeterminate ? (
          <div className="h-full bg-accent rounded-full progress-indeterminate w-1/3" />
        ) : (
          <div
            className="h-full bg-accent rounded-full transition-all duration-300 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
          />
        )}
      </div>
    </div>
  );
};
