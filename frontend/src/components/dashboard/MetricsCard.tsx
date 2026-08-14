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
        <span className="text-xs font-mono text-muted uppercase tracking-wider">{label}</span>
        {icon && <div className="p-2 rounded-lg bg-accent/10 border border-accent/20 text-accent">{icon}</div>}
      </div>

      <div className="flex items-baseline justify-between">
        <span className="text-2xl font-bold font-mono text-primary tracking-tight">{value}</span>
        {change && (
          <span className={`inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded-md ${
            isPositive ? 'bg-success-bg text-success border border-success-border' : 'bg-error-bg text-error border border-error-border'
          }`}>
            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {change}
          </span>
        )}
      </div>
    </Card>
  );
};
