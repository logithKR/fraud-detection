import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export const TextInput: React.FC<TextInputProps> = ({
  label,
  error,
  icon,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-1 w-full text-xs font-sans">
      {label && <label className="block font-mono text-muted uppercase text-[11px] font-medium">{label}</label>}
      <div className="relative flex items-center">
        {icon && <span className="absolute left-3 text-muted pointer-events-none">{icon}</span>}
        <input
          className={`w-full py-2 bg-elevated border border-border rounded-lg text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors ${
            icon ? 'pl-9 pr-3' : 'px-3'
          } ${error ? 'border-error' : ''} ${className}`}
          {...props}
        />
      </div>
      {error && <span className="text-error text-[11px] font-mono block">{error}</span>}
    </div>
  );
};
