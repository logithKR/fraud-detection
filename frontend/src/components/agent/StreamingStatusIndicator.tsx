import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';

interface StreamingStatusIndicatorProps {
  statusText: string;
}

export const StreamingStatusIndicator: React.FC<StreamingStatusIndicatorProps> = ({ statusText }) => {
  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-accent/10 border border-accent/30 rounded-lg text-xs font-mono text-primary animate-pulse">
      <div className="flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-accent animate-spin" />
        <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" />
      </div>
      <span className="font-medium">{statusText || 'Agent processing reactive step...'}</span>
    </div>
  );
};
