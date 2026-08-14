import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  icon?: React.ReactNode;
  placeholder?: string;
  className?: string;
}

export const Select: React.FC<SelectProps> = ({
  options,
  value,
  onChange,
  label,
  icon,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((opt) => opt.value === value) || options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-flex items-center" ref={containerRef}>
      {label && <span className="text-secondary font-mono text-[11px] mr-1.5 font-medium">{label}:</span>}

      <div className="relative">
        {/* Trigger Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className={`flex items-center justify-between gap-2 bg-surface hover:bg-elevated border border-border hover:border-border-hover rounded-lg text-xs font-mono text-primary px-3 py-1.5 transition-all shadow-sm cursor-pointer min-w-[130px] ${className}`}
        >
          <div className="flex items-center gap-2 truncate">
            {icon && <span className="text-secondary">{icon}</span>}
            <span className="truncate font-semibold">{selectedOption?.label}</span>
          </div>
          <ChevronDown className={`w-3.5 h-3.5 text-muted transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-accent' : ''}`} />
        </button>

        {/* Custom Pure White Dropdown Popup Menu */}
        {isOpen && (
          <div className="absolute left-0 mt-1.5 w-full min-w-[160px] bg-surface border border-border rounded-xl shadow-xl z-50 py-1.5 animate-fade-in font-mono text-xs overflow-hidden">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setIsOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left transition-colors ${
                    isSelected
                      ? 'bg-accent-subtle text-accent font-semibold'
                      : 'text-primary hover:bg-elevated'
                  }`}
                >
                  <span className="truncate">{opt.label}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-accent shrink-0" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
