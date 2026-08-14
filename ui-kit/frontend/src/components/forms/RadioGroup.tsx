import React from 'react';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
}

interface RadioGroupProps {
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  name?: string;
}

export const RadioGroup: React.FC<RadioGroupProps> = ({
  options,
  value,
  onChange,
  label,
}) => {
  return (
    <div className="space-y-2 text-xs font-sans">
      {label && <label className="block font-mono text-muted uppercase text-[11px] font-medium">{label}</label>}
      <div className="space-y-2">
        {options.map((opt) => {
          const isSelected = opt.value === value;
          return (
            <label
              key={opt.value}
              onClick={() => onChange(opt.value)}
              className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-accent-subtle border-accent text-primary'
                  : 'bg-surface border-border hover:bg-elevated'
              }`}
            >
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center mt-0.5 shrink-0 ${
                isSelected ? 'border-accent bg-accent' : 'border-muted'
              }`}>
                {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
              </div>

              <div>
                <span className="font-semibold text-primary block leading-tight">{opt.label}</span>
                {opt.description && <span className="text-[11px] text-secondary mt-0.5 block">{opt.description}</span>}
              </div>
            </label>
          );
        })}
      </div>
    </div>
  );
};
