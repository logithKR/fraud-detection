import React from 'react';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  return (
    <div className="space-y-1 w-full text-xs font-sans">
      {label && <label className="block font-mono text-muted uppercase text-[11px] font-medium">{label}</label>}
      <textarea
        className={`w-full px-3 py-2 bg-elevated border border-border rounded-lg text-primary placeholder-muted focus:outline-none focus:border-accent transition-colors ${
          error ? 'border-error' : ''
        } ${className}`}
        {...props}
      />
      {error && <span className="text-error text-[11px] font-mono block">{error}</span>}
    </div>
  );
};
