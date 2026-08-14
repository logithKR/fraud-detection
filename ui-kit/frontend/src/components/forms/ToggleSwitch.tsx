import React from 'react';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  className?: string;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({
  checked,
  onChange,
  label,
  className = '',
}) => {
  return (
    <label className={`inline-flex items-center gap-2.5 cursor-pointer text-xs font-sans text-primary ${className}`}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`w-9 h-5 flex items-center rounded-full p-0.5 transition-colors duration-200 ${
          checked ? 'bg-accent' : 'bg-elevated border border-border'
        }`}
      >
        <span
          className={`w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-200 ${
            checked ? 'translate-x-4' : 'translate-x-0'
          }`}
        />
      </button>
      {label && <span>{label}</span>}
    </label>
  );
};
