import React from 'react';
import { CheckSquare, Square } from 'lucide-react';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  checked,
  onChange,
  label,
  className = '',
}) => {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`inline-flex items-center gap-2 text-xs font-sans text-primary select-none cursor-pointer ${className}`}
    >
      {checked ? (
        <CheckSquare className="w-4 h-4 text-accent shrink-0" />
      ) : (
        <Square className="w-4 h-4 text-muted shrink-0" />
      )}
      {label && <span>{label}</span>}
    </button>
  );
};
