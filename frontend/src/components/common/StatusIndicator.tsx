import React from 'react';

interface StatusIndicatorProps {
  status: 'online' | 'processing' | 'idle' | 'error' | 'offline';
  label?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, label }) => {
  const statusColors = {
    online: 'bg-success shadow-[0_0_8px_rgba(16,185,129,0.4)]',
    processing: 'bg-warning animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.4)]',
    idle: 'bg-muted',
    error: 'bg-error shadow-[0_0_8px_rgba(244,63,94,0.4)]',
    offline: 'bg-muted',
  };

  return (
    <div className="inline-flex items-center gap-2">
      <span className={`w-2 h-2 rounded-full ${statusColors[status]}`} />
      {label && <span className="text-xs font-mono text-primary capitalize">{label}</span>}
    </div>
  );
};
