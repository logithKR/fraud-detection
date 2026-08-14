import React from 'react';
import { ShieldCheck, ShieldAlert } from 'lucide-react';
import { Badge } from '../common/Badge';

interface ConfidenceBadgeProps {
  score: 'HIGH' | 'MEDIUM' | 'LOW';
}

export const ConfidenceBadge: React.FC<ConfidenceBadgeProps> = ({ score }) => {
  const isHigh = score === 'HIGH';
  const isMed = score === 'MEDIUM';

  return (
    <Badge variant={isHigh ? 'success' : isMed ? 'warning' : 'error'} size="sm">
      <span className="flex items-center gap-1">
        {isHigh ? <ShieldCheck className="w-3 h-3" /> : <ShieldAlert className="w-3 h-3" />}
        CONFIDENCE: {score}
      </span>
    </Badge>
  );
};
