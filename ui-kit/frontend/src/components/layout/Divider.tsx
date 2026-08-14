import React from 'react';

interface DividerProps {
  label?: string;
  className?: string;
}

export const Divider: React.FC<DividerProps> = ({ label, className = '' }) => {
  return (
    <div className={`relative flex items-center my-4 ${className}`}>
      <div className="flex-grow border-t border-border" />
      {label && (
        <span className="flex-shrink mx-3 text-[10px] font-mono uppercase text-muted tracking-wider bg-surface px-2 border border-border rounded-full">
          {label}
        </span>
      )}
      <div className="flex-grow border-t border-border" />
    </div>
  );
};
