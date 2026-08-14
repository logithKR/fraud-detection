import React from 'react';
import { Card } from '../common/Card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface MetricsCardProps {
  label: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: React.ReactNode;
}

export const MetricsCard: React.FC<MetricsCardProps> = ({
  label,
  value,
  change,
  isPositive = true,
  icon,
}) => {
  return (
    <Card className="flex flex-col justify-between space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-[11px] font-mono text-muted uppercase tracking-wider font-semibold">
          {label}
        </span>
        {icon && <div className="p-2 rounded-lg bg-accent/10 text-accent">{icon}</div>}
      </div>

      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-bold font-mono text-primary tracking-tight">{value}</span>
        {change && (
          <span className={`inline-flex items-center gap-1 text-[11px] font-mono font-semibold px-2 py-0.5 rounded ${
            isPositive ? 'text-success bg-success-bg border border-success-border' : 'text-error bg-error-bg border border-error-border'
          }`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change}
          </span>
        )}
      </div>
    </Card>
  );
};
