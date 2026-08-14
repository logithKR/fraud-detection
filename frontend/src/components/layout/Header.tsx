import React from 'react';
import { StatusIndicator } from '../common/StatusIndicator';

interface HeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle, actions }) => {
  return (
    <header className="h-16 px-8 border-b border-border bg-surface/80 backdrop-blur-md flex items-center justify-between sticky top-0 z-30 transition-colors">
      <div>
        <h2 className="text-base font-bold text-primary tracking-tight flex items-center gap-3">
          {title}
        </h2>
        {subtitle && <p className="text-xs text-secondary font-normal">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-4">
        <StatusIndicator status="online" label="Agent Reactive Loop Active" />
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
};
