import React from 'react';
import { Badge } from '../common/Badge';
import { ShieldCheck, ShieldAlert } from 'lucide-react';

interface ConfidenceBadgeProps {
  score: 'HIGH' | 'MEDIUM' | 'LOW';
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ score }) => {
  const variant = score === 'HIGH' ? 'success' : score === 'MEDIUM' ? 'warning' : 'error';
  const Icon = score === 'HIGH' ? ShieldCheck : ShieldAlert;

  return (
    <Badge variant={variant} size="md" className="gap-1.5 shadow-sm">
      <Icon className="w-3.5 h-3.5" />
      CONFIDENCE: {score}
    </Badge>
  );
};
